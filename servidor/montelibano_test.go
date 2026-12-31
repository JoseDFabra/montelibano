package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"testing"
	"time"
)

func init() { log.SetOutput(io.Discard) }

const hora = int64(3600_000)

type reloj struct {
	mu sync.Mutex
	t  int64
}

func (r *reloj) ahora() int64 { r.mu.Lock(); defer r.mu.Unlock(); return r.t }
func (r *reloj) mas(ms int64) { r.mu.Lock(); r.t += ms; r.mu.Unlock() }

func tabla(t testing.TB) *Tabla {
	q, err := leeTabla(puntosJSON)
	if err != nil {
		t.Fatal(err)
	}
	return q
}

// miercoles 6 de enero de 2027, 8 de la mañana en Bogotá
func nuevo(t testing.TB) (*Almacen, *reloj, string) {
	d := t.TempDir()
	r := &reloj{t: time.Date(2027, 1, 6, 8, 0, 0, 0, bogota).UnixMilli()}
	a, err := abre(d, tabla(t), r.ahora)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { a.cierra() })
	return a, r, d
}

func gente(t testing.TB, a *Almacen, n string) int64 {
	t.Helper()
	if _, err := a.crea(n, resume("f"+n), resume("c"+n)); err != nil {
		t.Fatal(n, err)
	}
	return a.porNick(n)
}

var nUid int

func da(t testing.TB, a *Almacen, id int64, que string) *Pago {
	t.Helper()
	nUid++
	p, err := a.punto(id, que, fmt.Sprintf("prueba-%08d", nUid))
	if err != nil {
		t.Fatal(que, err)
	}
	return p
}

func quiere(t testing.TB, p *Pago, pts int, motivo string) {
	t.Helper()
	m := ""
	if p.Fallo != nil {
		m = p.Fallo.Motivo
	}
	if p.Pts != pts || m != motivo {
		t.Fatalf("dio %d %q, se esperaba %d %q", p.Pts, m, pts, motivo)
	}
}

func Test24Horas(t *testing.T) {
	a, r, _ := nuevo(t)
	id := gente(t, a, "Ana")
	quiere(t, da(t, a, id, "m_cartones"), 100, "")
	r.mas(24*hora - 1000)
	p := da(t, a, id, "m_cartones")
	quiere(t, p, 0, "dia")
	if p.Fallo.Seg < 1 || p.Fallo.Seg > 2 {
		t.Fatal("segundos", p.Fallo.Seg)
	}
	r.mas(1000)
	quiere(t, da(t, a, id, "m_cartones"), 100, "")
	if f := a.ficha(id); f.Total != 200 {
		t.Fatal(f.Total)
	}
}

func TestMismoAviso(t *testing.T) {
	a, r, _ := nuevo(t)
	id := gente(t, a, "Ana")
	for i := 0; i < 3; i++ {
		p, err := a.punto(id, "m_moto", "uid-igual-1")
		if err != nil || p.Pts != 100 || p.Ya != (i > 0) || p.Total != 100 {
			t.Fatal(i, p, err)
		}
		r.mas(30 * hora)
	}
}

func TestOrden(t *testing.T) {
	a, r, _ := nuevo(t)
	id := gente(t, a, "Ana")
	va := func(que string, pts int, m string) { t.Helper(); r.mas(hora / 4); quiere(t, da(t, a, id, que), pts, m) }
	va("rt_flaco", 0, "falta")
	va("m_cartones", 100, "")
	va("m_moto", 100, "")
	va("rt_flaco", 0, "falta")
	va("m_cobro", 100, "")
	va("rt_pitbull", 0, "falta")
	va("rt_yuli", 0, "falta")
	va("rt_flaco", 200, "")
	va("rt_yuli", 300, "")
	va("rt_pitbull", 0, "falta")
	va("rt_olimpo", 400, "")
	va("rt_pitbull", 1000, "")
	va("tb_1", 0, "falta")
	va("tb_0", 150, "")
	va("tb_1", 250, "")
	va("no_existe", 0, "noexiste")
}

