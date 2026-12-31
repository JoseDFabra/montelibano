package main

// Comentarios y "me gusta" del juego. Se guardan en el mismo almacen que el ranking (estado.json y diario.log).

import (
	"errors"
	"fmt"
	"net/http"
	"regexp"
	"slices"
	"sort"
	"strconv"
	"strings"
	"unicode"
	"unicode/utf8"
)

const (
	maxComentarios = 5_000 // al pasar de aqui salen los mas viejos
	maxGustan      = 100_000
	porPagina      = 30
	comentCada     = int64(60_000)
	comentDia      = 10
	reportesOculta = 3
)

// Comentario: Rep son las personas que lo reportaron ("j:<numero>" o "n:<hash>"), una vez cada una.
type Comentario struct {
	ID  int64    `json:"id"`
	J   int64    `json:"j"`
	Txt string   `json:"txt"`
	T   int64    `json:"t"`
	Rep []string `json:"rep,omitempty"`
	Est string   `json:"est,omitempty"` // "" a la vista, "reportes" se oculto solo, "dueño" lo oculto el dueño
	Rev bool     `json:"rev,omitempty"` // el dueño lo reviso y lo dejo: los reportes ya no lo ocultan
}

var (
	errComLargo   = errors.New("Escribe entre 2 y 200 letras")
	errComLetras  = errors.New("Usa letras y números normales")
	errComFeo     = errors.New("Sin groserías ni insultos, porfa. Dilo de otra forma")
	errComEnlace  = errors.New("Aquí no se pueden poner enlaces ni correos")
	errComNumeros = errors.New("Muchos números. No pongas teléfonos ni cédulas, que esto lo ve todo el mundo")
	errComIgual   = errors.New("Eso ya lo comentaste")
	errComTope    = errors.New("Por hoy ya van 10 comentarios. Mañana puedes escribir más")
	errComOculto  = errors.New("Tu nick está oculto y por ahora no puede comentar")
	errComPropio  = errors.New("Ese comentario es tuyo. Puedes borrarlo")
)

type errEspera int

func (e errEspera) Error() string {
	return fmt.Sprintf("Espera %d segundos para comentar otra vez", int(e))
}

/* ---- el texto ---- */

// limpiaComentario deja el texto como se va a mostrar, en un solo renglon, o dice por que no sirve.
func limpiaComentario(s string) (string, error) {
	if !utf8.ValidString(s) {
		return "", errComLetras
	}
	var L []rune
	algo := false
	for _, r := range juntaTildes(s) {
		switch {
		case unicode.IsSpace(r):
			r = ' '
		case !unicode.IsGraphic(r), unicode.IsMark(r), r == 0x115f, r == 0x1160, r == 0x3164, r == 0xffa0, r == 0x2800:
			continue // no se ve, o se monta encima de las otras letras
		case r == 'ª', r == 'º':
		case unicode.IsLetter(r):
			// solo el abecedario de aqui: con letras de otros se disfrazan groserias y enlaces
			if b := baja(r); b < 'a' || b > 'z' {
				return "", errComLetras
			}
			algo = true
		case unicode.IsNumber(r):
			if r < '0' || r > '9' {
				return "", errComLetras
			}
			algo = true
		case unicode.Is(unicode.So, r):
			algo = true
		}
		if r == ' ' && (len(L) == 0 || L[len(L)-1] == ' ') {
			continue
		}
		L = append(L, r)
	}
	s = strings.TrimSpace(string(L))
	if n := utf8.RuneCountInString(s); n < 2 || n > 200 || !algo {
		return "", errComLargo
	}
	b := strings.Map(baja, s)
	switch {
	case conEnlace(b):
		return "", errComEnlace
	case conNumeros(b):
		return "", errComNumeros
	case feoTexto(s):
		return "", errComFeo
	}
	return s, nil
}

