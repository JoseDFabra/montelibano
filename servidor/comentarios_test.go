package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
)

func TestTextoDeComentario(t *testing.T) {
	bien := map[string]string{
		"  Qué   bacano\n el juego\t": "Qué bacano el juego", "Jose\u0301 es el mejor": "José es el mejor", "hola\u200b\u202e pueblo": "hola pueblo",
		"❤️❤️ de Montelíbano 🇨🇴": "❤❤ de Montelíbano 🇨🇴", "a\u0336b\u0336c": "abc",
	}
	// de aqui y sin nada de malo: no se puede tumbar ninguno
	for _, s := range []string{"¡Eche, nojoda, qué vacile!", "Ajá, cule juego pa bacano", "Cipote vaina buena, mi llave", "Qué chimba de pueblo", "Por no ir me perdí la misión", "Por no saber, Mari con Ana se cayó",
		"Un cono de helado en el parque", "La polla del mundial", "Las cucas de la tienda", "El burro y la perra de mi tía", "Violó el semáforo jaja", "Mi disputa con el computador", "El diputado Vergara calculó la reputación",
		"Penélope y Mondragón", "Suero, yuca y mamón", "Pelao, deja la mamadera de gallo", "El administrador del sistema", "El servidor va bien, soporte", "La moto de 15 hp corre", "Moto 150hp", "Llegué el 30 de diciembre de 2026", "Uno, dos y tres, nos fuimos",
		"Muy bueno.me gusta", "Quedó genial.Es mi barrio", "Una mariquita en la matera", "Verraco el Pitbull ese", "Saqué 5.000 en la carrera", "El computador se me pegó", "Aja y tu, que mas", "El N 15 es mi casa", "Le di a la 5a", "👍👍", "Metí 3 goles, 2 de cabeza", "Hola @ana. Muy bien", "Y a mi e gusta el rio", "Él no sé si ya lo ve", "Pa' que se la den a él"} {
		bien[s] = s
	}
	bien["Un cono de helado en el parque"] = "Un cono de helado en el parque"
	for s, q := range bien {
		if x, err := limpiaComentario(s); err != nil || x != q {
			t.Errorf("%q: %q %v", s, x, err)
		}
	}
	mal := map[error][]string{
		errComLargo:  {"", "a", " \n ", "\u200b\u200b", "...", strings.Repeat("ña ", 67) + "ab"},
		errComLetras: {"рuta", "ｈola", "llama al ３０１", "①②③④⑤⑥", "\xff\xfe", "𝐩𝐮𝐭𝐚"},
		errComFeo: {"hijueputa", "Qué HIJUEPUTA juego", "p u t a", "y p.u.t.a", "pu ta", "puuuta", "PUT@", "m1erda", "mier$a mierda", "eres un H1JUEPUT4", "gonorrea", "malparidos todos", "mal parido", "coño", "qué mondá", "jueguen, maricas",
			"idiotas", "imbéciles", "hp", "son unos hps", "h.p", "h p", "Eres una perra", "hijo de perra", "te voy a matar", "guevón", "pirobos", "veneco", "qué porno", "hijue puta", "p\u200buta", "la p-u-t-a", "carechimba", "hijuepu ta"},
		errComEnlace:  {"entra a https://x.y", "www.algo", "mira bit.ly/abc", "pagina.com", "pagina . com", "pagina(.)com", "juego punto com", "t.me/grupo", "ana@gmail.com", "ana arroba gmail", "misitio.co", "HTTP://A"},
		errComNumeros: {"3015551234", "301 555 1234", "3-0-1-5-5-5", "mi cel 301 y luego 555", "cc 1.067.890.123", "tres cero uno cinco cinco cinco", "3 cero 1 cinco 5 5", "a1b2c3d4e5f6", "2012 2013", "3015 2012 11"},
	}
	for q, L := range mal {
		for _, s := range L {
			if x, err := limpiaComentario(s); err != q {
				t.Errorf("%q: %q %v, se esperaba %v", s, x, err, q)
			}
		}
	}
	if _, err := limpiaComentario(strings.Repeat("ñ ", 99) + "ab"); err != nil {
		t.Error("200 justos", err)
	}
}

