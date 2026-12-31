package main

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"log"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"
)

// Wompi de mentira: contesta lo que la prueba le ponga. Nada de esto sale de la maquina.
type falso struct {
	mu    sync.Mutex
	tx    []Tx
	caido bool
	n     int
	s     *httptest.Server
}

const llavePriv, llaveInt = "prv_test_SECRETOPRIVADO", "test_integrity_SECRETOINTEGRIDAD"

func nuevoFalso(t testing.TB) *falso {
	f := &falso{}
	f.s = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		f.mu.Lock()
		defer f.mu.Unlock()
		f.n++
		if f.caido {
			w.WriteHeader(502)
			return
		}
		if r.Header.Get("Authorization") != "Bearer "+llavePriv {
			w.WriteHeader(401)
			return
		}
		if id, ok := strings.CutPrefix(r.URL.Path, "/v1/transactions/"); ok {
			for _, x := range f.tx {
				if x.ID == id {
					json.NewEncoder(w).Encode(map[string]any{"data": x})
					return
				}
			}
			w.WriteHeader(404)
			return
		}
		L := []Tx{}
		for _, x := range f.tx {
			if x.Ref == r.URL.Query().Get("reference") {
				L = append(L, x)
			}
		}
		json.NewEncoder(w).Encode(map[string]any{"data": L})
	}))
	t.Cleanup(f.s.Close)
	return f
}

func (f *falso) pon(L ...Tx) { f.mu.Lock(); f.tx = L; f.mu.Unlock() }
func (f *falso) cae(v bool)  { f.mu.Lock(); f.caido = v; f.mu.Unlock() }

func (f *falso) env(k string) string {
	return map[string]string{"WOMPI_PUBLIC_KEY": "pub_test_abc", "WOMPI_PRIVATE_KEY": llavePriv, "WOMPI_INTEGRITY_SECRET": llaveInt, "MTL_SITIO": "https://montelibano.fabrastudios.com", "MTL_WOMPI_FALSO": f.s.URL}[k]
}

func levantaW(t *testing.T) (*sitio, *API, *reloj, *falso) {
	a, r, _ := nuevo(t)
	f := nuevoFalso(t)
	w, no := leeWompi(f.env)
	if w == nil {
		t.Fatal(no)
	}
	p := nuevaAPI(a, w)
	p.mira = nuevoLimite(1000, time.Microsecond)
	p.aporta = nuevoLimite(1000, time.Microsecond)
	s := httptest.NewServer(manejador(p))
	t.Cleanup(s.Close)
	return &sitio{t: t, s: s, ip: "190.1.2.3"}, p, r, f
}

func (s *sitio) aporta(ficha string, c map[string]any) (string, map[string]any) {
	s.t.Helper()
	q := map[string]any{"monto": 20000, "mostrar": "nick", "mayor": true}
	for k, v := range c {
		q[k] = v
	}
	cod, m := s.pide("POST", "/api/aporte", ficha, q)
	if cod != 200 {
		s.t.Fatal(cod, m)
	}
	return m["referencia"].(string), m
}

func (s *sitio) estado(ref, id, q string) {
	s.t.Helper()
	if id != "" {
		id = "?id=" + id
	}
	if _, m := s.pide("GET", "/api/aporte/"+ref+id, "", nil); m["estado"] != q {
		s.t.Fatalf("estado %v, se esperaba %s", m, q)
	}
}

func total(p *API) int64 { return p.a.aportes("total", 0).Recaudado }

func ok(ref string) Tx {
	return Tx{ID: "tx-" + ref[4:9], Ref: ref, Estado: "APPROVED", Cent: 2000000, Moneda: "COP"}
}