// Sin .me, .es ni .pro sueltos: "muy bueno.me gusta" no es un enlace. Con algo despues de la raya si (bit.ly/x, t.me/x).
var esEnlace = regexp.MustCompile(`https?\b|://|\bwww\b|[a-z0-9]\.[a-z]{2,}/\w|[a-z0-9] ?[(\[]?\.[)\]]? ?(com|net|org)\b|[a-z0-9]\.(co|info|io|ly|app|xyz|online|site|club|shop|store|link|gg|tv|edu|gov|ru|dev|live|bet|cc|mx|ai|games)\b|\b(punto|dot) (com|net|org)\b|[a-z0-9._-]@[a-z0-9]|@[a-z0-9_-]+\.[a-z0-9]|\b(gmail|hotmail|outlook|yahoo)\b`)

func conEnlace(s string) bool { return esEnlace.MatchString(s) }

var numPalabra = map[string]bool{"cero": true, "uno": true, "dos": true, "tres": true, "cuatro": true, "cinco": true, "seis": true, "siete": true, "ocho": true, "nueve": true}

// conNumeros: seis digitos o mas en todo el texto, aunque vayan separados (sin contar los años sueltos), o dictados con palabras seguidas.
func conNumeros(s string) bool {
	total, seguidos := 0, 0
	P := palabras(s)
	numero := func(i int) bool { return i >= 0 && i < len(P) && P[i][0] <= '9' }
	for i, p := range P {
		if len(p) == 4 && (p[:2] == "19" || p[:2] == "20") && !numero(i-1) && !numero(i+1) {
			seguidos = 0 // un año suelto
			continue
		}
		n := 0
		for _, r := range p {
			if r >= '0' && r <= '9' {
				n++
			}
		}
		total += n
		if n == 0 && numPalabra[p] {
			n = 1
		}
		if seguidos += n; n == 0 {
			seguidos = 0
		}
		if total >= 6 || seguidos >= 6 {
			return true
		}
	}
	return false
}

func palabras(s string) []string {
	return strings.FieldsFunc(s, func(r rune) bool { return !unicode.IsLetter(r) && !unicode.IsNumber(r) })
}

// claveTexto: lo que se compara para saber si alguien repite lo mismo.
func claveTexto(s string) string {
	b := strings.Map(baja, s)
	if k := sinRepetir(strings.Join(palabras(b), "")); k != "" {
		return k
	}
	return b
}

/* ---- en el almacen (con a.mu tomado) ---- */

func (a *Almacen) buscaCom(id int64) (int, *Comentario) {
	i := sort.Search(len(a.Com), func(i int) bool { return a.Com[i].ID >= id })
	if i < len(a.Com) && a.Com[i].ID == id {
		return i, a.Com[i]
	}
	return -1, nil
}

func (c *Comentario) reporto(quien ...string) bool {
	return slices.ContainsFunc(quien, func(q string) bool { return q != "" && slices.Contains(c.Rep, q) })
}

// aplicaCom aplica los cambios de comentarios y me gusta. Dice si el cambio era de estos.
func (a *Almacen) aplicaCom(c *Cambio) bool {
	switch c.Op {
	case "gusta":
		delete(a.Gustan, c.Uid)
		delete(a.Gustan, c.Que)
		if c.Si {
			a.Gustan[c.Que] = true
		}
	case "comenta":
		if c.Com >= a.sigCom {
			a.sigCom = c.Com + 1
		}
		j := a.J[c.J]
		if j == nil {
			return true
		}
		j.ComT, j.ComU = c.T, resume(claveTexto(c.Txt))
		if d := hoy(c.T); j.ComDia != d {
			j.ComDia, j.ComN = d, 0
		}
		j.ComN++
		a.Com = append(a.Com, &Comentario{ID: c.Com, J: c.J, Txt: c.Txt, T: c.T})
		if n := len(a.Com) - maxComentarios; n > 0 {
			a.Com = slices.Delete(a.Com, 0, n)
		}
	case "com-borra":
		if i, _ := a.buscaCom(c.Com); i >= 0 {
			a.Com = slices.Delete(a.Com, i, i+1)
		}
	case "com-reporta":
		if _, x := a.buscaCom(c.Com); x != nil {
			x.Rep = append(x.Rep, c.Que)
			if len(x.Rep) >= reportesOculta && !x.Rev && x.Est == "" {
				x.Est = "reportes"
			}
		}
	case "com-estado":
		if _, x := a.buscaCom(c.Com); x != nil {
			x.Est, x.Rev = c.Que, c.Que == ""
		}
	default:
		return false
	}
	return true
}