func FuzzComentario(f *testing.F) {
	f.Add("hola")
	f.Fuzz(func(t *testing.T, s string) {
		if x, err := limpiaComentario(s); err == nil {
			if y, err := limpiaComentario(x); err != nil || y != x {
				t.Fatalf("%q -> %q -> %q %v", s, x, y, err)
			}
		}
	})
}

func comenta(t testing.TB, a *Almacen, id int64, s string) int64 {
	t.Helper()
	c, err := a.comenta(id, s)
	if err != nil {
		t.Fatal(s, err)
	}
	return c.ID
}

func TestLimitesDeComentar(t *testing.T) {
	a, r, _ := nuevo(t)
	id := gente(t, a, "Ana")
	c := comenta(t, a, id, "Hola pueblo")
	r.mas(59_000)
	if _, err := a.comenta(id, "Otra cosa"); err != errEspera(1) {
		t.Fatal(err)
	}
	r.mas(1000)
	for _, s := range []string{"Hola pueblo", "¡HOLA, puebloooo!", "hola  pueblo."} {
		if _, err := a.comenta(id, s); err != errComIgual {
			t.Fatal(s, err)
		}
	}
	// borrar no devuelve cupo ni deja repetir lo ultimo
	if a.borraCom(c, id) != nil {
		t.Fatal()
	}
	if _, err := a.comenta(id, "Hola pueblo"); err != errComIgual {
		t.Fatal(err)
	}
	for i := 0; i < comentDia-1; i++ {
		comenta(t, a, id, "Cosa "+strings.Repeat("ab", i+1))
		r.mas(60_000)
	}
	if _, err := a.comenta(id, "La once"); err != errComTope {
		t.Fatal(err)
	}
	comenta(t, a, gente(t, a, "Beto"), "Hola pueblo") // otro si puede decir lo mismo
	r.mas(24 * hora)
	comenta(t, a, id, "La once")
}

func TestUnMeGustaPorPersona(t *testing.T) {
	a, _, _ := nuevo(t)
	id := gente(t, a, "Ana")
	yo, an, los := quienEs{id: id}, quienEs{anon: "n:x"}, quienEs{id, "n:x"}
	va := func(q quienEs, si bool, n int) {
		t.Helper()
		if x, err := a.gusta(q, si); err != nil || x != n {
			t.Fatal(x, err, "se esperaba", n)
		}
	}
	va(an, true, 1)
	va(an, true, 1)
	va(quienEs{anon: "n:y"}, true, 2)
	va(los, true, 2) // ya habia dado sin nick: pasa a ser suyo, no suma otro
	va(yo, true, 2)
	if !a.comentarios(yo, 0, 0).Di || a.comentarios(an, 0, 0).Di || !a.comentarios(los, 0, 0).Di {
		t.Fatal("di")
	}
	va(yo, false, 1)
	va(yo, false, 1)
	va(an, true, 2)
	va(los, false, 1)
}