func TestEnlace(t *testing.T) {
	s, _, _, _ := levantaW(t)
	ref, m := s.aporta("", map[string]any{"nombre": "Ana"})
	if !esRef.MatchString(ref) || len(m["aportante"].(string)) != 43 {
		t.Fatal(m)
	}
	u, err := url.Parse(m["url"].(string))
	if err != nil {
		t.Fatal(err)
	}
	q := u.Query()
	h := sha256.Sum256([]byte(ref + "2000000COP" + q.Get("expiration-time") + llaveInt))
	if q.Get("signature:integrity") != hex.EncodeToString(h[:]) || q.Get("amount-in-cents") != "2000000" || q.Get("reference") != ref || q.Get("public-key") != "pub_test_abc" || q.Get("redirect-url") != "https://montelibano.fabrastudios.com/gracias?ref="+ref {
		t.Fatal(q)
	}
	// 8:00 en Bogota + 2 horas = 15:00 UTC
	if q.Get("expiration-time") != "2027-01-06T15:00:00.000Z" || m["vence"] != "2027-01-06T15:00:00.000Z" {
		t.Fatal(q.Get("expiration-time"))
	}
	for _, x := range []string{llavePriv, llaveInt} {
		if strings.Contains(m["url"].(string), x) {
			t.Fatal("se fue una llave")
		}
	}
}

func TestAprobadoYDuplicado(t *testing.T) {
	s, p, _, f := levantaW(t)
	ref, _ := s.aporta("", map[string]any{"nombre": "Ana"})
	s.estado(ref, "", "pendiente") // volver de Wompi no basta
	if total(p) != 0 {
		t.Fatal("contó sin pago")
	}
	x := ok(ref)
	y := x
	y.ID = "tx-segundo"
	f.pon(x, y)
	for i := 0; i < 4; i++ {
		s.estado(ref, x.ID, "aprobado")
	}
	var w sync.WaitGroup
	for i := 0; i < 20; i++ {
		w.Add(1)
		go func() { defer w.Done(); p.a.resuelve(ref, []Tx{x, y}) }()
	}
	w.Wait()
	if r := p.a.aportes("total", 0); r.Recaudado != 20000 || r.Aportes != 1 || r.Lista[0].Nombre != "Ana" {
		t.Fatalf("%+v", r)
	}
}

func TestLoQueNoCuenta(t *testing.T) {
	s, p, _, f := levantaW(t)
	ref, _ := s.aporta("", map[string]any{"nombre": "Ana"})
	otra, _ := s.aporta("", map[string]any{"nombre": "Beto"})
	x := ok(ref)
	x.Estado = "DECLINED"
	f.pon(x)
	s.estado(ref, "", "rechazado")
	// referencia ajena: el id de otro pago aprobado (de otra persona o de otro proyecto) no sirve
	f.pon(ok(otra), Tx{ID: "tx-coco", Ref: "COCO-1", Estado: "APPROVED", Cent: 2000000, Moneda: "COP"})
	s.estado(ref, "tx-coco", "rechazado")
	s.estado(ref, ok(otra).ID, "rechazado")
	if total(p) != 0 {
		t.Fatal("contó lo ajeno")
	}
	// en el mismo enlace intenta con otro medio y pasa
	f.pon(x, func() Tx { q := ok(ref); q.ID = "tx-nuevo"; return q }())
	s.estado(ref, "", "aprobado")
	// monto o moneda cambiados
	for _, c := range []func(*Tx){func(q *Tx) { q.Cent = 100 }, func(q *Tx) { q.Cent = 200000000 }, func(q *Tx) { q.Moneda = "USD" }} {
		r, _ := s.aporta("", map[string]any{"nombre": "Caro"})
		q := ok(r)
		c(&q)
		f.pon(q)
		s.estado(r, "", "revision")
	}
	if total(p) != 20000 {
		t.Fatal(total(p))
	}
	if c, _ := s.pide("GET", "/api/aporte/MTL-00000000000000000000", "", nil); c != 404 {
		t.Fatal(c)
	}
}

func TestAlOtroDiaYReversado(t *testing.T) {
	s, p, r, f := levantaW(t)
	c := context.Background()
	ref, _ := s.aporta("", map[string]any{"nombre": "Ana"})
	x := ok(ref)
	x.Estado = "PENDING"
	f.pon(x)
	for i := 0; i < 20; i++ {
		if err := p.repasa(c); err != nil {
			t.Fatal(err)
		}
		r.mas(hora)
	}
	s.estado(ref, "", "pendiente")
	r.mas(6 * hora)
	x.Estado = "APPROVED"
	f.pon(x)
	p.repasa(c)
	if q, _ := p.a.aporte(ref); q.Estado != "aprobado" || total(p) != 20000 {
		t.Fatal(q)
	}
	// aprobado: se mira una vez al dia, no a cada rato
	f.mu.Lock()
	n := f.n
	f.mu.Unlock()
	for i := 0; i < 23; i++ {
		r.mas(hora)
		p.repasa(c)
	}
	if f.n > n+1 {
		t.Fatal("pregunta demasiado", f.n-n)
	}
	r.mas(5 * 24 * hora)
	x.Estado = "VOIDED"
	f.pon(x)
	p.repasa(c)
	if q, _ := p.a.aporte(ref); q.Estado != "anulado" || total(p) != 0 || len(p.a.aportes("total", 0).Lista) != 0 {
		t.Fatal("no descontó", q)
	}
}

