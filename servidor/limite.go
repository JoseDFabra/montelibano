package main

import (
	"log"
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

// Limites por IP y por jugador. Solo en memoria: las IP nunca se escriben en disco ni en los registros.
type cubo struct {
	q float64
	t time.Time
}

type Limite struct {
	mu   sync.Mutex
	m    map[string]*cubo
	max  float64 // cuantos seguidos
	cada time.Duration
	t    time.Time
}

func nuevoLimite(max int, cada time.Duration) *Limite {
	return &Limite{m: map[string]*cubo{}, max: float64(max), cada: cada}
}

const maxCubos = 20_000

// pasa dice si se puede; si no, cuantos segundos faltan.
func (l *Limite) pasa(k string) (bool, int) {
	l.mu.Lock()
	defer l.mu.Unlock()
	t := time.Now()
	c := l.m[k]
	if t.Sub(l.t) > time.Minute || c == nil && len(l.m) >= maxCubos {
		l.t = t
		for k, c := range l.m {
			if c.q+float64(t.Sub(c.t))/float64(l.cada) >= l.max {
				delete(l.m, k)
			}
		}
		if len(l.m) >= maxCubos {
			l.m = map[string]*cubo{}
		}
		c = l.m[k]
	}
	if c == nil {
		c = &cubo{q: l.max, t: t}
		l.m[k] = c
	}
	c.q = min(l.max, c.q+float64(t.Sub(c.t))/float64(l.cada))
	c.t = t
	if c.q < 1 {
		return false, int((1-c.q)*l.cada.Seconds()) + 1
	}
	c.q--
	return true, 0
}

func deCasa(ip net.IP) bool { return ip.IsLoopback() || ip.IsPrivate() || ip.IsLinkLocalUnicast() }

// deDonde: la IP del visitante. X-Forwarded-For solo vale si quien llama es de la red privada (Caddy).
// Se lee de atras para adelante y se toma la primera que no sea de la red privada: esa la puso nuestro proxy;
// las de mas adelante las puede inventar cualquiera.
// Si solo hay direcciones privadas (falta PROXY protocol en Caddy) devuelve "": no se sabe quien es y no se puede limitar por IP.
func deDonde(r *http.Request) string {
	h, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		h = r.RemoteAddr
	}
	ip := net.ParseIP(h)
	if ip == nil {
		return "?"
	}
	if deCasa(ip) {
		p := strings.Split(strings.Join(r.Header.Values("X-Forwarded-For"), ","), ",")
		for i := len(p) - 1; i >= 0; i-- {
			q := net.ParseIP(strings.TrimSpace(p[i]))
			if q == nil {
				break
			}
			ip = q
			if !deCasa(q) {
				break
			}
		}
	}
	if deCasa(ip) {
		return ""
	}
	if ip.To4() == nil { // en IPv6 cada casa tiene un /64 entero
		return ip.Mask(net.CIDRMask(64, 128)).String()
	}
	return ip.String()
}

var avisaIP sync.Once

// pasaIP: como pasa, pero si no llega la IP real deja seguir (si no, todo el pueblo compartiria un solo limite).
// Quedan los limites generales y los de cada jugador.
func (l *Limite) pasaIP(r *http.Request) (bool, int) {
	k := deDonde(r)
	if k == "" {
		avisaIP.Do(func() {
			log.Print("OJO: no llega la IP real de los visitantes; los límites por IP están apagados (ver PROXY_PROTOCOL)")
		})
		return true, 0
	}
	return l.pasa(k)
}