func TestReportes(t *testing.T) {
	a, _, _ := nuevo(t)
	ana, beto := gente(t, a, "Ana"), gente(t, a, "Beto")
	c := comenta(t, a, ana, "Hola pueblo")
	si := func() bool { return true }
	rep := func(q quienEs) {
		t.Helper()
		if err := a.reportaCom(c, q, si); err != nil {
			t.Fatal(err)
		}
	}
	ve := func(q quienEs, n int) {
		t.Helper()
		if v := a.comentarios(q, 0, porPagina); len(v.Lista) != n {
			t.Fatal(v)
		}
	}
	if a.reportaCom(c, quienEs{id: ana}, si) != errComPropio || a.reportaCom(99, quienEs{id: beto}, si) != errNoEsta {
		t.Fatal("propio o ajeno")
	}
	for i := 0; i < 4; i++ {
		rep(quienEs{beto, "n:b"})
		rep(quienEs{anon: "n:1"})
	}
	a.reportaCom(c, quienEs{anon: "n:misma-ip"}, func() bool { return false })
	ve(quienEs{}, 1)
	rep(quienEs{anon: "n:2"})
	ve(quienEs{}, 0)
	ve(quienEs{id: beto}, 0)
	ve(quienEs{id: ana}, 1) // quien lo escribio lo ve marcado
	if v := a.comentarios(quienEs{id: ana}, 0, porPagina); !v.Lista[0].Revision || v.Hay != 0 {
		t.Fatal(v)
	}
	con := func(o string, args ...string) string {
		t.Helper()
		s, err := ejecuta(a, o, args)
		if err != nil {
			t.Fatal(o, err)
		}
		return s
	}
	if s := con("comentarios"); !strings.Contains(s, "OCULTO (reportes)") || !strings.Contains(s, "3 reportes") || !strings.Contains(s, "Ana") {
		t.Fatal(s)
	}
	con("muestra-comentario", "1")
	rep(quienEs{anon: "n:3"}) // ya revisado: no se vuelve a ocultar solo
	ve(quienEs{}, 1)
	con("oculta-comentario", "1")
	ve(quienEs{}, 0)
	con("muestra-comentario", "1")
	con("oculta", "Ana")
	ve(quienEs{}, 0)
	if _, err := a.comenta(ana, "Otra"); err != errComOculto {
		t.Fatal(err)
	}
	con("muestra", "Ana")
	ve(quienEs{}, 1)
	con("borra-comentario", "1")
	ve(quienEs{id: ana}, 0)
	for _, x := range [][]string{{"borra-comentario", "1"}, {"oculta-comentario", "x"}} {
		if _, err := ejecuta(a, x[0], x[1:]); err == nil {
			t.Fatal(x)
		}
	}
}

func TestBorrarNickBorraLoDemas(t *testing.T) {
	a, r, d := nuevo(t)
	ana, beto := gente(t, a, "Ana"), gente(t, a, "Beto")
	comenta(t, a, ana, "Lo de Ana")
	c := comenta(t, a, beto, "Lo de Beto")
	a.gusta(quienEs{id: ana}, true)
	a.gusta(quienEs{anon: "n:ana"}, true) // de antes de tener nick
	a.gusta(quienEs{id: beto}, true)
	a.reportaCom(c, quienEs{id: ana}, func() bool { return true })
	if err := a.borra(ana, "n:ana"); err != nil {
		t.Fatal(err)
	}
	v := a.comentarios(quienEs{}, 0, porPagina)
	if v.Gusta != 1 || v.Hay != 1 || v.Lista[0].N != "Beto" || len(a.Com[0].Rep) != 0 {
		t.Fatal(v)
	}
	if a.borraCom(c, 77) != errNoEsta || a.borraCom(c, beto) != nil {
		t.Fatal("solo el propio")
	}
	for _, n := range []string{"estado.json", "diario.log"} {
		if b, _ := os.ReadFile(filepath.Join(d, n)); bytes.Contains(b, []byte("Lo de")) {
			t.Fatal("quedó rastro en", n)
		}
	}
	// quien comento conserva el nick aunque no tenga puntos
	comenta(t, a, gente(t, a, "Caro"), "Aquí sigo")
	r.mas(61 * 24 * hora)
	a.limpiaViejos()
	if a.porNick("Caro") == 0 || a.porNick("Beto") != 0 || len(a.Gustan) != 0 {
		t.Fatal("limpieza")
	}
}