// olvida quita los comentarios, el me gusta y los reportes de alguien. anon es la clave de su navegador, si se sabe.
func (a *Almacen) olvida(id int64, anon string) {
	yo := deJugador(id)
	delete(a.Gustan, yo)
	delete(a.Gustan, anon)
	a.Com = slices.DeleteFunc(a.Com, func(c *Comentario) bool { return c.J == id })
	for _, c := range a.Com {
		c.Rep = slices.DeleteFunc(c.Rep, func(q string) bool { return q == yo || q == anon })
	}
}

/* ---- lo que piden la API y la consola ---- */

// quienEs: con nick manda el jugador, y la clave del navegador solo sirve para no contarlo dos veces.
type quienEs struct {
	id   int64
	anon string // "n:<hash>" o ""
}

func (q quienEs) claves() (string, string) {
	if q.id != 0 {
		return deJugador(q.id), q.anon
	}
	return q.anon, ""
}

func (a *Almacen) gusta(q quienEs, si bool) (int, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	k, otra := q.claves()
	if q.id != 0 && a.J[q.id] == nil {
		return 0, errNoEsta
	}
	if a.Gustan[k] == si && !a.Gustan[otra] {
		return len(a.Gustan), nil
	}
	if si && !a.Gustan[otra] && len(a.Gustan) >= maxGustan {
		return 0, errLleno
	}
	err := a.anota(&Cambio{Op: "gusta", T: a.hora(), Que: k, Uid: otra, Si: si})
	return len(a.Gustan), err
}

type FilaCom struct {
	ID       int64  `json:"id"`
	N        string `json:"n"`
	Txt      string `json:"txt"`
	T        int64  `json:"t"`
	Mio      bool   `json:"mio,omitempty"`
	Revision bool   `json:"revision,omitempty"` // oculto: solo lo ve quien lo escribio
	Report   bool   `json:"reportado,omitempty"`
}

type TablaCom struct {
	Gusta int       `json:"gusta"`
	Di    bool      `json:"di"`
	Hay   int       `json:"hay"`
	Ahora int64     `json:"ahora"`
	Lista []FilaCom `json:"lista"`
	Antes int64     `json:"antes,omitempty"` // para pedir los que siguen
}

func (a *Almacen) comentarios(q quienEs, antes int64, cuantos int) *TablaCom {
	a.mu.Lock()
	defer a.mu.Unlock()
	k, otra := q.claves()
	r := &TablaCom{Gusta: len(a.Gustan), Di: a.Gustan[k] || a.Gustan[otra], Ahora: a.hora(), Lista: []FilaCom{}}
	for i := len(a.Com) - 1; i >= 0; i-- {
		c := a.Com[i]
		j := a.J[c.J]
		if j == nil {
			continue
		}
		mio, tapado := q.id != 0 && c.J == q.id, c.Est != "" || j.Oculto
		if !tapado {
			r.Hay++
		}
		if tapado && !mio || antes > 0 && c.ID >= antes || cuantos == 0 {
			continue
		}
		if len(r.Lista) == cuantos {
			r.Antes = r.Lista[cuantos-1].ID
			continue
		}
		r.Lista = append(r.Lista, FilaCom{ID: c.ID, N: j.Nick, Txt: c.Txt, T: c.T, Mio: mio, Revision: tapado, Report: c.reporto(k, otra)})
	}
	return r
}

func (a *Almacen) comenta(id int64, txt string) (*FilaCom, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	j := a.J[id]
	if j == nil {
		return nil, errNoEsta
	}
	if j.Oculto {
		return nil, errComOculto
	}
	t, k := a.hora(), claveTexto(txt)
	igual := j.ComU == resume(k) // el ultimo, asi lo haya borrado
	for _, c := range a.Com {
		igual = igual || c.J == id && claveTexto(c.Txt) == k
	}
	if igual {
		return nil, errComIgual
	}
	if j.ComDia == hoy(t) && j.ComN >= comentDia {
		return nil, errComTope
	}
	if e := j.ComT + comentCada - t; j.ComT > 0 && e > 0 {
		return nil, errEspera((e + 999) / 1000)
	}
	c := &Cambio{Op: "comenta", T: t, J: id, Com: max(a.sigCom, 1), Txt: txt}
	if err := a.anota(c); err != nil {
		return nil, err
	}
	return &FilaCom{ID: c.Com, N: j.Nick, Txt: txt, T: t, Mio: true}, nil
}

