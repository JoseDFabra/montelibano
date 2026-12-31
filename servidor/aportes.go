package main

import (
	"context"
	"errors"
	"fmt"
	"log"
	"net/http"
	"regexp"
	"sort"
	"strconv"
	"strings"
	"time"
)

const (
	aporteMin     = 5_000
	aporteMax     = 2_000_000
	manualMax     = 50_000_000
	venceEn       = 2 * time.Hour
	maxPendientes = 20_000
	diaMs         = int64(24 * 3600_000)
)

// Aporte: lo unico que se guarda de quien aporta. Dueno: "j:<numero>" jugador, "n:<hash>" navegador, "m:<nombre>" anotado a mano, "" anonimo.
type Aporte struct {
	Ref    string `json:"ref"`
	Tx     string `json:"tx,omitempty"` // la orden en Mercado Pago
	Monto  int64  `json:"monto"`
	Estado string `json:"estado"` // pendiente, rechazado, aprobado, anulado, vencido, revision, quitado
	Creado int64  `json:"creado"`
	Aprob  int64  `json:"aprob,omitempty"`
	Cambio int64  `json:"cambio,omitempty"`
	Nombre string `json:"nombre,omitempty"`
	Dueno  string `json:"dueno,omitempty"`
	Manual bool   `json:"manual,omitempty"`
	Nota   string `json:"nota,omitempty"`
}

func (p *Aporte) espera() bool { return p.Estado == "pendiente" || p.Estado == "rechazado" }

func deJugador(id int64) string { return "j:" + strconv.FormatInt(id, 10) }

func nuevaRef() string {
	b := azar(20) // 100 bits
	for i := range b {
		b[i] = abc[b[i]&31]
	}
	return "MTL-" + string(b)
}

var esRef = regexp.MustCompile(`^MTL-[0-9A-Z]{20}$`)
var esCorreo = regexp.MustCompile(`^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$`)
var esTx = regexp.MustCompile(`^[A-Za-z0-9_-]{5,80}$`)

/* ---- en el almacen ---- */

func (a *Almacen) ponAporte(p Aporte) error {
	return a.anota(&Cambio{Op: "aporte", T: a.hora(), Ap: &p})
}

func (a *Almacen) creaAporte(monto int64, nombre, dueno string) (Aporte, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	n := 0
	for _, p := range a.Ap {
		if p.espera() {
			n++
		}
	}
	if n >= maxPendientes {
		return Aporte{}, errLleno
	}
	p := Aporte{Ref: nuevaRef(), Monto: monto, Estado: "pendiente", Creado: a.hora(), Nombre: nombre, Dueno: dueno}
	return p, a.ponAporte(p)
}

// ligaOrden guarda la orden que Mercado Pago creo para este aporte; sin orden (no se pudo crear), el aporte se cierra.
func (a *Almacen) ligaOrden(ref, orden string) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	o := a.Ap[ref]
	if o == nil {
		return errNoEsta
	}
	p := *o
	p.Tx = orden
	if orden == "" {
		p.Estado, p.Cambio = "vencido", a.hora()
	}
	return a.ponAporte(p)
}

func (a *Almacen) aporte(ref string) (Aporte, bool) {
	a.mu.Lock()
	defer a.mu.Unlock()
	p := a.Ap[ref]
	if p == nil {
		return Aporte{}, false
	}
	return *p, true
}