func TestRevanchasYTurnos(t *testing.T) {
	a, r, _ := nuevo(t)
	id := gente(t, a, "Ana")
	va := func(que string, pts int, m string) {
		t.Helper()
		r.mas(hora / 10)
		quiere(t, da(t, a, id, que), pts, m)
	}
	va("carr_16", 100, "")
	for i := 0; i < a.tabla.Reglas.RevanchasDia; i++ {
		va("carr_16", 5, "")
	}
	va("carr_16", 0, "revanchas")
	va("carr_pindo", 100, "") // la primera vez de otra si cuenta
	va("tr_barbero", 60, "")
	va("tr_barbero", 0, "nada")
	r.mas(24 * hora)
	va("carr_16", 5, "")
}

func TestRitmoYTope(t *testing.T) {
	a, r, _ := nuevo(t)
	id := gente(t, a, "Ana")
	// recien llegado: 120 segundos de colchon, no puede reclamar todo de una
	n := 0
	for k, c := range a.tabla.Cosas {
		if c.diaria() {
			if p := da(t, a, id, k); p.Fallo == nil {
				n++
			} else if p.Fallo.Motivo != "ritmo" || p.Fallo.Seg < 1 {
				t.Fatal(k, p.Fallo)
			}
		}
	}
	if n < 1 || n > 6 {
		t.Fatal("pasaron de una", n)
	}
	tope := false
	for k, c := range a.tabla.Cosas {
		if c.diaria() {
			r.mas(300_000)
			if p := da(t, a, id, k); p.Fallo != nil && p.Fallo.Motivo == "tope" {
				tope = true
				if p.Fallo.Seg > 16*3600 || p.Fallo.Seg < 3600 {
					t.Fatal("hasta mañana", p.Fallo.Seg)
				}
			}
		}
	}
	if dp := a.J[id].DiaPts; !tope || dp > a.tabla.Reglas.TopeDiario {
		t.Fatal("tope", tope, dp)
	}
}

func TestSemana(t *testing.T) {
	// domingo 23:59:59 en Bogota y un segundo despues
	d := time.Date(2027, 1, 10, 23, 59, 59, 0, bogota).UnixMilli()
	if semana(d) != "2027-01-04" || semana(d+1000) != "2027-01-11" {
		t.Fatal(semana(d), semana(d+1000))
	}
	a, r, _ := nuevo(t)
	x, y := gente(t, a, "Ana"), gente(t, a, "Beto")
	da(t, a, x, "m_cartones")
	r.mas(1000)
	da(t, a, x, "m_moto")
	da(t, a, y, "m_moto")
	if q := a.ranking("semana", y, true); q.Hay != 2 || q.Lista[0].N != "Ana" || q.Yo.P != 2 || q.Desde != "2027-01-04" {
		t.Fatalf("%+v", q)
	}
	r.mas(5 * 24 * hora) // ya es lunes
	if q := a.ranking("semana", y, true); q.Hay != 0 || q.Yo != nil {
		t.Fatalf("%+v", q)
	}
	da(t, a, y, "m_moto")
	if q := a.ranking("semana", y, true); q.Hay != 1 || q.Yo.P != 1 || q.Yo.Pts != 100 {
		t.Fatalf("%+v", q)
	}
	if q := a.ranking("total", y, true); q.Lista[0].N != "Ana" || q.Lista[0].Pts != 200 || q.Lista[1].Pts != 200 {
		t.Fatalf("empate: primero quien llegó antes: %+v", q)
	}
	if q := a.ranking("m_moto", x, true); q.Lista[0].N != "Beto" || q.Yo.P != 2 {
		t.Fatalf("%+v", q)
	}
}