func TestComentariosEnDisco(t *testing.T) {
	a, r, d := nuevo(t)
	ana := gente(t, a, "Ana")
	da(t, a, ana, "m_cartones")
	// lo que hay hoy en produccion no trae nada de esto
	b, _ := a.enJSON()
	for _, k := range []string{"gustan", "comentarios", "sig_com", "com_"} {
		if bytes.Contains(b, []byte(k)) {
			t.Fatal("sin comentarios el archivo no debe cambiar:", k)
		}
	}
	abreCon := func(est, di []byte) *Almacen {
		n := t.TempDir()
		os.WriteFile(filepath.Join(n, "estado.json"), est, 0o600)
		os.WriteFile(filepath.Join(n, "diario.log"), di, 0o600)
		x, err := abre(n, a.tabla, r.ahora)
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { x.cierra() })
		return x
	}
	viejo := []byte(`{"version":1,"n":2,"sig":2,"jugadores":[{"id":1,"nick":"Ana","fichas":["f"],"codigo":"c","creado":1,"total":100,"ult":1,"banco":0,"banco_t":1,"q":{}}]}`)
	x := abreCon(viejo, nil)
	if x.ficha(1).Total != 100 || x.comentarios(quienEs{}, 0, porPagina).Lista == nil {
		t.Fatal("no abrió bien el estado de antes")
	}
	comenta(t, x, 1, "Desde el archivo viejo")

	c1 := comenta(t, a, ana, "Uno")
	r.mas(60_000)
	comenta(t, a, ana, "Dos")
	a.gusta(quienEs{id: ana}, true)
	a.gusta(quienEs{anon: "n:1"}, true)
	for _, k := range []string{"n:1", "n:2", "n:3"} {
		a.reportaCom(c1, quienEs{anon: k}, func() bool { return true })
	}
	igual := func(x *Almacen, donde string) {
		t.Helper()
		p, _ := json.Marshal(a.comentarios(quienEs{id: ana}, 0, porPagina))
		q, _ := json.Marshal(x.comentarios(quienEs{id: ana}, 0, porPagina))
		if !bytes.Equal(p, q) || x.J[ana].ComN != 2 || x.sigCom != a.sigCom {
			t.Fatalf("%s\n%s\n%s", donde, p, q)
		}
	}
	est, _ := os.ReadFile(filepath.Join(d, "estado.json"))
	dia, _ := os.ReadFile(filepath.Join(d, "diario.log"))
	x = abreCon(est, dia)
	igual(x, "por el diario")
	b, _ = x.enJSON()
	igual(abreCon(b, nil), "por la foto")
	igual(abreCon(b, dia), "foto nueva con diario viejo")
}

func TestTopeDeComentarios(t *testing.T) {
	a, r, _ := nuevo(t)
	id := gente(t, a, "Ana")
	for i := 1; i <= maxComentarios+3; i++ {
		a.aplica(&Cambio{N: a.n + 1, T: r.t, Op: "comenta", J: id, Com: int64(i), Txt: fmt.Sprint("c", i)})
	}
	if len(a.Com) != maxComentarios || a.Com[0].ID != 4 {
		t.Fatal(len(a.Com), a.Com[0].ID)
	}
	// paginas: se recorren todos sin repetir
	n, antes := 0, int64(0)
	for {
		v := a.comentarios(quienEs{}, antes, porPagina)
		n += len(v.Lista)
		if antes = v.Antes; antes == 0 {
			break
		}
	}
	if n != maxComentarios {
		t.Fatal(n)
	}
}

func TestComentariosALaVez(t *testing.T) {
	a, _, _ := nuevo(t)
	id := gente(t, a, "Ana")
	c := comenta(t, a, gente(t, a, "Beto"), "Hola")
	var w sync.WaitGroup
	var mu sync.Mutex
	paso := 0
	for i := 0; i < 40; i++ {
		w.Add(1)
		go func() {
			defer w.Done()
			if _, err := a.comenta(id, fmt.Sprintf("a la vez %d", i)); err == nil {
				mu.Lock()
				paso++
				mu.Unlock()
			}
			a.gusta(quienEs{id: id}, true)
			a.gusta(quienEs{anon: "n:1"}, true)
			a.reportaCom(c, quienEs{id: id}, func() bool { return true })
			a.comentarios(quienEs{id: id}, 0, porPagina)
			a.listaCom()
			a.respaldoSiCambio()
		}()
	}
	w.Wait()
	if paso != 1 || len(a.Gustan) != 2 || len(a.Com[0].Rep) != 1 {
		t.Fatal(paso, len(a.Gustan), a.Com[0].Rep)
	}
}

