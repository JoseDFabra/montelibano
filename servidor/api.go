package main

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io"
	"mime"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
	"time"
)

type API struct {
	a *Almacen
	w *MercadoPago // nil: aportes en linea apagados
	// limites
	gen, entrar, seguir, seguirTodos, entrarTodos, punto, cambio, aporta, aportaTodos, mira, gusta, comenta, comentaTodos, reporta, reportaUno, marca *Limite
}

func nuevaAPI(a *Almacen, w *MercadoPago) *API {
	return &API{a: a, w: w,
		gen:          nuevoLimite(120, 250*time.Millisecond), // 4 por segundo por IP
		entrar:       nuevoLimite(15, 4*time.Minute),         // muchos celulares comparten IP: 15 de una y luego uno cada 4 min
		entrarTodos:  nuevoLimite(300, 5*time.Second),
		seguir:       nuevoLimite(5, 5*time.Minute),
		seguirTodos:  nuevoLimite(60, 20*time.Second),
		punto:        nuevoLimite(20, 2*time.Second),
		cambio:       nuevoLimite(10, time.Minute),
		aporta:       nuevoLimite(10, time.Minute),
		aportaTodos:  nuevoLimite(200, 5*time.Second),
		mira:         nuevoLimite(1, 3*time.Second),
		gusta:        nuevoLimite(30, 30*time.Second),
		comenta:      nuevoLimite(10, time.Minute),
		comentaTodos: nuevoLimite(100, 5*time.Second),
		reporta:      nuevoLimite(15, time.Minute),
		marca:        nuevoLimite(12, 10*time.Second),
		reportaUno:   nuevoLimite(1, 24*time.Hour)}
}

func (p *API) rutas(m *http.ServeMux) {
	m.HandleFunc("GET /salud", func(w http.ResponseWriter, r *http.Request) {
		p.a.mu.Lock()
		bien := !p.a.roto
		p.a.mu.Unlock()
		cod := 200
		if !bien {
			cod = 503
		}
		contesta(w, cod, map[string]any{"montelibano": 1, "ok": bien})
	})
	m.HandleFunc("GET /api/tabla", p.cuida(func(w http.ResponseWriter, r *http.Request) {
		contesta(w, 200, map[string]any{"cosas": p.a.tabla.Cosas, "reglas": p.a.tabla.Reglas})
	}))
	m.HandleFunc("POST /api/entrar", p.cuida(p.hEntrar))
	m.HandleFunc("POST /api/seguir", p.cuida(p.hSeguir))
	m.HandleFunc("GET /api/yo", p.cuida(p.conJugador(func(w http.ResponseWriter, r *http.Request, id int64) {
		if f := p.a.ficha(id); f != nil {
			contesta(w, 200, f)
		} else {
			falla(w, 401, "ficha", "Vuelve a entrar")
		}
	})))
	m.HandleFunc("POST /api/punto", p.cuida(p.conJugador(p.hPunto)))
	m.HandleFunc("GET /api/ranking", p.cuida(p.hRanking))
	m.HandleFunc("POST /api/nick", p.cuida(p.conJugador(p.hNick)))
	m.HandleFunc("POST /api/borrar", p.cuida(p.conJugador(func(w http.ResponseWriter, r *http.Request, id int64) {
		var q struct{}
		if !lee(w, r, &q) {
			return
		}
		if err := p.a.borra(id, navegador(r)); err != nil && err != errNoEsta {
			falla(w, 503, "disco", "No se pudo borrar. Prueba en un rato")
			return
		}
		contesta(w, 200, map[string]any{"ok": true})
	})))
	p.rutasAportes(m)
	p.rutasComentarios(m)
	p.rutasMarcas(m)
	m.HandleFunc("/api/", func(w http.ResponseWriter, r *http.Request) { falla(w, 404, "noexiste", "No existe") })
}

func contesta(w http.ResponseWriter, cod int, v any) {
	b, _ := json.Marshal(v)
	h := w.Header()
	h.Set("Content-Type", "application/json; charset=utf-8")
	h.Set("Cache-Control", "no-store")
	w.WriteHeader(cod)
	w.Write(b)
}