func TestVecinos(t *testing.T) {
	a, r, _ := nuevo(t)
	var L []int64
	for i := 0; i < 70; i++ {
		id := gente(t, a, fmt.Sprintf("J%c%c", 'a'+i/8, "qwrtysdf"[i%8]))
		L = append(L, id)
		r.mas(1000)
		da(t, a, id, "m_cartones")
	}
	ve := func(id int64, n int) {
		t.Helper()
		q := a.ranking("total", id, true)
		if len(q.Lista) != 50 || q.Hay != 70 || len(q.Vecinos) != n {
			t.Fatal(len(q.Lista), q.Hay, len(q.Vecinos))
		}
		for _, v := range q.Vecinos {
			if v.P <= 50 || v.Yo != (v.P == q.Yo.P) {
				t.Fatalf("%+v", q.Vecinos)
			}
		}
	}
	ve(L[69], 3)
	ve(L[53], 5) // puesto 54: del 52 al 56
	ve(L[50], 3) // puesto 51: del 51 al 53
	ve(L[0], 0)
	a.oculta(L[69], true)
	if q := a.ranking("total", L[69], true); q.Hay != 69 || q.Yo != nil {
		t.Fatal("sigue a la vista")
	}
}

func TestNicks(t *testing.T) {
	bien := map[string]string{"  Ñoño   Pérez ": "Ñoño Pérez", "ana_99": "ana_99", "Vergara": "Vergara", "Penélope": "Penélope", "Calculo": "Calculo", "Mondragon": "Mondragon", "Diputado": "Diputado", "Jose\u0301": "José", "El Mello": "El Mello", "Marisol": "Marisol", "Computador": "Computador"}
	for s, q := range bien {
		if n, err := limpiaNick(s); err != nil || n != q {
			t.Errorf("%q: %q %v", s, n, err)
		}
	}
	for _, s := range []string{"ab", "quincecaracteres", "a<b>c", "hola!", "3015551234", "a3015551234", "123", "puta", "PUTA99", "p_u_t_a", "pu ta", "el put0", "hijueputa", "H1JUEPUT4", "puuuta", "m1erda", "gonorrea", "admin", "Adm1n", "El Admin", "ADMlN", "Moderador", "Pitbull", "p1tbu11", "hola\u202eaa", "ab\u200bcd", "", "аdmin", strings.Repeat("a", 500), "\xff\xfe\xfd"} {
		if n, err := limpiaNick(s); err == nil {
			t.Errorf("pasó %q como %q", s, n)
		}
	}
	for _, p := range [][2]string{{"José", "jose"}, {"Lolo", "L0l0"}, {"Mila", "M1la"}, {"El Mello", "el_mello"}, {"Ñoño", "nono"}} {
		if claveNick(p[0]) != claveNick(p[1]) {
			t.Error("deberían ser iguales", p)
		}
	}
	a, r, _ := nuevo(t)
	id := gente(t, a, "José")
	if _, err := a.crea("J0SE", "x", "y"); err != errNickYa {
		t.Fatal(err)
	}
	if err := a.cambiaNick(id, "JOSÉ"); err != nil {
		t.Fatal(err)
	}
	if err := a.cambiaNick(id, "Pepe"); err != errNickPront {
		t.Fatal(err)
	}
	r.mas(24 * hora)
	if err := a.cambiaNick(id, "Pepe"); err != nil {
		t.Fatal(err)
	}
	gente(t, a, "José") // quedo libre
}

func TestConcurrencia(t *testing.T) {
	a, _, d := nuevo(t)
	id := gente(t, a, "Ana")
	var w sync.WaitGroup
	var mu sync.Mutex
	dio, creo := 0, 0
	for i := 0; i < 40; i++ {
		w.Add(2)
		go func() {
			defer w.Done()
			if p, err := a.punto(id, "m_cartones", fmt.Sprintf("a-la-vez-%d", i)); err == nil && p.Pts > 0 {
				mu.Lock()
				dio++
				mu.Unlock()
			}
			a.ranking("total", id, true)
			a.respaldoSiCambio()
		}()
		go func() {
			defer w.Done()
			if _, err := a.crea("Mismo", fmt.Sprint("f", i), fmt.Sprint("c", i)); err == nil {
				mu.Lock()
				creo++
				mu.Unlock()
			}
		}()
	}
	w.Wait()
	if dio != 1 || creo != 1 {
		t.Fatal(dio, creo)
	}
	if _, err := abre(d, a.tabla, nil); err == nil {
		t.Fatal("dejó abrir los datos dos veces")
	}
}

