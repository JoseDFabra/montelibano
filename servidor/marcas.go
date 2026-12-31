package main

// Marcas de los tableros de entrenamiento: lo mas que alguien hizo de un ejercicio en una sola serie, esta semana y desde siempre.

import (
	"net/http"
	"sort"
	"strconv"
)

// lo mas que se acepta en una serie; por encima de esto no es alguien jugando
var ejercicios = map[string]int{
	"dominadas": 120, "muscleup": 80, "fondos": 150, "abdominales": 250, "flexiones": 200, "pasamanos": 250, "anillas": 80,
	"australiana": 150, "cajon": 120, "banca": 120, "sentadilla": 120, "pesomuerto": 100,
}

type Marca struct {
	N   int    `json:"n"`
	T   int64  `json:"t"`
	Sem string `json:"sem,omitempty"`
	SN  int    `json:"sn,omitempty"`
	ST  int64  `json:"st,omitempty"`
}

type FilaMarca struct {
	P  int    `json:"p"`
	N  string `json:"n"`
	V  int    `json:"v"`
	Yo bool   `json:"yo,omitempty"`
	id int64
	t  int64
}

type TablaMarca struct {
	K      string      `json:"k"`
	Que    string      `json:"que"`
	Hay    int         `json:"hay"`
	Lista  []FilaMarca `json:"lista"`
	Yo     *FilaMarca  `json:"yo,omitempty"`
	Arriba *FilaMarca  `json:"arriba,omitempty"` // el siguiente por pasar
}

func (j *Jugador) aplicaMarca(c *Cambio) {
	if j.Mar == nil {
		j.Mar = map[string]*Marca{}
	}
	m := j.Mar[c.Que]
	if m == nil {
		m = &Marca{}
		j.Mar[c.Que] = m
	}
	if s := semana(c.T); m.Sem != s {
		m.Sem, m.SN, m.ST = s, 0, 0
	}
	if c.Pts > m.N {
		m.N, m.T = c.Pts, c.T
	}
	if c.Pts > m.SN {
		m.SN, m.ST = c.Pts, c.T
	}
}

// marca guarda una serie si mejora la de la semana o la de siempre. Dice si fue record personal.
func (a *Almacen) marca(id int64, k string, n int) (bool, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	j := a.J[id]
	if j == nil {
		return false, errNoEsta
	}
	t, antes, sem := a.hora(), 0, 0
	if m := j.Mar[k]; m != nil {
		antes = m.N
		if m.Sem == semana(t) {
			sem = m.SN
		}
	}
	if n <= antes && n <= sem {
		return false, nil
	}
	return n > antes, a.anota(&Cambio{Op: "marca", T: t, J: id, Que: k, Pts: n})
}

// ordenaMarcas: de mas a menos; si empatan, va primero quien lo hizo antes. Los nicks ocultos no salen. Se llama con el cerrojo puesto.
func (a *Almacen) ordenaMarcas(k, que string) []FilaMarca {
	L, s := []FilaMarca{}, semana(a.hora())
	for id, j := range a.J {
		m := j.Mar[k]
		if m == nil || j.Oculto {
			continue
		}
		v, t := m.N, m.T
		if que == "semana" {
			if m.Sem != s {
				continue
			}
			v, t = m.SN, m.ST
		}
		if v > 0 {
			L = append(L, FilaMarca{N: j.Nick, V: v, id: id, t: t})
		}
	}
	sort.Slice(L, func(i, k int) bool {
		if L[i].V != L[k].V {
			return L[i].V > L[k].V
		}
		if L[i].t != L[k].t {
			return L[i].t < L[k].t
		}
		return L[i].id < L[k].id
	})
	for i := range L {
		L[i].P = i + 1
	}
	return L
}

func (a *Almacen) marcas(k, que string, id int64) *TablaMarca {
	a.mu.Lock()
	defer a.mu.Unlock()
	L := a.ordenaMarcas(k, que)
	r := &TablaMarca{K: k, Que: que, Hay: len(L)}
	for i := range L {
		if id == 0 || L[i].id != id {
			continue
		}
		L[i].Yo = true
		yo := L[i]
		r.Yo = &yo
		for q := i - 1; q >= 0; q-- {
			if L[q].V > yo.V {
				ar := L[q]
				r.Arriba = &ar
				break
			}
		}
		break
	}
	r.Lista = L[:min(20, len(L))]
	return r
}

// lideres: el primero de cada ejercicio, para pintar los tableros de la calle.
func (a *Almacen) lideres() map[string]map[string]FilaMarca {
	a.mu.Lock()
	defer a.mu.Unlock()
	r := map[string]map[string]FilaMarca{}
	for k := range ejercicios {
		for _, que := range []string{"semana", "total"} {
			if L := a.ordenaMarcas(k, que); len(L) > 0 {
				if r[k] == nil {
					r[k] = map[string]FilaMarca{}
				}
				r[k][que] = L[0]
			}
		}
	}
	return r
}

func (p *API) rutasMarcas(m *http.ServeMux) {
	m.HandleFunc("GET /api/marcas", p.cuida(func(w http.ResponseWriter, r *http.Request) {
		k, que := r.URL.Query().Get("k"), r.URL.Query().Get("que")
		if k == "" {
			contesta(w, 200, map[string]any{"lideres": p.a.lideres()})
			return
		}
		if que == "" {
			que = "semana"
		}
		if ejercicios[k] == 0 || que != "semana" && que != "total" {
			falla(w, 400, "noexiste", "Ese ranking no existe")
			return
		}
		contesta(w, 200, p.a.marcas(k, que, p.quien(r)))
	}))
	m.HandleFunc("POST /api/marca", p.cuida(p.conJugador(func(w http.ResponseWriter, r *http.Request, id int64) {
		var q struct {
			K string
			N int
		}
		if !lee(w, r, &q) {
			return
		}
		if t := ejercicios[q.K]; t == 0 || q.N < 1 || q.N > t {
			falla(w, 400, "noexiste", "Esa marca no vale")
			return
		}
		if ok, s := p.marca.pasa(strconv.FormatInt(id, 10)); !ok {
			espere(w, s)
			return
		}
		rec, err := p.a.marca(id, q.K, q.N)
		if err != nil {
			p.mal(w, err)
			return
		}
		v := map[string]any{"record": rec}
		for _, que := range []string{"semana", "total"} {
			if y := p.a.marcas(q.K, que, id).Yo; y != nil {
				v[que] = y.P
			}
		}
		contesta(w, 200, v)
	})))
}
