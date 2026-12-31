package main

// Lo unico que habla con Mercado Pago (Checkout Pro, API de Orders). No hay aviso (webhook): un pago cuenta solo cuando este
// servidor pregunta por la orden que el mismo creo y Mercado Pago contesta que quedo acreditada.

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"log"
	"net"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"
)

type MercadoPago struct {
	llave, api, sitio string
	prueba            bool // acepta ordenes de prueba (ORDTST...), que no mueven plata
	falso             bool
	c                 *http.Client
}

// leeMP arma la conexion. Devuelve nil y el motivo si algo falta o no cuadra; el motivo nunca trae la llave.
func leeMP(env func(string) string) (*MercadoPago, string) {
	q := func(k string) string { return strings.TrimSpace(env(k)) }
	m := &MercadoPago{llave: q("MP_ACCESS_TOKEN"), sitio: strings.TrimRight(q("MTL_SITIO"), "/"), api: "https://api.mercadopago.com", prueba: q("MP_PRUEBA") == "1"}
	if m.llave == "" {
		return nil, "sin llave"
	}
	if !strings.HasPrefix(m.llave, "APP_USR-") && !strings.HasPrefix(m.llave, "TEST-") || strings.ContainsAny(m.llave, " \t\r\n") {
		return nil, "MP_ACCESS_TOKEN no es un Access Token"
	}
	if u, err := url.Parse(m.sitio); err != nil || u.Host == "" || u.Scheme != "https" && u.Scheme != "http" {
		return nil, "falta MTL_SITIO"
	}
	// Mercado Pago de mentira para las pruebas: solo en esta misma maquina y solo con llave de prueba, para que nunca salga una real
	if f := q("MTL_MP_FALSO"); f != "" {
		u, err := url.Parse(f)
		if err != nil || !strings.HasPrefix(m.llave, "TEST-") || net.ParseIP(u.Hostname()) == nil || !net.ParseIP(u.Hostname()).IsLoopback() {
			return nil, "MTL_MP_FALSO solo vale en 127.0.0.1 y con llave de prueba"
		}
		m.api, m.falso = f, true
	}
	m.c = &http.Client{Timeout: 10 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	return m, ""
}

func isoUTC(t time.Time) string { return t.UTC().Format("2006-01-02T15:04:05.000Z") }

// Tx: lo unico que se mira de un pago. El correo y el medio de pago que trae la respuesta ni se leen.
type Tx struct {
	ID     string
	Ref    string
	Estado string // APPROVED, PENDING, DECLINED, VOIDED o vacio (no dice nada)
	Cent   int64
	Moneda string
}

type orden struct {
	ID      string `json:"id"`
	Ref     string `json:"external_reference"`
	Estado  string `json:"status"`
	Detalle string `json:"status_detail"`
	Total   string `json:"total_amount"`
	Pagado  string `json:"total_paid_amount"`
	Moneda  string `json:"currency"`
	URL     string `json:"checkout_url,omitempty"`
}

// centavos lee "20000", "20000.0" o "20000.00". Cualquier otra cosa: -1.
func centavos(s string) int64 {
	if strings.Trim(s, "0123456789.") != "" {
		return -1
	}
	e, d, _ := strings.Cut(s, ".")
	n, err := strconv.ParseInt(e, 10, 64)
	d = (d + "00")
	c, err2 := strconv.ParseInt(d[:2], 10, 64)
	if err != nil || err2 != nil || n < 0 || n > 1e12 || strings.Trim(d[2:], "0") != "" {
		return -1
	}
	return n*100 + c
}

func (o orden) tx() Tx {
	t := Tx{ID: o.ID, Ref: o.Ref, Cent: centavos(o.Total), Moneda: o.Moneda}
	switch o.Estado {
	case "processed":
		if o.Detalle == "accredited" {
			t.Estado = "APPROVED"
			if centavos(o.Pagado) < t.Cent { // pago menos de lo pedido: que se revise. De mas puede ser: los intereses de las cuotas
				t.Cent = -1
			}
		}
	case "created", "processing", "action_required":
		t.Estado = "PENDING"
	case "failed", "canceled", "expired":
		t.Estado = "DECLINED"
	case "refunded":
		t.Estado = "VOIDED"
	case "charged_back":
		if o.Detalle != "settled" { // en disputa o devuelto: no se cuenta
			t.Estado = "VOIDED"
		}
	}
	return t
}

var errMP = errors.New("Mercado Pago no contestó")

func (m *MercadoPago) habla(ctx context.Context, metodo, ruta, unica string, cuerpo any) (o orden, hay bool, err error) {
	var c io.Reader
	if cuerpo != nil {
		b, _ := json.Marshal(cuerpo)
		c = bytes.NewReader(b)
	}
	r, err := http.NewRequestWithContext(ctx, metodo, m.api+ruta, c)
	if err != nil {
		return o, false, errMP
	}
	r.Header.Set("Authorization", "Bearer "+m.llave)
	r.Header.Set("Accept", "application/json")
	if cuerpo != nil {
		r.Header.Set("Content-Type", "application/json")
		r.Header.Set("X-Idempotency-Key", unica)
	}
	q, err := m.c.Do(r)
	if err != nil {
		return o, false, errMP
	}
	defer q.Body.Close()
	if metodo == "GET" && q.StatusCode == 404 {
		return o, false, nil
	}
	b, err := io.ReadAll(io.LimitReader(q.Body, 1<<20))
	if err != nil || q.StatusCode != 200 && q.StatusCode != 201 || json.Unmarshal(b, &o) != nil {
		if q.StatusCode >= 400 && q.StatusCode < 500 { // solo los codigos del error: el texto podria repetir el correo
			var e struct {
				Errors []struct {
					Code string `json:"code"`
				} `json:"errors"`
			}
			json.Unmarshal(b, &e)
			log.Printf("OJO: Mercado Pago contestó %d %+.120q", q.StatusCode, e.Errors)
		}
		return orden{}, false, errMP
	}
	return o, true, nil
}

// crea la orden y devuelve su id y la direccion para pagar. El correo se le pasa a Mercado Pago, que lo exige, y aqui no se guarda.
func (m *MercadoPago) crea(ctx context.Context, ref string, pesos int64, correo string) (id, dir string, err error) {
	v, g := strconv.FormatInt(pesos, 10), m.sitio+"/gracias?ref="+ref
	o, _, err := m.habla(ctx, "POST", "/v1/orders", ref, map[string]any{
		"type": "online", "processing_mode": "manual", "total_amount": v, "external_reference": ref, "expiration_time": "PT2H",
		"payer":  map[string]any{"email": correo},
		"items":  []any{map[string]any{"title": "Aporte voluntario: Montelíbano a toda", "quantity": 1, "unit_price": v}},
		"config": map[string]any{"online": map[string]any{"success_url": g, "failure_url": g, "pending_url": g, "auto_return": "approved"}},
	})
	if err != nil {
		return "", "", err
	}
	if strings.HasPrefix(o.ID, "ORDTST") && !m.prueba {
		log.Print("OJO: la llave de Mercado Pago es de prueba; no se abren pagos")
		return "", "", errMP
	}
	u, err := url.Parse(o.URL)
	if err != nil || !esTx.MatchString(o.ID) || o.Ref != ref || !m.falso && (u.Scheme != "https" || u.Host != "mercadopago.com.co" && !strings.HasSuffix(u.Host, ".mercadopago.com.co")) {
		log.Print("OJO: Mercado Pago contestó algo inesperado al crear la orden")
		return "", "", errMP
	}
	return o.ID, o.URL, nil
}

func (m *MercadoPago) mira(ctx context.Context, id string) ([]Tx, error) {
	o, hay, err := m.habla(ctx, "GET", "/v1/orders/"+url.PathEscape(id), "", nil)
	if !hay || err != nil {
		return nil, err
	}
	return []Tx{o.tx()}, nil
}

func mpDelEntorno() (*MercadoPago, string) { return leeMP(os.Getenv) }