// Se va la luz: se toma la carpeta tal como esta en ese instante, sin cerrar, y se abre aparte.
func TestCorteDeLuz(t *testing.T) {
	a, r, d := nuevo(t)
	id := gente(t, a, "Ana")
	da(t, a, id, "m_cartones")
	r.mas(hora)
	da(t, a, id, "m_moto")
	a.cambiaNick(id, "Anita")
	diario, _ := os.ReadFile(filepath.Join(d, "diario.log"))
	estado, _ := os.ReadFile(filepath.Join(d, "estado.json"))
	if n := bytes.Count(diario, []byte("\n")); n != 4 {
		t.Fatal(n)
	}
	abreCon := func(est, di []byte) *Almacen {
		n := t.TempDir()
		os.WriteFile(filepath.Join(n, "estado.json"), est, 0o600)
		os.WriteFile(filepath.Join(n, "diario.log"), di, 0o600)
		b, err := abre(n, a.tabla, r.ahora)
		if err != nil {
			t.Fatal(err)
		}
		return b
	}
	// cortado en muchos puntos: siempre abre y solo se pierde lo que no alcanzo a terminarse
	for c := 0; c <= len(diario); c += 7 {
		b := abreCon(estado, diario[:c])
		tot := 0
		for _, j := range b.J {
			tot = j.Total
		}
		if q := []int{0, 0, 100, 200, 200}[bytes.Count(diario[:c], []byte("\n"))]; tot != q {
			t.Fatal("byte", c, "total", tot, "se esperaba", q)
		}
		b.cierra()
	}
	b := abreCon(estado, diario)
	if f := b.ficha(b.porNick("anita")); f == nil || f.Total != 200 || b.deFicha(resume("fAna")) == 0 {
		t.Fatal("se perdió algo")
	}
	// foto nueva con diario viejo (corte entre los dos pasos): no se cuenta doble
	nueva, _ := b.enJSON()
	b.cierra()
	b = abreCon(nueva, diario)
	if f := b.ficha(b.porNick("anita")); f.Total != 200 {
		t.Fatal("contó doble", f.Total)
	}
	b.cierra()
	// renglon dañado en la mitad: abre, avisa y deja copia aparte
	mal := bytes.Clone(diario)
	mal[bytes.IndexByte(mal, '\n')+20] ^= 1
	b = abreCon(estado, mal)
	if L, _ := filepath.Glob(filepath.Join(b.dir, "*dañado*")); len(L) != 1 || len(b.J) != 1 {
		t.Fatal(L, len(b.J))
	}
	b.cierra()
}

func TestRespaldo(t *testing.T) {
	a, r, d := nuevo(t)
	id := gente(t, a, "Ana")
	for i := 0; i < 5; i++ {
		r.mas(25 * hora)
		da(t, a, id, "m_cartones")
		if err := a.respaldoSiCambio(); err != nil {
			t.Fatal(err)
		}
	}
	ruta := filepath.Join(d, "respaldo", copia)
	L, _ := filepath.Glob(filepath.Join(d, "respaldo", "*"))
	if len(L) != 3 {
		t.Fatal(L)
	}
	antes, _ := os.Stat(ruta)
	a.respaldoSiCambio()
	if ahora, _ := os.Stat(ruta); !os.SameFile(antes, ahora) {
		t.Fatal("copió sin haber cambios")
	}
	z, _ := os.ReadFile(ruta)
	guardada := filepath.Join(t.TempDir(), "mia.json.gz")
	os.WriteFile(guardada, z, 0o600)
	if restaura(d, guardada) == nil {
		t.Fatal("restauró con el servidor encendido")
	}
	a.borra(id, "")
	for _, n := range []string{"estado.json", "diario.log"} {
		if b, _ := os.ReadFile(filepath.Join(d, n)); bytes.Contains(b, []byte("Ana")) {
			t.Fatal("quedó rastro en", n)
		}
	}
	a.cierra()
	if err := restaura(d, guardada); err != nil {
		t.Fatal(err)
	}
	b, err := abre(d, a.tabla, r.ahora)
	if err != nil {
		t.Fatal(err)
	}
	defer b.cierra()
	if f := b.ficha(b.porNick("Ana")); f == nil || f.Total != 500 {
		t.Fatal(f)
	}
}

