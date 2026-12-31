package main

import (
	"bytes"
	"context"
	"encoding/json"
	"log"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"
)

// Mercado Pago de mentira: contesta lo que la prueba le ponga. Nada de esto sale de la maquina.
type falso struct {
	mu     sync.Mutex
	tx     []orden
	pedido map[string]any // la ultima orden que se pidio crear
	orden  string         // id para la proxima orden; vacio = ORD-<ref>
	caido  bool
	n      int
	s      *httptest.Server
}

const llavePriv = "TEST-SECRETOPRIVADO"

func nuevoFalso(t testing.TB) *falso {
	f := &falso{}
	f.s = httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		f.mu.Lock()
		defer f.mu.Unlock()
		if f.caido {
			w.WriteHeader(502)
			return
		}
		if r.Header.Get("Authorization") != "Bearer "+llavePriv {
			w.WriteHeader(401)
			return
		}
		if r.Method == "POST" && r.URL.Path == "/v1/orders" {
			f.pedido = nil
			json.NewDecoder(r.Body).Decode(&f.pedido)
			ref, _ := f.pedido["external_reference"].(string)
			if r.Header.Get("X-Idempotency-Key") != ref {
				w.WriteHeader(400)
				return
			}
			id := f.orden
			if id == "" {
				id = "ORD-" + ref
			}
			w.WriteHeader(201)
			json.NewEncoder(w).Encode(orden{ID: id, Ref: ref, Estado: "created", Detalle: "created", URL: "https://www.mercadopago.com.co/checkout/v1/redirect?order_id=" + id})
			return
		}
		f.n++
		id := strings.TrimPrefix(r.URL.Path, "/v1/orders/")
		for _, x := range f.tx {
			if x.ID == id {
				json.NewEncoder(w).Encode(x)
				return
			}
		}
		w.WriteHeader(404)
	}))
	t.Cleanup(f.s.Close)
	return f
}

func (f *falso) pon(L ...orden) { f.mu.Lock(); f.tx = L; f.mu.Unlock() }
func (f *falso) cae(v bool)     { f.mu.Lock(); f.caido = v; f.mu.Unlock() }

func (f *falso) env(k string) string {
	return map[string]string{"MP_ACCESS_TOKEN": llavePriv, "MTL_SITIO": "https://montelibano.fabrastudios.com", "MTL_MP_FALSO": f.s.URL}[k]
}

func levantaW(t *testing.T) (*sitio, *API, *reloj, *falso) {
	a, r, _ := nuevo(t)
	f := nuevoFalso(t)
	w, no := leeMP(f.env)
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
	q := map[string]any{"monto": 20000, "mostrar": "nick", "mayor": true, "correo": "ana@example.com"}
	for k, v := range c {
		q[k] = v
	}
	cod, m := s.pide("POST", "/api/aporte", ficha, q)
	if cod != 200 {
		s.t.Fatal(cod, m)
	}
	return m["referencia"].(string), m
}

func (s *sitio) estado(ref, q string) {
	s.t.Helper()
	if _, m := s.pide("GET", "/api/aporte/"+ref, "", nil); m["estado"] != q {
		s.t.Fatalf("estado %v, se esperaba %s", m, q)
	}
}

func total(p *API) int64 { return p.a.aportes("total", 0).Recaudado }

func ok(ref string) orden {
	return orden{ID: "ORD-" + ref, Ref: ref, Estado: "processed", Detalle: "accredited", Total: "20000.00", Pagado: "20000.00", Moneda: "COP"}
}