// resuelve aplica lo que dijo Mercado Pago. Se puede llamar las veces que sea: solo escribe cuando algo cambia.
func (a *Almacen) resuelve(ref string, L []Tx) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	o := a.Ap[ref]
	if o == nil || o.Manual {
		return nil
	}
	p, t := *o, a.hora()
	pasa := func(e string) error {
		if p.Estado == e {
			return nil
		}
		p.Estado, p.Cambio = e, t
		return a.ponAporte(p)
	}
	if p.Estado == "aprobado" {
		for _, x := range L {
			if x.ID == p.Tx && x.Ref == ref && (x.Estado == "VOIDED" || x.Estado == "DECLINED" || x.Estado == "ERROR") {
				log.Printf("aporte %s: Mercado Pago lo devolvió (%s), se descuenta", ref, x.Estado)
				return pasa("anulado")
			}
		}
		return nil
	}
	if !p.espera() {
		return nil
	}
	mal, viva := false, false
	for _, x := range L {
		if x.Ref != ref || x.ID != p.Tx { // de otro pago: no dice nada de este
			continue
		}
		switch x.Estado {
		case "APPROVED":
			if x.Cent != p.Monto*100 || x.Moneda != "COP" || !esTx.MatchString(x.ID) {
				log.Printf("OJO: aporte %s: el monto o la moneda aprobados no son los pedidos; no se cuenta", ref)
				return pasa("revision")
			}
			p.Aprob = t
			log.Printf("aporte %s aprobado: %d", ref, p.Monto)
			return pasa("aprobado")
		case "PENDING":
			viva = true
		case "DECLINED", "ERROR", "VOIDED":
			mal = true
		}
	}
	if viva {
		return pasa("pendiente")
	}
	if mal {
		return pasa("rechazado") // se sigue mirando: en el mismo enlace puede intentar con otro medio
	}
	return nil
}

// cadaCuanto se le pregunta a Mercado Pago por un aporte, segun su edad. 0 = ya no.
func (p *Aporte) cadaCuanto(t int64) time.Duration {
	if p.Manual || p.Tx == "" && p.Estado == "aprobado" {
		return 0
	}
	if p.Estado == "aprobado" {
		if t-p.Aprob < 30*diaMs {
			return 24 * time.Hour
		}
		return 0
	}
	if !p.espera() {
		return 0
	}
	switch e := time.Duration(t-p.Creado) * time.Millisecond; {
	case e < time.Hour:
		return time.Minute
	case e < 6*time.Hour:
		return 10 * time.Minute
	case e < 48*time.Hour:
		return time.Hour
	default:
		return 6 * time.Hour
	}
}

// tocaMirar: los que ya les toca, del mas atrasado al menos, y de paso vence los de mas de 7 dias.
func (a *Almacen) tocaMirar(max int) []Aporte {
	a.mu.Lock()
	defer a.mu.Unlock()
	t := a.hora()
	var L []Aporte
	var viejos []Aporte
	for ref, p := range a.Ap {
		if c := p.cadaCuanto(t); c > 0 && t-a.mirado[ref] >= c.Milliseconds() {
			if p.espera() && t-p.Creado > 7*diaMs && a.mirado[ref] > p.Creado+7*diaMs {
				viejos = append(viejos, *p) // ya se miro una ultima vez despues del plazo
				continue
			}
			L = append(L, *p)
		}
	}
	for _, p := range viejos {
		p.Estado, p.Cambio = "vencido", t
		if a.ponAporte(p) != nil {
			break
		}
	}
	sort.Slice(L, func(i, k int) bool {
		x, y := a.mirado[L[i].Ref], a.mirado[L[k].Ref]
		return x < y || x == y && L[i].Creado > L[k].Creado
	})
	return L[:min(max, len(L))]
}

func (a *Almacen) marcaMirado(ref string) {
	a.mu.Lock()
	a.mirado[ref] = a.hora()
	a.mu.Unlock()
}

type FilaAporte struct {
	Puesto int    `json:"puesto"`
	Nombre string `json:"nombre"`
	Total  int64  `json:"total"`
	Veces  int    `json:"veces"`
	Yo     bool   `json:"yo,omitempty"`
	ult    int64
}

type suma struct {
	Total int64 `json:"total"`
	Veces int   `json:"veces"`
}

type TablaAportes struct {
	Activo    bool         `json:"activo"`
	Que       string       `json:"que"`
	Desde     string       `json:"desde,omitempty"`
	Min       int          `json:"min"`
	Max       int          `json:"max"`
	Recaudado int64        `json:"recaudado"`
	Aportes   int          `json:"aportes"`
	Lista     []FilaAporte `json:"lista"`
	Anonimos  suma         `json:"anonimos"`
}