func TestComentariosAPI(t *testing.T) {
	s, a, r := levanta(t)
	_, m := s.pide("POST", "/api/entrar", "", map[string]any{"nick": "Ana"})
	f := m["ficha"].(string)
	es := func(cod int, met, ruta, ficha string, c any, error string) map[string]any {
		t.Helper()
		x, m := s.pide(met, ruta, ficha, c)
		if e, _ := m["error"].(string); x != cod || e != error {
			t.Fatal(ruta, x, m)
		}
		if error != "" && m["txt"] == "" {
			t.Fatal("sin texto", m)
		}
		return m
	}
	nada := map[string]any{}
	navega := func(k string) { s.cab = map[string]string{"X-Quien": k} }
	es(400, "POST", "/api/gusta", "", map[string]any{"si": true}, "json")
	navega("corto")
	es(400, "POST", "/api/gusta", "", map[string]any{"si": true}, "json")
	navega(strings.Repeat("a", 32))
	es(401, "POST", "/api/gusta", strings.Repeat("x", 43), map[string]any{"si": true}, "ficha")
	if m := es(200, "POST", "/api/gusta", "", map[string]any{"si": true}, ""); m["gusta"] != 1. || m["di"] != true {
		t.Fatal(m)
	}
	if b, _ := a.enJSON(); bytes.Contains(b, []byte(strings.Repeat("a", 32))) || bytes.Contains(b, []byte("190.1.2.3")) {
		t.Fatal("se guardó el id del navegador o la IP")
	}
	if m := es(200, "GET", "/api/comentarios?resumen=1", "", nil, ""); m["di"] != true || len(m["lista"].([]any)) != 0 {
		t.Fatal(m)
	}
	es(401, "POST", "/api/comentario", "", map[string]any{"txt": "hola"}, "ficha")
	es(400, "POST", "/api/comentario", f, map[string]any{"txt": "hijueputa"}, "texto")
	es(400, "POST", "/api/comentario", f, map[string]any{"txt": "llama al 301 555 1234"}, "texto")
	es(200, "POST", "/api/comentario", f, map[string]any{"txt": "<b>Hola</b> pueblo"}, "")
	es(409, "POST", "/api/comentario", f, map[string]any{"txt": "<b>Hola</b> pueblo"}, "repetido")
	if m := es(429, "POST", "/api/comentario", f, map[string]any{"txt": "otro"}, "pronto"); m["seg"] != 60. {
		t.Fatal(m)
	}
	es(400, "POST", "/api/comentario/1/reportar", f, nada, "texto")
	es(404, "POST", "/api/comentario/9/reportar", "", nada, "noexiste")
	es(404, "POST", "/api/comentario/x/reportar", "", nada, "noexiste")
	es(400, "GET", "/api/comentarios?antes=x", "", nil, "json")
	// cambiar de navegador en la misma conexion no suma reportes
	for i := 0; i < 5; i++ {
		navega(fmt.Sprintf("navegador-%022d", i))
		es(200, "POST", "/api/comentario/1/reportar", "", nada, "")
	}
	if n := len(a.Com[0].Rep); n != 1 {
		t.Fatal(n)
	}
	for i := 5; i < 7; i++ {
		s.ip = fmt.Sprintf("190.1.2.%d", 10+i)
		navega(fmt.Sprintf("navegador-%022d", i))
		es(200, "POST", "/api/comentario/1/reportar", "", nada, "")
	}
	if m := es(200, "GET", "/api/comentarios", "", nil, ""); len(m["lista"].([]any)) != 0 {
		t.Fatal(m)
	}
	r.mas(hora)
	_, m = s.pide("POST", "/api/entrar", "", map[string]any{"nick": "Beto"})
	es(404, "POST", "/api/comentario/1/borrar", m["ficha"].(string), nada, "noexiste")
	es(200, "POST", "/api/comentario/1/borrar", f, nada, "")
	navega(strings.Repeat("a", 32))
	es(200, "POST", "/api/borrar", f, nada, "")
	if len(a.Gustan) != 0 {
		t.Fatal("quedó el me gusta")
	}
	s.cab = map[string]string{"Sec-Fetch-Site": "cross-site"}
	es(403, "POST", "/api/gusta", "", map[string]any{"si": true}, "origen")
	// por conexion
	s.cab, s.ip = map[string]string{"X-Quien": strings.Repeat("b", 32)}, "190.9.9.9"
	for i := 0; i < 30; i++ {
		es(200, "POST", "/api/gusta", "", map[string]any{"si": i%2 == 0}, "")
	}
	es(429, "POST", "/api/gusta", "", map[string]any{"si": true}, "muchos")
}
