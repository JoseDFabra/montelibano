package main

import "testing"

func TestMarcas(t *testing.T) {
	a, _, _ := nuevo(t)
	ana, beto := gente(t, a, "Ana"), gente(t, a, "Beto")
	pon := func(id int64, n int, rec bool) {
		t.Helper()
		if r, err := a.marca(id, "dominadas", n); err != nil || r != rec {
			t.Fatal(n, r, err)
		}
	}
	pon(ana, 12, true)
	pon(beto, 12, true)
	pon(beto, 9, false)
	for _, que := range []string{"semana", "total"} {
		x := a.marcas("dominadas", que, beto)
		if x.Hay != 2 || x.Yo == nil || x.Yo.V != 12 {
			t.Fatalf("%+v", x)
		}
	}
	pon(ana, 20, true)
	x := a.marcas("dominadas", "semana", beto)
	if x.Lista[0].N != "Ana" || x.Yo.P != 2 || x.Arriba == nil || x.Arriba.V != 20 {
		t.Fatalf("%+v", x)
	}
	// otra semana: la global sigue y la semanal arranca de cero
	a.J[ana].Mar["dominadas"].Sem = "2020-01-06"
	if x = a.marcas("dominadas", "semana", ana); x.Hay != 1 || x.Yo != nil {
		t.Fatalf("%+v", x)
	}
	pon(ana, 5, false)
	if m := a.J[ana].Mar["dominadas"]; m.N != 20 || m.SN != 5 {
		t.Fatalf("%+v", m)
	}
	if l := a.lideres()["dominadas"]; l["semana"].N != "Beto" || l["total"].N != "Ana" {
		t.Fatalf("%+v", l)
	}
}