func mes(ms int64) string { return hoy(ms)[:7] + "-01" }

func (a *Almacen) aportes(que string, yo int64) *TablaAportes {
	a.mu.Lock()
	defer a.mu.Unlock()
	r := &TablaAportes{Que: que, Min: aporteMin, Max: aporteMax, Lista: []FilaAporte{}}
	if que == "mes" {
		r.Desde = mes(a.hora())
	}
	G := map[string]*FilaAporte{}
	for _, p := range a.Ap {
		if p.Estado != "aprobado" || que == "mes" && mes(p.Aprob) != r.Desde {
			continue
		}
		r.Recaudado += p.Monto
		r.Aportes++
		n, d := p.Nombre, p.Dueno
		if x, ok := strings.CutPrefix(d, "j:"); ok { // el nick que tenga hoy
			id, _ := strconv.ParseInt(x, 10, 64)
			if j := a.J[id]; j != nil && !j.Oculto {
				n = j.Nick
			} else {
				d = ""
			}
		}
		if d == "" || n == "" {
			r.Anonimos.Total += p.Monto
			r.Anonimos.Veces++
			continue
		}
		f := G[d]
		if f == nil {
			f = &FilaAporte{Yo: yo != 0 && d == deJugador(yo)}
			G[d] = f
		}
		f.Total += p.Monto
		f.Veces++
		if p.Aprob >= f.ult {
			f.ult, f.Nombre = p.Aprob, n
		}
	}
	for _, f := range G {
		r.Lista = append(r.Lista, *f)
	}
	sort.Slice(r.Lista, func(i, k int) bool {
		x, y := &r.Lista[i], &r.Lista[k]
		if x.Total != y.Total {
			return x.Total > y.Total
		}
		if x.ult != y.ult {
			return x.ult < y.ult
		}
		return x.Nombre < y.Nombre
	})
	r.Lista = r.Lista[:min(20, len(r.Lista))]
	for i := range r.Lista {
		r.Lista[i].Puesto = i + 1
	}
	return r
}

/* ---- por HTTP ---- */

func (p *API) rutasAportes(m *http.ServeMux) {
	m.HandleFunc("GET /api/aportes", p.cuida(func(w http.ResponseWriter, r *http.Request) {
		que := r.URL.Query().Get("que")
		if que == "" {
			que = "total"
		}
		if que != "total" && que != "mes" {
			falla(w, 400, "noexiste", "Esa lista no existe")
			return
		}
		t := p.a.aportes(que, p.quien(r))
		t.Activo = p.w != nil
		contesta(w, 200, t)
	}))
	m.HandleFunc("POST /api/aporte", p.cuida(p.hAporte))
	m.HandleFunc("GET /api/aporte/{ref}", p.cuida(p.hVeAporte))
}