func TestSinUso(t *testing.T) {
	a, r, _ := nuevo(t)
	gente(t, a, "Nadie")
	da(t, a, gente(t, a, "Ana"), "m_moto")
	r.mas(61 * 24 * hora)
	a.limpiaViejos()
	if a.porNick("Nadie") != 0 || a.porNick("Ana") == 0 {
		t.Fatal("limpieza")
	}
}

/* ---- por HTTP ---- */

type sitio struct {
	t   *testing.T
	s   *httptest.Server
	ip  string
	cab map[string]string
}

func (s *sitio) pide(met, ruta, ficha string, cuerpo any) (int, map[string]any) {
	s.t.Helper()
	var b io.Reader
	if x, ok := cuerpo.(string); ok {
		b = strings.NewReader(x)
	} else if cuerpo != nil {
		j, _ := json.Marshal(cuerpo)
		b = bytes.NewReader(j)
	}
	r, _ := http.NewRequest(met, s.s.URL+ruta, b)
	if b != nil {
		r.Header.Set("Content-Type", "application/json")
	}
	if ficha != "" {
		r.Header.Set("Authorization", "Bearer "+ficha)
	}
	r.Header.Set("X-Forwarded-For", s.ip)
	for k, v := range s.cab {
		r.Header.Set(k, v)
	}
	q, err := http.DefaultClient.Do(r)
	if err != nil {
		s.t.Fatal(err)
	}
	defer q.Body.Close()
	m := map[string]any{}
	json.NewDecoder(q.Body).Decode(&m)
	return q.StatusCode, m
}

func levanta(t *testing.T) (*sitio, *Almacen, *reloj) {
	a, r, _ := nuevo(t)
	s := httptest.NewServer(manejador(nuevaAPI(a, nil)))
	t.Cleanup(s.Close)
	return &sitio{t: t, s: s, ip: "190.1.2.3"}, a, r
}