func TestVence(t *testing.T) {
	s, p, r, f := levantaW(t)
	c := context.Background()
	ref, _ := s.aporta("", map[string]any{"mostrar": "anonimo"})
	for i := 0; i < 8*4; i++ {
		p.repasa(c)
		r.mas(6 * hora)
	}
	p.repasa(c)
	if q, _ := p.a.aporte(ref); q.Estado != "vencido" {
		t.Fatal(q)
	}
	f.mu.Lock()
	n := f.n
	f.mu.Unlock()
	r.mas(24 * hora)
	p.repasa(c)
	if f.n != n {
		t.Fatal("sigue preguntando")
	}
	r.mas(60 * 24 * hora)
	p.a.limpiaViejos()
	if _, hay := p.a.aporte(ref); hay {
		t.Fatal("no se olvidó")
	}
}

func TestWompiCaido(t *testing.T) {
	s, p, r, f := levantaW(t)
	ref, _ := s.aporta("", map[string]any{"nombre": "Ana"})
	f.pon(ok(ref))
	f.cae(true)
	if p.repasa(context.Background()) == nil {
		t.Fatal("no se dio cuenta")
	}
	s.estado(ref, "tx-1234", "pendiente")
	if c, m := s.pide("GET", "/salud", "", nil); c != 200 || m["ok"] != true {
		t.Fatal(c, m)
	}
	f.cae(false)
	r.mas(hora)
	if err := p.repasa(context.Background()); err != nil || total(p) != 20000 {
		t.Fatal(err, total(p))
	}
}

func TestLlaves(t *testing.T) {
	base := map[string]string{"WOMPI_PUBLIC_KEY": "pub_prod_a", "WOMPI_PRIVATE_KEY": "prv_prod_SECRETO", "WOMPI_INTEGRITY_SECRET": "prod_integrity_SECRETO", "MTL_SITIO": "https://x.co"}
	con := func(L ...string) func(string) string {
		m := map[string]string{}
		for k, v := range base {
			m[k] = v
		}
		for i := 0; i < len(L); i += 2 {
			m[L[i]] = L[i+1]
		}
		return func(k string) string { return m[k] }
	}
	if w, no := leeWompi(con()); w == nil || w.api != "https://production.wompi.co/v1" {
		t.Fatal(no)
	}
	for _, e := range []func(string) string{
		con("WOMPI_PUBLIC_KEY", "", "WOMPI_PRIVATE_KEY", "", "WOMPI_INTEGRITY_SECRET", ""),
		con("WOMPI_PRIVATE_KEY", ""), con("WOMPI_PRIVATE_KEY", "prv_test_SECRETO"), con("WOMPI_PUBLIC_KEY", "pub_test_a"),
		con("WOMPI_PUBLIC_KEY", "prv_prod_SECRETO", "WOMPI_PRIVATE_KEY", "pub_prod_a"), con("WOMPI_INTEGRITY_SECRET", "prod_events_SECRETO"),
		con("MTL_SITIO", ""), con("MTL_WOMPI_FALSO", "http://127.0.0.1:9"), // con llaves reales no se acepta el de mentira
	} {
		if w, no := leeWompi(e); w != nil || no == "" || strings.Contains(no, "SECRETO") {
			t.Fatal(no)
		}
	}
	// apagado: lo demas sigue
	s, _, _ := levanta(t)
	if c, m := s.pide("GET", "/api/aportes", "", nil); c != 200 || m["activo"] != false || len(m["lista"].([]any)) != 0 {
		t.Fatal(c, m)
	}
	if c, m := s.pide("POST", "/api/aporte", "", map[string]any{"monto": 20000, "mostrar": "anonimo", "mayor": true}); c != 503 || m["error"] != "apagado" {
		t.Fatal(c, m)
	}
}