func (p *API) hAporte(w http.ResponseWriter, r *http.Request) {
	var q struct {
		Monto     int64
		Nombre    string
		Mostrar   string
		Aportante string
		Mayor     bool
		Correo    string // solo pasa a Mercado Pago; no se guarda ni se registra
	}
	if !lee(w, r, &q) {
		return
	}
	if p.w == nil {
		falla(w, 503, "apagado", "Por ahora el pago en línea está apagado. Puedes usar la llave Bre-B")
		return
	}
	if q.Monto < aporteMin || q.Monto > aporteMax {
		falla(w, 400, "monto", "El aporte va de $5.000 a $2.000.000")
		return
	}
	if !q.Mayor {
		falla(w, 400, "mayor", "Para aportar debes ser mayor de edad")
		return
	}
	q.Correo = strings.TrimSpace(q.Correo)
	if len(q.Correo) > 120 || !esCorreo.MatchString(q.Correo) {
		falla(w, 400, "correo", "Escribe un correo válido")
		return
	}
	id := p.quien(r)
	if id == 0 && r.Header.Get("Authorization") != "" {
		falla(w, 401, "ficha", "Vuelve a entrar")
		return
	}
	if len(q.Aportante) != 43 || !esTx.MatchString(q.Aportante) {
		q.Aportante = nuevaFicha()
	}
	nombre, dueno := "", ""
	switch q.Mostrar {
	case "anonimo":
	case "nick":
		if id != 0 {
			dueno = deJugador(id) // el nombre sale de su nick, sin copiarlo
			break
		}
		n, err := limpiaNick(q.Nombre)
		if err == nil && p.a.porNick(n) != 0 {
			falla(w, 409, "ocupado", "Ese es el nick de otra persona. Si es tuyo, entra al juego con tu código; si no, pon otro")
			return
		}
		if err != nil {
			p.mal(w, err)
			return
		}
		nombre, dueno = n, "n:"+resume(q.Aportante)
	default:
		falla(w, 400, "json", "No se entendió")
		return
	}
	if ok, s := p.aporta.pasaIP(r); !ok {
		espere(w, s)
		return
	}
	if ok, s := p.aportaTodos.pasa(""); !ok {
		espere(w, s)
		return
	}
	if id != 0 {
		if ok, s := p.cambio.pasa("ap" + strconv.FormatInt(id, 10)); !ok {
			espere(w, s)
			return
		}
	}
	x, err := p.a.creaAporte(q.Monto, nombre, dueno)
	if err != nil {
		p.mal(w, err)
		return
	}
	c, fin := context.WithTimeout(r.Context(), 9*time.Second)
	orden, dir, err := p.w.crea(c, x.Ref, x.Monto, q.Correo)
	fin()
	if e := p.a.ligaOrden(x.Ref, orden); e != nil && err == nil {
		p.mal(w, e)
		return
	}
	if err != nil {
		falla(w, 502, "pago", "No se pudo abrir el pago. No se te cobró nada. Prueba en un rato")
		return
	}
	v := time.UnixMilli(x.Creado).Add(venceEn)
	contesta(w, 200, map[string]any{"referencia": x.Ref, "url": dir, "vence": isoUTC(v), "aportante": q.Aportante})
}

func (p *API) hVeAporte(w http.ResponseWriter, r *http.Request) {
	ref := r.PathValue("ref")
	x, hay := p.a.aporte(ref)
	if !esRef.MatchString(ref) || !hay || x.Manual {
		falla(w, 404, "noexiste", "Ese aporte no existe")
		return
	}
	seg := 0
	if x.espera() && p.w != nil {
		// como mucho una pregunta a Mercado Pago cada 3 segundos por aporte, asi abran la pagina mil veces
		if ok, _ := p.mira.pasa(ref); ok {
			c, fin := context.WithTimeout(r.Context(), 9*time.Second)
			p.consulta(c, x)
			fin()
			x, _ = p.a.aporte(ref)
		}
	}
	if x.espera() {
		seg = 5
	}
	n := x.Nombre
	if s, ok := strings.CutPrefix(x.Dueno, "j:"); ok {
		id, _ := strconv.ParseInt(s, 10, 64)
		if f := p.a.ficha(id); f != nil {
			n = f.Nick
		}
	}
	contesta(w, 200, map[string]any{"referencia": ref, "estado": x.Estado, "monto": x.Monto, "nombre": n, "seg": seg})
}

// consulta le pregunta a Mercado Pago por la orden del aporte y guarda lo que diga.
func (p *API) consulta(c context.Context, x Aporte) error {
	var L []Tx
	if x.Tx != "" {
		var err error
		if L, err = p.w.mira(c, x.Tx); err != nil {
			return err
		}
	}
	p.a.marcaMirado(x.Ref)
	return p.a.resuelve(x.Ref, L)
}

// repasa una tanda. Devuelve error si Mercado Pago no contesta, para no insistir.
func (p *API) repasa(c context.Context) error {
	if p.w == nil {
		return nil
	}
	for _, x := range p.a.tocaMirar(10) {
		t, fin := context.WithTimeout(c, 10*time.Second)
		err := p.consulta(t, x)
		fin()
		if err != nil {
			return err
		}
	}
	return nil
}