func TestOrdenDePago(t *testing.T) {
	s, p, _, f := levantaW(t)
	ref, m := s.aporta("", map[string]any{"nombre": "Ana"})
	if !esRef.MatchString(ref) || len(m["aportante"].(string)) != 43 || m["url"] != "https://www.mercadopago.com.co/checkout/v1/redirect?order_id=ORD-"+ref || m["vence"] != "2027-01-06T15:00:00.000Z" {
		t.Fatal(m)
	}
	q := f.pedido
	it := q["items"].([]any)[0].(map[string]any)
	on := q["config"].(map[string]any)["online"].(map[string]any)
	if q["type"] != "online" || q["processing_mode"] != "manual" || q["total_amount"] != "20000" || q["external_reference"] != ref || q["expiration_time"] != "PT2H" || q["payer"].(map[string]any)["email"] != "ana@example.com" || it["unit_price"] != "20000" || on["success_url"] != "https://montelibano.fabrastudios.com/gracias?ref="+ref {
		t.Fatal(q)
	}
	if b, _ := p.a.enJSON(); bytes.Contains(b, []byte("example.com")) {
		t.Fatal("se guardó el correo")
	}
	// con llave de prueba en el sitio de verdad no se abren pagos; y si no contesta, el aporte no queda vivo
	f.mu.Lock()
	f.orden = "ORDTST01ABC"
	f.mu.Unlock()
	pide := map[string]any{"monto": 20000, "mostrar": "anonimo", "mayor": true, "correo": "ana@example.com"}
	if c, m := s.pide("POST", "/api/aporte", "", pide); c != 502 || m["error"] != "pago" {
		t.Fatal(c, m)
	}
	f.cae(true)
	if c, _ := s.pide("POST", "/api/aporte", "", pide); c != 502 {
		t.Fatal(c)
	}
	vivos := 0
	for _, x := range p.a.Ap {
		if x.espera() {
			vivos++
		}
	}
	if vivos != 1 {
		t.Fatal(vivos)
	}
}

func TestCentavosYEstados(t *testing.T) {
	for s, n := range map[string]int64{"20000": 2000000, "20000.0": 2000000, "20000.00": 2000000, "20000.5": 2000050, "20000.001": -1, "": -1, "-5": -1, "1e5": -1, "20000.-1": -1} {
		if centavos(s) != n {
			t.Error(s, centavos(s))
		}
	}
	for _, x := range [][3]string{{"created", "created", "PENDING"}, {"processing", "in_process", "PENDING"}, {"action_required", "waiting_transfer", "PENDING"}, {"processed", "accredited", "APPROVED"},
		{"processed", "partially_refunded", ""}, {"failed", "failed", "DECLINED"}, {"canceled", "expired", "DECLINED"}, {"expired", "expired", "DECLINED"}, {"refunded", "refunded", "VOIDED"},
		{"charged_back", "in_process", "VOIDED"}, {"charged_back", "reimbursed", "VOIDED"}, {"charged_back", "settled", ""}, {"otra", "cosa", ""}} {
		o := ok("x")
		o.Estado, o.Detalle = x[0], x[1]
		if e := o.tx().Estado; e != x[2] {
			t.Error(x, e)
		}
	}
}

