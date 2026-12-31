package main

import (
	_ "embed"
	"encoding/json"
	"fmt"
	"time"
)

//go:embed puntos.json
var puntosJSON []byte

// Cosa es algo del juego que da puntos. Ver puntos.json.
type Cosa struct {
	N    string   `json:"n"`
	Tipo string   `json:"tipo"`
	Pts  int      `json:"pts"`
	Rep  int      `json:"rep,omitempty"`
	Seg  int      `json:"seg"`
	Pide []string `json:"pide,omitempty"`
}

func (c *Cosa) diaria() bool { return c.Tipo == "mision" || c.Tipo == "recorrido" }

type Tabla struct {
	Reglas struct {
		Horas        int `json:"horas_repetir"`
		TopeDiario   int `json:"tope_diario"`
		RevanchasDia int `json:"revanchas_dia"`
		BancoInicial int `json:"banco_inicial"`
		BancoMax     int `json:"banco_max"`
	} `json:"reglas"`
	SinPuntos []string         `json:"sin_puntos"`
	Cosas     map[string]*Cosa `json:"cosas"`
}

func leeTabla(b []byte) (*Tabla, error) {
	t := &Tabla{}
	if err := json.Unmarshal(b, t); err != nil {
		return nil, err
	}
	for k, c := range t.Cosas {
		if c.Pts <= 0 || c.Seg <= 0 || c.Pts > t.Reglas.TopeDiario || c.Seg > t.Reglas.BancoMax {
			return nil, fmt.Errorf("puntos.json: %s mal puesto", k)
		}
		for _, p := range c.Pide {
			if t.Cosas[p] == nil {
				return nil, fmt.Errorf("puntos.json: %s pide %s, que no existe", k, p)
			}
		}
	}
	return t, nil
}

// Hora de Colombia: siempre UTC-5, no cambia en el año.
var bogota = time.FixedZone("COT", -5*3600)

func hoy(ms int64) string { return time.UnixMilli(ms).In(bogota).Format("2006-01-02") }

// semana: la fecha del lunes en que empezo.
func semana(ms int64) string {
	t := time.UnixMilli(ms).In(bogota)
	return t.AddDate(0, 0, -((int(t.Weekday()) + 6) % 7)).Format("2006-01-02")
}

func hastaManana(ms int64) int {
	t := time.UnixMilli(ms).In(bogota)
	m := time.Date(t.Year(), t.Month(), t.Day()+1, 0, 0, 0, 0, bogota)
	return int(m.Sub(t)/time.Second) + 1
}

// Fallo: por que no se dio el punto. Seg > 0 = se puede volver a mandar despues.
type Fallo struct {
	Motivo string // ritmo, dia, tope, falta, revanchas, nada, noexiste
	Seg    int
	Falta  string
}

// decide cuantos puntos valen, sin cambiar nada. banco es el tiempo de juego que le queda despues.
func (t *Tabla) decide(j *Jugador, que string, ms int64) (pts int, primera bool, banco float64, f *Fallo) {
	c := t.Cosas[que]
	if c == nil {
		return 0, false, 0, &Fallo{Motivo: "noexiste"}
	}
	for _, p := range c.Pide {
		if j.Q[p] == nil {
			return 0, false, 0, &Fallo{Motivo: "falta", Falta: p}
		}
	}
	h := j.Q[que]
	primera = h == nil
	pts = c.Pts
	if c.diaria() {
		if h != nil {
			if e := h.T + int64(t.Reglas.Horas)*3600_000 - ms; e > 0 {
				return 0, false, 0, &Fallo{Motivo: "dia", Seg: int(e/1000) + 1}
			}
		}
	} else if h != nil {
		pts = c.Rep
		if pts == 0 {
			return 0, false, 0, &Fallo{Motivo: "nada"}
		}
		if j.Dia == hoy(ms) && j.DiaRev >= t.Reglas.RevanchasDia {
			return 0, false, 0, &Fallo{Motivo: "revanchas"}
		}
	}
	dp := 0
	if j.Dia == hoy(ms) {
		dp = j.DiaPts
	}
	if dp+pts > t.Reglas.TopeDiario {
		return 0, false, 0, &Fallo{Motivo: "tope", Seg: hastaManana(ms)}
	}
	banco = j.Banco + float64(ms-j.BancoT)/1000
	if m := float64(t.Reglas.BancoMax); banco > m {
		banco = m
	}
	if banco < float64(c.Seg) {
		return 0, false, 0, &Fallo{Motivo: "ritmo", Seg: int(float64(c.Seg)-banco) + 1}
	}
	return pts, primera, banco - float64(c.Seg), nil
}