func (p *API) repasaSiempre(c context.Context) {
	e, mudo := 15*time.Second, false
	for {
		select {
		case <-c.Done():
			return
		case <-time.After(e):
		}
		if err := p.repasa(c); err != nil && c.Err() == nil {
			e = min(e*2, 10*time.Minute)
			if !mudo {
				log.Print("OJO: Mercado Pago no contesta; los aportes pendientes se miran después")
			}
			mudo = true
		} else {
			if mudo {
				log.Print("Mercado Pago volvió a contestar")
			}
			e, mudo = 15*time.Second, false
		}
	}
}

/* ---- consola: aportes por la llave Bre-B, anotados a mano ---- */

func (a *Almacen) aporteManual(nombre string, monto int64, nota string) (string, error) {
	if monto < 1 || monto > manualMax {
		return "", fmt.Errorf("el monto va en pesos, sin puntos: de 1 a %d", manualMax)
	}
	if len([]rune(nota)) > 200 {
		return "", errors.New("la nota va hasta 200 letras")
	}
	n, dueno := "", ""
	if c := claveNick(nombre); c != claveNick("anonimo") && nombre != "-" {
		var err error
		if n, err = limpiaNick(nombre); err != nil {
			return "", fmt.Errorf("%w (para no poner nombre: anonimo)", err)
		}
		dueno = "m:" + claveNick(n)
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	if id := a.nicks[claveNick(n)]; n != "" && id != 0 {
		n, dueno = "", deJugador(id)
	}
	p := Aporte{Ref: nuevaRef(), Monto: monto, Estado: "aprobado", Creado: a.hora(), Aprob: a.hora(), Nombre: n, Dueno: dueno, Manual: true, Nota: nota}
	return p.Ref, a.ponAporte(p)
}

func (a *Almacen) quitaAporte(ref, nota string) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	o := a.Ap[ref]
	if o == nil {
		return errors.New("no hay ningún aporte con esa referencia")
	}
	if !o.Manual {
		return errors.New("ese llegó por Mercado Pago y no se puede quitar a mano; si se devuelve en Mercado Pago, se descuenta solo. Para esconder el nombre: anonima-aporte")
	}
	if o.Estado != "aprobado" {
		return errors.New("ese ya estaba quitado")
	}
	p := *o
	p.Estado, p.Cambio = "quitado", a.hora()
	if nota != "" {
		p.Nota = strings.TrimPrefix(p.Nota+" | quitado: "+nota, " | ")
	}
	return a.ponAporte(p)
}

func (a *Almacen) anonimaAporte(ref string) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	o := a.Ap[ref]
	if o == nil {
		return errors.New("no hay ningún aporte con esa referencia")
	}
	p := *o
	p.Nombre, p.Dueno = "", ""
	return a.ponAporte(p)
}

func (a *Almacen) listaAportes() string {
	a.mu.Lock()
	defer a.mu.Unlock()
	var L []*Aporte
	for _, p := range a.Ap {
		L = append(L, p)
	}
	sort.Slice(L, func(i, k int) bool { return L[i].Creado > L[k].Creado })
	var b strings.Builder
	var tot int64
	n := 0
	for _, p := range L {
		if p.Estado == "aprobado" {
			tot += p.Monto
			n++
		}
	}
	fmt.Fprintf(&b, "%d aportes aprobados, %d pesos\n", n, tot)
	for _, p := range L {
		q, por := p.Nombre, "Mercado Pago"
		if x, ok := strings.CutPrefix(p.Dueno, "j:"); ok {
			id, _ := strconv.ParseInt(x, 10, 64)
			if j := a.J[id]; j != nil {
				q = j.Nick
			}
		}
		if q == "" {
			q = "Anónimo"
		}
		if p.Manual {
			por = "a mano"
		}
		fmt.Fprintf(&b, "%s  %s  %-9s %9d  %-14s %-12s %s\n", hoy(p.Creado), p.Ref, p.Estado, p.Monto, q, por, p.Nota)
	}
	return b.String()
}