func TestPedidosMalos(t *testing.T) {
	s, _, _, _ := levantaW(t)
	s.pide("POST", "/api/entrar", "", map[string]string{"nick": "Dueña"})
	for _, x := range [][3]string{
		{`{"monto":4999,"mostrar":"anonimo","mayor":true}`, "monto"}, {`{"monto":2000001,"mostrar":"anonimo","mayor":true}`, "monto"},
		{`{"monto":-20000,"mostrar":"anonimo","mayor":true}`, "monto"}, {`{"monto":20000.5,"mostrar":"anonimo","mayor":true}`, "json"},
		{`{"monto":"20000","mostrar":"anonimo","mayor":true}`, "json"}, {`{"monto":20000,"mostrar":"anonimo"}`, "mayor"},
		{`{"monto":20000,"mostrar":"nick","mayor":true}`, "nick"}, {`{"monto":20000,"mostrar":"nick","nombre":"<b>hola","mayor":true}`, "nick"},
		{`{"monto":20000,"mostrar":"nick","nombre":"puta","mayor":true}`, "nick"}, {`{"monto":20000,"mostrar":"nick","nombre":"duena","mayor":true}`, "ocupado"},
		{`{"monto":20000,"mostrar":"nick","nombre":"Anónimo","mayor":true}`, "nick"}, {`{"monto":20000,"mostrar":"otro","mayor":true}`, "json"},
	} {
		if c, m := s.pide("POST", "/api/aporte", "", x[0]); c < 400 || m["error"] != x[1] {
			t.Error(x[0], c, m)
		}
	}
}

func TestQuienEsQuien(t *testing.T) {
	s, p, r, f := levantaW(t)
	_, m := s.pide("POST", "/api/entrar", "", map[string]string{"nick": "Kike"})
	ficha := m["ficha"].(string)
	var L []Tx
	paga := func(ficha string, c map[string]any) map[string]any {
		ref, m := s.aporta(ficha, c)
		L = append(L, ok(ref))
		f.pon(L...)
		s.estado(ref, "", "aprobado")
		r.mas(1000)
		return m
	}
	// el mismo nombre en dos navegadores son dos personas; el mismo navegador suma junto
	ana := paga("", map[string]any{"nombre": "Ana"})
	paga("", map[string]any{"nombre": "Ana", "aportante": ana["aportante"]})
	paga("", map[string]any{"nombre": "Ana"})
	paga(ficha, nil)
	paga(ficha, nil)
	paga(ficha, nil)
	paga(ficha, map[string]any{"mostrar": "anonimo"})
	id := p.a.porNick("Kike")
	q := p.a.aportes("mes", id)
	if q.Recaudado != 140000 || q.Aportes != 7 || q.Anonimos.Veces != 1 || len(q.Lista) != 3 || q.Lista[0].Nombre != "Kike" || !q.Lista[0].Yo || q.Lista[0].Total != 60000 || q.Lista[1].Total != 40000 || q.Lista[2].Total != 20000 || q.Desde != "2027-01-01" {
		t.Fatalf("%+v", q)
	}
	// aportar no da puntos
	if x := p.a.ficha(id); x.Total != 0 || len(p.a.ranking("total", id, true).Lista) != 0 {
		t.Fatal("dio puntos")
	}
	// cambia el nick: la tabla lo sigue
	p.a.cambiaNick(id, "Quique")
	if q = p.a.aportes("total", 0); q.Lista[0].Nombre != "Quique" || q.Lista[0].Yo {
		t.Fatalf("%+v", q)
	}
	// ni secreto ni nombre de mas en los datos
	b, _ := p.a.enJSON()
	for _, x := range []string{ana["aportante"].(string), llavePriv, llaveInt, "190.1"} {
		if bytes.Contains(b, []byte(x)) {
			t.Fatal("se guardó lo que no se debe")
		}
	}
	// borrar: la cuenta queda, el nombre no
	s.pide("POST", "/api/borrar", ficha, `{}`)
	if q = p.a.aportes("total", 0); q.Recaudado != 140000 || q.Anonimos.Veces != 4 || len(q.Lista) != 2 {
		t.Fatalf("%+v", q)
	}
	if b, _ = p.a.enJSON(); bytes.Contains(b, []byte(deJugador(id)+`"`)) {
		t.Fatal("quedó el dueño")
	}
	r.mas(40 * 24 * hora)
	if q = p.a.aportes("mes", 0); q.Recaudado != 0 || q.Desde != "2027-02-01" {
		t.Fatalf("%+v", q)
	}
}