func TestAprobadoYDuplicado(t *testing.T) {
	s, p, _, f := levantaW(t)
	ref, _ := s.aporta("", map[string]any{"nombre": "Ana"})
	s.estado(ref, "pendiente") // volver de pagar no basta
	if total(p) != 0 {
		t.Fatal("contó sin pago")
	}
	x := ok(ref)
	f.pon(x)
	for i := 0; i < 4; i++ {
		s.estado(ref, "aprobado")
	}
	var w sync.WaitGroup
	for i := 0; i < 20; i++ {
		w.Add(1)
		go func() { defer w.Done(); p.a.resuelve(ref, []Tx{x.tx(), x.tx()}) }()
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
	x.Estado, x.Detalle = "failed", "failed"
	f.pon(x)
	s.estado(ref, "rechazado")
	// lo que pagó otra persona no sirve, ni como otra orden ni con la referencia cambiada
	p.a.resuelve(ref, []Tx{ok(otra).tx()})
	a := ok(otra)
	a.ID = "ORD-" + ref
	f.pon(a)
	s.estado(ref, "rechazado")
	b := ok(ref)
	b.ID = "ORD-ajena"
	p.a.resuelve(ref, []Tx{b.tx()})
	s.estado(ref, "rechazado")
	if total(p) != 0 {
		t.Fatal("contó lo ajeno")
	}
	f.pon(ok(ref))
	s.estado(ref, "aprobado")
	// monto o moneda cambiados
	for _, c := range []func(*orden){func(q *orden) { q.Total = "100" }, func(q *orden) { q.Total = "2000000" }, func(q *orden) { q.Pagado = "19999.00" }, func(q *orden) { q.Moneda = "USD" }} {
		r, _ := s.aporta("", map[string]any{"nombre": "Caro"})
		q := ok(r)
		c(&q)
		f.pon(q)
		s.estado(r, "revision")
	}
	// con cuotas se paga más de lo pedido: cuenta lo que se aportó
	r, _ := s.aporta("", map[string]any{"nombre": "Dani"})
	q := ok(r)
	q.Pagado = "22500.00"
	f.pon(q)
	s.estado(r, "aprobado")
	if total(p) != 40000 {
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
	x.Estado, x.Detalle = "action_required", "waiting_transfer"
	f.pon(x)
	for i := 0; i < 20; i++ {
		if err := p.repasa(c); err != nil {
			t.Fatal(err)
		}
		r.mas(hora)
	}
	s.estado(ref, "pendiente")
	r.mas(6 * hora)
	x.Estado, x.Detalle = "processed", "accredited"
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
	x.Estado, x.Detalle = "refunded", "refunded"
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

func TestMercadoPagoCaido(t *testing.T) {
	s, p, r, f := levantaW(t)
	ref, _ := s.aporta("", map[string]any{"nombre": "Ana"})
	f.pon(ok(ref))
	f.cae(true)
	if p.repasa(context.Background()) == nil {
		t.Fatal("no se dio cuenta")
	}
	s.estado(ref, "pendiente")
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
	con := func(k, f string) func(string) string {
		return func(x string) string {
			return map[string]string{"MP_ACCESS_TOKEN": k, "MTL_SITIO": "https://x.co", "MTL_MP_FALSO": f}[x]
		}
	}
	if w, no := leeMP(con("APP_USR-SECRETO", "")); w == nil || w.api != "https://api.mercadopago.com" || w.prueba {
		t.Fatal(no)
	}
	for _, e := range []func(string) string{con("", ""), con("SECRETO", ""), con("APP_USR-SECRETO otro", ""),
		con("APP_USR-SECRETO", "http://127.0.0.1:9"), con("TEST-SECRETO", "http://10.0.0.1"), // con llave real no se acepta el de mentira
		func(k string) string { return map[string]string{"MP_ACCESS_TOKEN": "APP_USR-SECRETO"}[k] },
	} {
		if w, no := leeMP(e); w != nil || no == "" || strings.Contains(no, "SECRETO") {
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
		{`{"monto":4999,"mostrar":"anonimo","mayor":true,"correo":"a@b.co"}`, "monto"}, {`{"monto":2000001,"mostrar":"anonimo","mayor":true,"correo":"a@b.co"}`, "monto"},
		{`{"monto":-20000,"mostrar":"anonimo","mayor":true,"correo":"a@b.co"}`, "monto"}, {`{"monto":20000.5,"mostrar":"anonimo","mayor":true,"correo":"a@b.co"}`, "json"},
		{`{"monto":"20000","mostrar":"anonimo","mayor":true,"correo":"a@b.co"}`, "json"}, {`{"monto":20000,"mostrar":"anonimo"}`, "mayor"},
		{`{"monto":20000,"mostrar":"nick","mayor":true,"correo":"a@b.co"}`, "nick"}, {`{"monto":20000,"mostrar":"nick","nombre":"<b>hola","mayor":true,"correo":"a@b.co"}`, "nick"},
		{`{"monto":20000,"mostrar":"nick","nombre":"puta","mayor":true,"correo":"a@b.co"}`, "nick"}, {`{"monto":20000,"mostrar":"nick","nombre":"duena","mayor":true,"correo":"a@b.co"}`, "ocupado"},
		{`{"monto":20000,"mostrar":"nick","nombre":"Anónimo","mayor":true,"correo":"a@b.co"}`, "nick"}, {`{"monto":20000,"mostrar":"otro","mayor":true,"correo":"a@b.co"}`, "json"},
		{`{"monto":20000,"mostrar":"anonimo","mayor":true}`, "correo"}, {`{"monto":20000,"mostrar":"anonimo","mayor":true,"correo":"a@b"}`, "correo"}, {`{"monto":20000,"mostrar":"anonimo","mayor":true,"correo":"a b@c.co"}`, "correo"},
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
	var L []orden
	paga := func(ficha string, c map[string]any) map[string]any {
		ref, m := s.aporta(ficha, c)
		L = append(L, ok(ref))
		f.pon(L...)
		s.estado(ref, "aprobado")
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
	for _, x := range []string{ana["aportante"].(string), llavePriv, "@example", "190.1"} {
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
		t.Fatal("quitó uno de Mercado Pago")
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

// Las llaves no salen ni en los registros ni en las respuestas, ni con Mercado Pago caido.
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
	if strings.Contains(b.String(), "SECRETO") || strings.Contains(b.String(), "TEST-") {
		t.Fatal("salió una llave")
	}
}

type escribe func([]byte)

func (e escribe) Write(b []byte) (int, error) { e(b); return len(b), nil }