func TestAPI(t *testing.T) {
	s, a, r := levanta(t)
	if c, m := s.pide("GET", "/salud", "", nil); c != 200 || m["ok"] != true {
		t.Fatal(c, m)
	}
	c, m := s.pide("POST", "/api/entrar", "", map[string]string{"nick": "Ana"})
	if c != 200 || len(m["ficha"].(string)) != 43 || len(m["codigo"].(string)) != 14 {
		t.Fatal(c, m)
	}
	f, cod := m["ficha"].(string), m["codigo"].(string)
	b, _ := a.vuelca()
	b2, _ := a.enJSON()
	if len(b) == 0 || bytes.Contains(b2, []byte(f)) || bytes.Contains(b2, []byte(limpiaCodigo(cod))) || bytes.Contains(b2, []byte("190.1")) {
		t.Fatal("se guardó un secreto o una IP")
	}
	if c, _ := s.pide("POST", "/api/entrar", "", map[string]string{"nick": "ANA"}); c != 409 {
		t.Fatal(c)
	}
	// el cliente no puede poner los puntos
	c, m = s.pide("POST", "/api/punto", f, `{"que":"m_cartones","id":"abcdefgh1","pts":99999,"puntos":99999}`)
	if c != 200 || m["pts"] != 100.0 || m["total"] != 100.0 || m["puesto"] != 1.0 {
		t.Fatal(c, m)
	}
	if c, m = s.pide("POST", "/api/punto", f, map[string]string{"que": "m_cartones", "id": "abcdefgh2"}); m["motivo"] != "dia" {
		t.Fatal(c, m)
	}
	for _, x := range []string{`{"que":"no","id":"abcdefgh3"}`, `{"que":"m_moto","id":"x"}`, `{`, `[]`, `{"que":"m_moto","id":"abcdefgh3"}{}`, ``} {
		if c, _ := s.pide("POST", "/api/punto", f, x); c != 400 {
			t.Fatal(x, c)
		}
	}
	if c, _ := s.pide("POST", "/api/punto", f, `{"que":"`+strings.Repeat("a", 3000)+`"}`); c != 413 {
		t.Fatal(c)
	}
	if c, _ := s.pide("POST", "/api/punto", strings.Repeat("x", 43), map[string]string{"que": "m_moto", "id": "abcdefgh3"}); c != 401 {
		t.Fatal(c)
	}
	if c, _ := s.pide("GET", "/api/raro", "", nil); c != 404 {
		t.Fatal(c)
	}
	// otro equipo
	c, m = s.pide("POST", "/api/seguir", "", map[string]string{"codigo": strings.ToLower(cod)})
	if c != 200 || m["nick"] != "Ana" {
		t.Fatal(c, m)
	}
	f2 := m["ficha"].(string)
	if _, m = s.pide("GET", "/api/yo", f2, nil); m["total"] != 100.0 || m["puesto"] != 1.0 || m["semana"] != 100.0 {
		t.Fatal(m)
	}
	// a adivinar codigos: se cierra rapido
	n := 0
	for i := 0; i < 12; i++ {
		if c, _ := s.pide("POST", "/api/seguir", "", map[string]string{"codigo": nuevoCodigo()}); c == 404 {
			n++
		}
	}
	if n > 4 {
		t.Fatal("intentos", n)
	}
	r.mas(24 * hora)
	if c, m = s.pide("POST", "/api/nick", f, map[string]string{"nick": "Ana Dos"}); c != 200 {
		t.Fatal(c, m)
	}
	if c, m = s.pide("POST", "/api/nick", f, map[string]string{"nick": "Ana Tres"}); c != 429 {
		t.Fatal(c, m)
	}
	if c, m = s.pide("GET", "/api/ranking?que=mision:cartones&cerca=1", f, nil); c != 200 || m["hay"] != 1.0 {
		t.Fatal(c, m)
	}
	if c, _ = s.pide("GET", "/api/ranking?que=otro", "", nil); c != 400 {
		t.Fatal(c)
	}
	// desde otra pagina, no
	for k, v := range map[string]string{"Origin": "https://otra.com", "Sec-Fetch-Site": "cross-site"} {
		s.cab = map[string]string{k: v}
		if c, _ = s.pide("POST", "/api/borrar", f, `{}`); c != 403 {
			t.Fatal(c)
		}
	}
	s.cab = nil
	if c, _ = s.pide("POST", "/api/borrar", f, `{}`); c != 200 {
		t.Fatal(c)
	}
	if c, _ = s.pide("GET", "/api/yo", f2, nil); c != 401 {
		t.Fatal(c)
	}
	if _, m = s.pide("GET", "/api/ranking", "", nil); m["hay"] != 0.0 || len(m["lista"].([]any)) != 0 {
		t.Fatal(m)
	}
}

func TestLimitePorIP(t *testing.T) {
	s, _, _ := levanta(t)
	mal := 0
	for i := 0; i < 20; i++ {
		if c, _ := s.pide("POST", "/api/entrar", "", map[string]string{"nick": fmt.Sprintf("Gente %c", "qwertyuopasdfghjkzxc"[i])}); c == 429 {
			mal++
		}
	}
	if mal != 5 {
		t.Fatal(mal)
	}
	s.ip = "190.9.9.9"
	if c, _ := s.pide("POST", "/api/entrar", "", map[string]string{"nick": "Otra casa"}); c != 200 {
		t.Fatal(c)
	}
}

func TestDeDonde(t *testing.T) {
	for _, q := range [][3]string{
		{"172.18.0.3:999", "190.1.1.1", "190.1.1.1"},
		{"172.18.0.3:999", "6.6.6.6, 190.1.1.1", "190.1.1.1"},             // el primero lo invento el visitante
		{"172.18.0.3:999", "6.6.6.6, 190.1.1.1, 172.18.0.2", "190.1.1.1"}, // dos proxies
		{"8.8.8.8:999", "190.1.1.1", "8.8.8.8"},                           // no viene de nuestra red: no se le cree
		{"127.0.0.1:9", "", ""},
		{"127.0.0.1:9", "basura", ""},
		{"172.18.0.3:9", "172.18.0.1", ""},
		{"127.0.0.1:9", "2800:e2:1:2:3:4:5:6", "2800:e2:1:2::"},
	} {
		r := httptest.NewRequest("GET", "/", nil)
		r.RemoteAddr = q[0]
		if q[1] != "" {
			r.Header.Set("X-Forwarded-For", q[1])
		}
		if d := deDonde(r); d != q[2] {
			t.Error(q, d)
		}
	}
}