func TestAManoYCorte(t *testing.T) {
	a, r, d := nuevo(t)
	id := gente(t, a, "Kike")
	manda := func(o string, x ...string) (string, error) { return ejecuta(a, o, x) }
	for _, x := range [][]string{{"Tía Nena", "50000", "Bre-B 30 dic"}, {"kike", "30000"}, {"anonimo", "7000"}} {
		if _, err := manda("aporte", x...); err != nil {
			t.Fatal(x, err)
		}
	}
	for _, x := range [][]string{{"Ana", "50.000"}, {"Ana", "0"}, {"Ana"}, {"<b>", "5000"}} {
		if _, err := manda("aporte", x...); err == nil {
			t.Fatal("pasó", x)
		}
	}
	if q := a.aportes("total", id); q.Recaudado != 87000 || len(q.Lista) != 2 || q.Lista[0].Nombre != "Tía Nena" || !q.Lista[1].Yo {
		t.Fatalf("%+v", q)
	}
	var ref string
	for k, p := range a.Ap {
		if p.Monto == 50000 {
			ref = k
		}
	}
	if _, err := manda("quita-aporte", ref, "se", "repitió"); err != nil {
		t.Fatal(err)
	}
	if _, err := manda("quita-aporte", ref); err == nil {
		t.Fatal("quitó dos veces")
	}
	if s, _ := manda("aportes"); !strings.Contains(s, "quitado: se repitió") || !strings.Contains(s, "Bre-B 30 dic") || !strings.Contains(s, "2 aportes aprobados, 37000 pesos") {
		t.Fatal(s)
	}
	p, _ := a.creaAporte(20000, "Ana", "n:x")
	if _, err := manda("quita-aporte", p.Ref); err == nil {
		t.Fatal("quitó uno de Wompi")
	}
	// corte de luz: se abre lo que hay en disco en este instante
	n := t.TempDir()
	for _, x := range []string{"estado.json", "diario.log"} {
		b, _ := os.ReadFile(filepath.Join(d, x))
		os.WriteFile(filepath.Join(n, x), b, 0o600)
	}
	b, err := abre(n, a.tabla, r.ahora)
	if err != nil {
		t.Fatal(err)
	}
	if q := b.aportes("total", 0); q.Recaudado != 37000 || len(b.Ap) != 4 {
		t.Fatalf("%+v", q)
	}
	b.cierra()
	if b, err = abre(n, a.tabla, r.ahora); err != nil || b.aportes("total", 0).Recaudado != 37000 {
		t.Fatal("la foto no trae los aportes")
	}
	b.cierra()
	// quien aportó no pierde el nick por no jugar
	r.mas(90 * 24 * hora)
	a.limpiaViejos()
	if a.porNick("Kike") == 0 {
		t.Fatal("borró a un aportante")
	}
}

// Las llaves no salen ni en los registros ni en las respuestas, ni con Wompi caido.
func TestLlavesCalladas(t *testing.T) {
	var b bytes.Buffer
	var mu sync.Mutex
	log.SetOutput(escribe(func(x []byte) { mu.Lock(); b.Write(x); mu.Unlock() }))
	defer log.SetOutput(escribe(func([]byte) {}))
	s, p, _, f := levantaW(t)
	ref, _ := s.aporta("", map[string]any{"nombre": "Ana"})
	f.s.CloseClientConnections()
	f.s.Close()
	if err := p.repasa(context.Background()); err == nil || strings.Contains(err.Error(), "SECRETO") {
		t.Fatal(err)
	}
	for _, x := range []string{"/salud", "/api/aportes", "/api/aporte/" + ref} {
		_, m := s.pide("GET", x, "", nil)
		j, _ := json.Marshal(m)
		b.Write(j)
	}
	if strings.Contains(b.String(), "SECRETO") || strings.Contains(b.String(), "_test_") {
		t.Fatal("salió una llave")
	}
}

type escribe func([]byte)

func (e escribe) Write(b []byte) (int, error) { e(b); return len(b), nil }
