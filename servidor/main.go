// montelibano: el ranking del juego "Montelíbano a toda". Las paginas las sirve Caddy (despliegue/Caddyfile).
//
//	montelibano                      sirve en :8080
//	montelibano respaldo [ruta|-]    copia en caliente
//	montelibano admin ...            consola del dueño
//	montelibano sana                 para el HEALTHCHECK
package main

import (
	"context"
	"flag"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"
)

func de(k, d string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return d
}

func main() {
	log.SetFlags(log.LstdFlags)
	if len(os.Args) > 1 {
		switch os.Args[1] {
		case "admin":
			os.Exit(consola(os.Args[2:]))
		case "respaldo":
			os.Exit(consola(os.Args[1:]))
		case "sana":
			os.Exit(sana())
		}
	}
	esc := flag.String("escucha", de("MTL_ESCUCHA", ":8080"), "dirección y puerto")
	dat := flag.String("datos", de("MTL_DATOS", "datos"), "carpeta de datos")
	flag.Parse()
	if err := corre(*esc, *dat); err != nil {
		log.Fatal("no arrancó: ", err)
	}
}

func sana() int {
	_, p, _ := net.SplitHostPort(de("MTL_ESCUCHA", ":8080"))
	c := http.Client{Timeout: 3 * time.Second}
	r, err := c.Get("http://127.0.0.1:" + p + "/salud")
	if err != nil || r.StatusCode != 200 {
		return 1
	}
	return 0
}

func manejador(p *API) http.Handler {
	m := http.NewServeMux()
	p.rutas(m)
	m.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) { falla(w, 404, "noexiste", "No existe") })
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		defer func() {
			if x := recover(); x != nil {
				if x == http.ErrAbortHandler {
					panic(x)
				}
				log.Printf("fallo en %s: %v", r.URL.Path, x)
				http.Error(w, "Fallo", 500)
			}
		}()
		w.Header().Set("X-Content-Type-Options", "nosniff")
		m.ServeHTTP(w, r)
	})
}

func corre(esc, dat string) error {
	t, err := leeTabla(puntosJSON)
	if err != nil {
		return err
	}
	a, err := abre(dat, t, nil)
	if err != nil {
		return err
	}
	l, err := net.Listen("tcp", esc)
	if err != nil {
		a.cierra()
		return err
	}
	apaga, err := escuchaConsola(a, dat)
	if err != nil {
		a.cierra()
		return err
	}
	w, no := mpDelEntorno()
	if w == nil {
		log.Print("aportes por Mercado Pago apagados: ", no)
	} else {
		log.Print("aportes por Mercado Pago encendidos")
	}
	p := nuevaAPI(a, w)
	s := &http.Server{Handler: manejador(p), ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 15 * time.Second, IdleTimeout: 60 * time.Second, MaxHeaderBytes: 16 << 10, ErrorLog: log.New(calla{}, "", 0)}
	ctx, fin := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer fin()
	go cadaHora(ctx, a)
	if w != nil {
		go p.repasaSiempre(ctx)
	}
	log.Printf("listo en %s con %d jugadores", l.Addr(), len(a.J))
	mal := make(chan error, 1)
	go func() { mal <- s.Serve(l) }()
	select {
	case err = <-mal:
	case <-ctx.Done():
		c, x := context.WithTimeout(context.Background(), 5*time.Second)
		if s.Shutdown(c) != nil {
			s.Close()
		}
		x()
	}
	apaga()
	if e := a.respaldoSiCambio(); e != nil {
		log.Printf("OJO: falló la copia al apagar: %v", e)
	}
	if e := a.cierra(); err == nil {
		err = e
	}
	log.Print("apagado, todo guardado")
	return err
}

// calla: los avisos internos de net/http traen la IP del visitante; no se registran.
type calla struct{}

func (calla) Write(b []byte) (int, error) { return len(b), nil }

// cadaHora deja una copia si hubo cambios, y una vez al dia suelta los nicks sin uso.
func cadaHora(ctx context.Context, a *Almacen) {
	t := time.NewTicker(time.Hour)
	defer t.Stop()
	for n := 0; ; n++ {
		if n%24 == 0 {
			a.mu.Lock()
			a.limpiaViejos()
			a.mu.Unlock()
		}
		if err := a.respaldoSiCambio(); err != nil {
			log.Printf("OJO: falló la copia de cada hora: %v", err)
		}
		select {
		case <-ctx.Done():
			return
		case <-t.C:
		}
	}
}