// borraCom: id 0 es el dueño del juego. Deja foto nueva para que el texto no siga en el diario.
func (a *Almacen) borraCom(com, id int64) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	_, c := a.buscaCom(com)
	if c == nil || id != 0 && c.J != id {
		return errNoEsta
	}
	if err := a.anota(&Cambio{Op: "com-borra", T: a.hora(), Com: com}); err != nil {
		return err
	}
	return a.fotografia()
}

func (a *Almacen) reportaCom(com int64, q quienEs, cuenta func() bool) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	_, c := a.buscaCom(com)
	if c == nil {
		return errNoEsta
	}
	if q.id != 0 && c.J == q.id {
		return errComPropio
	}
	k, otra := q.claves()
	if c.reporto(k, otra) || len(c.Rep) >= 50 || !cuenta() {
		return nil
	}
	return a.anota(&Cambio{Op: "com-reporta", T: a.hora(), Com: com, Que: k})
}

func (a *Almacen) estadoCom(com int64, est string) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	if _, c := a.buscaCom(com); c == nil {
		return errNoEsta
	}
	return a.anota(&Cambio{Op: "com-estado", T: a.hora(), Com: com, Que: est})
}

// listaCom: primero lo que hay que revisar, y luego los 100 mas nuevos.
func (a *Almacen) listaCom() string {
	a.mu.Lock()
	defer a.mu.Unlock()
	var b strings.Builder
	fmt.Fprintf(&b, "%d me gusta, %d comentarios\n", len(a.Gustan), len(a.Com))
	for _, revisar := range []bool{true, false} {
		n := 0
		for i := len(a.Com) - 1; i >= 0 && (revisar || n < 100); i-- {
			c := a.Com[i]
			if (c.Est == "reportes" || len(c.Rep) > 0 && c.Est == "" && !c.Rev) != revisar {
				continue
			}
			if n++; n == 1 {
				b.WriteString(map[bool]string{true: "-- por revisar\n", false: "-- los demás\n"}[revisar])
			}
			est, nick := "a la vista", "?"
			if j := a.J[c.J]; j != nil {
				nick = j.Nick
				if j.Oculto {
					est = "NICK OCULTO"
				}
			}
			if c.Est != "" {
				est = "OCULTO (" + c.Est + ")"
			} else if c.Rev {
				est += ", revisado"
			}
			fmt.Fprintf(&b, "%6d  %-14s %s  %s  %d reportes  %s\n", c.ID, nick, hoy(c.T), est, len(c.Rep), c.Txt)
		}
	}
	return b.String()
}

/* ---- por HTTP ---- */

func (p *API) rutasComentarios(m *http.ServeMux) {
	m.HandleFunc("GET /api/comentarios", p.cuida(func(w http.ResponseWriter, r *http.Request) {
		v, n := r.URL.Query(), porPagina
		antes, err := strconv.ParseInt(v.Get("antes"), 10, 64)
		if v.Get("antes") != "" && (err != nil || antes < 1) {
			falla(w, 400, "json", "No se entendió")
			return
		}
		if v.Get("resumen") == "1" {
			n = 0
		}
		contesta(w, 200, p.a.comentarios(quienEs{p.quien(r), navegador(r)}, antes, n))
	}))
	m.HandleFunc("POST /api/gusta", p.cuida(p.hGusta))
	m.HandleFunc("POST /api/comentario", p.cuida(p.conJugador(p.hComenta)))
	m.HandleFunc("POST /api/comentario/{id}/borrar", p.cuida(p.conJugador(func(w http.ResponseWriter, r *http.Request, id int64) {
		var q struct{}
		if n := numero(w, r); n > 0 && lee(w, r, &q) {
			p.malCom(w, p.a.borraCom(n, id))
		}
	})))
	m.HandleFunc("POST /api/comentario/{id}/reportar", p.cuida(p.hReporta))
}