func falla(w http.ResponseWriter, cod int, motivo, txt string) {
	contesta(w, cod, map[string]any{"error": motivo, "txt": txt})
}

func espere(w http.ResponseWriter, seg int) {
	w.Header().Set("Retry-After", strconv.Itoa(seg))
	contesta(w, 429, map[string]any{"error": "muchos", "txt": "Muy seguido. Espera un momento", "seg": seg})
}

// cuida: limite por IP, tiempo maximo y solo desde la propia pagina.
func (p *API) cuida(f http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		c := http.NewResponseController(w)
		c.SetReadDeadline(time.Now().Add(10 * time.Second))
		c.SetWriteDeadline(time.Now().Add(15 * time.Second))
		if ok, s := p.gen.pasaIP(r); !ok {
			espere(w, s)
			return
		}
		if r.Method == "POST" && !propio(r) {
			falla(w, 403, "origen", "Solo desde la página del juego")
			return
		}
		f(w, r)
	}
}

// propio: la llamada viene de la misma pagina. Lo dice el navegador, que no deja que otra pagina lo falsifique.
func propio(r *http.Request) bool {
	if s := r.Header.Get("Sec-Fetch-Site"); s != "" {
		return s == "same-origin"
	}
	o := r.Header.Get("Origin")
	if o == "" {
		return true // no es un navegador
	}
	u, err := url.Parse(o)
	return err == nil && u.Host == r.Host
}

func lee(w http.ResponseWriter, r *http.Request, v any) bool {
	if t, _, _ := mime.ParseMediaType(r.Header.Get("Content-Type")); t != "application/json" {
		falla(w, 415, "tipo", "Se espera JSON")
		return false
	}
	d := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1024))
	err := d.Decode(v)
	if err == nil {
		if _, err = d.Token(); err == io.EOF {
			return true
		}
	}
	var g *http.MaxBytesError
	if errors.As(err, &g) {
		falla(w, 413, "grande", "Demasiado grande")
	} else {
		falla(w, 400, "json", "No se entendió")
	}
	return false
}

func resume(s string) string { h := sha256.Sum256([]byte(s)); return hex.EncodeToString(h[:]) }

func azar(n int) []byte {
	b := make([]byte, n)
	if _, err := rand.Read(b); err != nil {
		panic(err)
	}
	return b
}

func nuevaFicha() string { return base64.RawURLEncoding.EncodeToString(azar(32)) }

// Codigo de 12 signos sin letras que se confundan (no hay I, L, O, U): 60 bits al azar.
const abc = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"

func nuevoCodigo() string {
	b := azar(12)
	for i := range b {
		b[i] = abc[b[i]&31]
	}
	return string(b)
}

func conRayas(c string) string { return c[:4] + "-" + c[4:8] + "-" + c[8:] }

func limpiaCodigo(s string) string {
	s = strings.NewReplacer("O", "0", "I", "1", "L", "1", "-", "", " ", "").Replace(strings.ToUpper(s))
	if len(s) != 12 || strings.Trim(s, abc) != "" {
		return ""
	}
	return s
}

func (p *API) quien(r *http.Request) int64 {
	t, ok := strings.CutPrefix(r.Header.Get("Authorization"), "Bearer ")
	if !ok || len(t) != 43 {
		return 0
	}
	return p.a.deFicha(resume(t))
}

func (p *API) conJugador(f func(http.ResponseWriter, *http.Request, int64)) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := p.quien(r)
		if id == 0 {
			falla(w, 401, "ficha", "Vuelve a entrar")
			return
		}
		f(w, r, id)
	}
}

func (p *API) mal(w http.ResponseWriter, err error) {
	switch err {
	case errNickYa:
		falla(w, 409, "ocupado", err.Error())
	case errNickPront:
		falla(w, 429, "pronto", err.Error())
	case errDisco, errLleno:
		falla(w, 503, "disco", "No se pudo guardar. Prueba en un rato")
	case errNoEsta:
		falla(w, 401, "ficha", "Vuelve a entrar")
	default:
		falla(w, 400, "nick", err.Error())
	}
}

