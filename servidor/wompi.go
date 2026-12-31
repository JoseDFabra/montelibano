package main

// Lo unico que habla con Wompi. No hay aviso (webhook): la cuenta es compartida y su unica direccion de eventos ya la usa
// otro proyecto. Un pago cuenta solo cuando este servidor se lo pregunta a Wompi y Wompi contesta APPROVED.

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io"
	"net"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"
)

type Wompi struct {
	publica, privada, integridad string
	api, pago, sitio             string
	c                            *http.Client
}

// leeWompi arma la conexion. Devuelve nil y el motivo si algo falta o no cuadra; el motivo nunca trae una llave.
func leeWompi(env func(string) string) (*Wompi, string) {
	q := func(k string) string { return strings.TrimSpace(env(k)) }
	w := &Wompi{publica: q("WOMPI_PUBLIC_KEY"), privada: q("WOMPI_PRIVATE_KEY"), integridad: q("WOMPI_INTEGRITY_SECRET"), sitio: strings.TrimRight(q("MTL_SITIO"), "/"),
		pago: "https://checkout.wompi.co/p/"}
	if w.publica == "" && w.privada == "" && w.integridad == "" {
		return nil, "sin llaves"
	}
	if w.publica == "" || w.privada == "" || w.integridad == "" {
		return nil, "falta alguna de las tres llaves"
	}
	switch {
	case strings.HasPrefix(w.publica, "pub_prod_") && strings.HasPrefix(w.privada, "prv_prod_") && strings.HasPrefix(w.integridad, "prod_integrity_"):
		w.api = "https://production.wompi.co/v1"
	case strings.HasPrefix(w.publica, "pub_test_") && strings.HasPrefix(w.privada, "prv_test_") && strings.HasPrefix(w.integridad, "test_integrity_"):
		w.api = "https://sandbox.wompi.co/v1"
	default:
		return nil, "las llaves no son del mismo ambiente o están cambiadas de lugar"
	}
	if u, err := url.Parse(w.sitio); err != nil || u.Host == "" || u.Scheme != "https" && u.Scheme != "http" {
		return nil, "falta MTL_SITIO"
	}
	// Wompi de mentira para las pruebas: solo en esta misma maquina y solo con llaves de prueba, para que nunca salga una llave real
	if f := q("MTL_WOMPI_FALSO"); f != "" {
		u, err := url.Parse(f)
		if err != nil || !strings.HasPrefix(w.publica, "pub_test_") || net.ParseIP(u.Hostname()) == nil || !net.ParseIP(u.Hostname()).IsLoopback() {
			return nil, "MTL_WOMPI_FALSO solo vale en 127.0.0.1 y con llaves de prueba"
		}
		w.api, w.pago = f+"/v1", f+"/p/"
	}
	w.c = &http.Client{Timeout: 10 * time.Second, CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	return w, ""
}

func (w *Wompi) enlace(ref string, pesos int64, vence time.Time) string {
	cent, v := strconv.FormatInt(pesos*100, 10), isoUTC(vence)
	h := sha256.Sum256([]byte(ref + cent + "COP" + v + w.integridad))
	L := [][2]string{{"public-key", w.publica}, {"currency", "COP"}, {"amount-in-cents", cent}, {"reference", ref},
		{"signature:integrity", hex.EncodeToString(h[:])}, {"expiration-time", v}, {"redirect-url", w.sitio + "/gracias?ref=" + ref}}
	var b strings.Builder
	for i, q := range L {
		b.WriteByte("?&"[min(i, 1)])
		b.WriteString(q[0] + "=" + url.QueryEscape(q[1]))
	}
	return w.pago + b.String()
}

func isoUTC(t time.Time) string { return t.UTC().Format("2006-01-02T15:04:05.000Z") }

// Tx: lo unico que se mira de una transaccion. El correo, el telefono y el medio de pago ni se leen.
type Tx struct {
	ID     string `json:"id"`
	Ref    string `json:"reference"`
	Estado string `json:"status"`
	Cent   int64  `json:"amount_in_cents"`
	Moneda string `json:"currency"`
}

var errWompi = errors.New("Wompi no contestó")

func (w *Wompi) pide(ctx context.Context, ruta string, v any) (bool, error) {
	r, err := http.NewRequestWithContext(ctx, "GET", w.api+ruta, nil)
	if err != nil {
		return false, errWompi
	}
	r.Header.Set("Authorization", "Bearer "+w.privada)
	q, err := w.c.Do(r)
	if err != nil {
		return false, errWompi
	}
	defer q.Body.Close()
	if q.StatusCode == 404 {
		return false, nil
	}
	b, err := io.ReadAll(io.LimitReader(q.Body, 1<<20))
	if err != nil || q.StatusCode != 200 || json.Unmarshal(b, v) != nil {
		return false, errWompi
	}
	return true, nil
}

func (w *Wompi) porRef(ctx context.Context, ref string) ([]Tx, error) {
	var d struct{ Data []Tx }
	_, err := w.pide(ctx, "/transactions?reference="+url.QueryEscape(ref), &d)
	return d.Data, err
}

func (w *Wompi) porID(ctx context.Context, id string) ([]Tx, error) {
	var d struct{ Data Tx }
	hay, err := w.pide(ctx, "/transactions/"+url.PathEscape(id), &d)
	if !hay || err != nil {
		return nil, err
	}
	return []Tx{d.Data}, nil
}

func wompiDelEntorno() (*Wompi, string) { return leeWompi(os.Getenv) }