/* ---- la tabla contra el juego ---- */

// Si alguien agrega una mision, reto, carrera, trabajo o recorrido al juego y no lo pone en puntos.json, esto falla.
func TestTablaContraElJuego(t *testing.T) {
	src := "../src"
	if _, err := os.Stat(src); err != nil {
		t.Skip("sin las fuentes del juego al lado")
	}
	L, _ := filepath.Glob(src + "/*.js")
	hay := map[string]string{}
	re := regexp.MustCompile
	carta := re(`\{k:'((?:m|vu|tr|rt|rc)_\w+)'`)
	hecha := re(`G\.h\.(\w+)=[^=]`)
	mision := re(`\{id:'(\w+)',(?:(?:nb|de|qs|rec|am):\w+,)?n:(?:'(?:[^'\\]|\\.)*'|NBM1\.n),(?:(?:cob:1|nino:1|ic:'\w+'),)*q:`)
	cada := map[string][2]string{
		"56-carreras.js":         {`(?m)^ \{id:'(\w+)',n:`, "carr_"},
		"73-recorridos.js":       {`(?m)^ \{id:'(\w+)',n:'`, "rc_"},
		"72-misiones-pausa.js":   {`\['(\w+)','(?:Nivel \d|Extra|Ganarle)`, "rt_"},
		"86-misiones-barrios.js": {`(?m)^ ?\{id:'(\w+)',n:`, "m_"},
	}
	for _, f := range L {
		b, err := os.ReadFile(f)
		if err != nil {
			t.Fatal(err)
		}
		s, n := string(b), filepath.Base(f)
		busca := func(r *regexp.Regexp, pre string) {
			for _, m := range r.FindAllStringSubmatch(s, -1) {
				hay[pre+m[1]] = n
			}
		}
		busca(carta, "")
		if n != "91-ranking.js" {
			for _, m := range hecha.FindAllStringSubmatch(s, -1) {
				if k := map[string]string{"vuelo": "vu_pasajero", "piloto": "vu_piloto", "vuelos5": "vu_sitios"}[m[1]]; k != "" {
					hay[k] = n
				} else {
					hay["m_"+m[1]] = n
				}
			}
		}
		if q, ok := cada[n]; ok {
			busca(re(q[0]), q[1])
		} else {
			busca(mision, "m_")
		}
		if strings.HasPrefix(n, "88-torneo") {
			for i := range re(`,niv:\d,pr:\d+,di:`).FindAllString(s, -1) {
				hay[fmt.Sprint("tb_", i)] = n
			}
		}
		if strings.Contains(s, "TRABAJOS") {
			busca(re(`\{id:'(\w+)',sitio:'`), "tr_")
		}
	}
	q := tabla(t)
	sin := map[string]bool{}
	for _, k := range q.SinPuntos {
		sin[k] = true
	}
	for k, f := range hay {
		if q.Cosas[k] == nil && !sin[k] {
			t.Errorf("el juego tiene %s (%s) y no está en puntos.json", k, f)
		}
	}
	for k := range q.Cosas {
		if hay[k] == "" {
			t.Errorf("puntos.json tiene %s y no se ve en el juego", k)
		}
	}
	t.Logf("%d cosas en el juego, %d en la tabla", len(hay), len(q.Cosas))
}

func BenchmarkRanking(b *testing.B) {
	a, _, _ := nuevo(b)
	for i := 0; i < 10000; i++ {
		a.mete(&Jugador{ID: int64(i + 1), Nick: fmt.Sprint("n", i), Codigo: fmt.Sprint(i), Total: i, Ult: 1})
	}
	for b.Loop() {
		a.ver++
		a.ranking("total", 50, true)
	}
}