var esNavegador = regexp.MustCompile(`^[A-Za-z0-9_-]{22,64}$`)

// navegador: la clave de quien no tiene nick. El navegador inventa un id al azar y aqui solo se guarda su huella.
func navegador(r *http.Request) string {
	if s := r.Header.Get("X-Quien"); esNavegador.MatchString(s) {
		return "n:" + resume(s)
	}
	return ""
}

func numero(w http.ResponseWriter, r *http.Request) int64 {
	n, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil || n < 1 {
		falla(w, 404, "noexiste", "Ese comentario ya no está")
		return 0
	}
	return n
}

// alguien: jugador o navegador anonimo; si no se sabe quien es, contesta el error.
func (p *API) alguien(w http.ResponseWriter, r *http.Request) (quienEs, bool) {
	q := quienEs{p.quien(r), navegador(r)}
	if q.id == 0 && r.Header.Get("Authorization") != "" {
		falla(w, 401, "ficha", "Vuelve a entrar")
		return q, false
	}
	if q.id == 0 && q.anon == "" {
		falla(w, 400, "json", "No se entendió")
		return q, false
	}
	return q, true
}

func (p *API) malCom(w http.ResponseWriter, err error) {
	var e errEspera
	switch {
	case err == nil:
		contesta(w, 200, map[string]any{"ok": true})
	case errors.As(err, &e):
		w.Header().Set("Retry-After", strconv.Itoa(int(e)))
		contesta(w, 429, map[string]any{"error": "pronto", "txt": err.Error(), "seg": int(e)})
	case err == errComTope:
		falla(w, 429, "tope", err.Error())
	case err == errComOculto:
		falla(w, 403, "oculto", err.Error())
	case err == errComIgual:
		falla(w, 409, "repetido", err.Error())
	case err == errNoEsta:
		falla(w, 404, "noexiste", "Ese comentario ya no está")
	case err == errDisco, err == errLleno:
		falla(w, 503, "disco", "No se pudo guardar. Prueba en un rato")
	default:
		falla(w, 400, "texto", err.Error())
	}
}

func (p *API) hGusta(w http.ResponseWriter, r *http.Request) {
	var q struct{ Si bool }
	if !lee(w, r, &q) {
		return
	}
	k, bien := p.alguien(w, r)
	if !bien {
		return
	}
	if ok, s := p.gusta.pasaIP(r); !ok {
		espere(w, s)
		return
	}
	n, err := p.a.gusta(k, q.Si)
	if err == errNoEsta {
		p.mal(w, err)
	} else if err != nil {
		p.malCom(w, err)
	} else {
		contesta(w, 200, map[string]any{"gusta": n, "di": q.Si})
	}
}

func (p *API) hComenta(w http.ResponseWriter, r *http.Request, id int64) {
	var q struct{ Txt string }
	if !lee(w, r, &q) {
		return
	}
	t, err := limpiaComentario(q.Txt)
	if err != nil {
		p.malCom(w, err)
		return
	}
	if ok, s := p.comenta.pasaIP(r); !ok {
		espere(w, s)
		return
	}
	if ok, s := p.comentaTodos.pasa(""); !ok {
		espere(w, s)
		return
	}
	c, err := p.a.comenta(id, t)
	if err == errNoEsta {
		p.mal(w, err)
	} else if err != nil {
		p.malCom(w, err)
	} else {
		contesta(w, 200, map[string]any{"ok": true, "comentario": c})
	}
}

func (p *API) hReporta(w http.ResponseWriter, r *http.Request) {
	var q struct{}
	n := numero(w, r)
	if n == 0 || !lee(w, r, &q) {
		return
	}
	k, bien := p.alguien(w, r)
	if !bien {
		return
	}
	if ok, s := p.reporta.pasaIP(r); !ok {
		espere(w, s)
		return
	}
	// desde una misma conexion solo cuenta un reporte por comentario: que nadie tumbe uno solo cambiando de navegador
	p.malCom(w, p.a.reportaCom(n, k, func() bool {
		ip := deDonde(r)
		if ip == "" {
			return true
		}
		ok, _ := p.reportaUno.pasa(ip + " " + strconv.FormatInt(n, 10))
		return ok
	}))
}