func (p *API) hEntrar(w http.ResponseWriter, r *http.Request) {
	var q struct{ Nick string }
	if !lee(w, r, &q) {
		return
	}
	n, err := limpiaNick(q.Nick)
	if err == nil && p.a.porNick(n) != 0 {
		err = errNickYa
	}
	if err != nil {
		p.mal(w, err)
		return
	}
	if ok, s := p.entrar.pasaIP(r); !ok {
		espere(w, s)
		return
	}
	if ok, s := p.entrarTodos.pasa(""); !ok {
		espere(w, s)
		return
	}
	f, c := nuevaFicha(), nuevoCodigo()
	j, err := p.a.crea(n, resume(f), resume(c))
	if err != nil {
		p.mal(w, err)
		return
	}
	contesta(w, 200, map[string]any{"ficha": f, "codigo": conRayas(c), "nick": j})
}

func (p *API) hSeguir(w http.ResponseWriter, r *http.Request) {
	var q struct{ Codigo string }
	if !lee(w, r, &q) {
		return
	}
	c := limpiaCodigo(q.Codigo)
	if c == "" {
		falla(w, 400, "codigo", "El código tiene 12 letras y números")
		return
	}
	if ok, s := p.seguir.pasaIP(r); !ok {
		espere(w, s)
		return
	}
	if ok, s := p.seguirTodos.pasa(""); !ok {
		espere(w, s)
		return
	}
	f := nuevaFicha()
	j, err := p.a.sigue(resume(c), resume(f))
	if err == errNoEsta {
		falla(w, 404, "codigo", "Ese código no existe. Revísalo")
		return
	} else if err != nil {
		p.mal(w, err)
		return
	}
	contesta(w, 200, map[string]any{"ficha": f, "codigo": conRayas(c), "nick": j})
}

var esUid = regexp.MustCompile(`^[A-Za-z0-9-]{8,40}$`)

func (p *API) hPunto(w http.ResponseWriter, r *http.Request, id int64) {
	var q struct {
		Que string
		Id  string
	}
	if !lee(w, r, &q) {
		return
	}
	if !esUid.MatchString(q.Id) || p.a.tabla.Cosas[q.Que] == nil {
		falla(w, 400, "noexiste", "Eso no da puntos")
		return
	}
	if ok, s := p.punto.pasa(strconv.FormatInt(id, 10)); !ok {
		espere(w, s)
		return
	}
	g, err := p.a.punto(id, q.Que, q.Id)
	if err != nil {
		p.mal(w, err)
		return
	}
	v := map[string]any{"total": g.Total, "puesto": g.Puesto}
	if f := g.Fallo; f == nil {
		v["estado"], v["pts"], v["primera"], v["ya"] = "bien", g.Pts, g.Primera, g.Ya
	} else {
		v["estado"], v["motivo"] = "no", f.Motivo
		if f.Seg > 0 {
			v["seg"] = f.Seg
		}
		if f.Falta != "" {
			v["falta"], v["falta_n"] = f.Falta, p.a.tabla.Cosas[f.Falta].N
		}
	}
	contesta(w, 200, v)
}

func (p *API) hRanking(w http.ResponseWriter, r *http.Request) {
	que := r.URL.Query().Get("que")
	if que == "" {
		que = "total"
	}
	if que != "total" && que != "semana" {
		k, ok := strings.CutPrefix(que, "mision:")
		if ok && p.a.tabla.Cosas[k] == nil {
			k = "m_" + k
		}
		if !ok || p.a.tabla.Cosas[k] == nil {
			falla(w, 400, "noexiste", "Ese ranking no existe")
			return
		}
		que = k
	}
	contesta(w, 200, p.a.ranking(que, p.quien(r), r.URL.Query().Get("cerca") == "1"))
}

func (p *API) hNick(w http.ResponseWriter, r *http.Request, id int64) {
	var q struct{ Nick string }
	if !lee(w, r, &q) {
		return
	}
	if ok, s := p.cambio.pasa(strconv.FormatInt(id, 10)); !ok {
		espere(w, s)
		return
	}
	n, err := limpiaNick(q.Nick)
	if err == nil {
		err = p.a.cambiaNick(id, n)
	}
	if err != nil {
		p.mal(w, err)
		return
	}
	contesta(w, 200, map[string]any{"ok": true, "nick": n})
}
