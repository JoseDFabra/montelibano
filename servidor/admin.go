package main

// Consola del dueño. Habla con el servidor encendido por un archivo de conexion dentro de la carpeta de datos,
// que solo puede abrir el usuario del servicio (o root). No hay panel web ni clave que se pueda adivinar.

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"time"
)

func conexion(dir string) string { return filepath.Join(dir, "consola.sock") }

func ejecuta(a *Almacen, orden string, args []string) (string, error) {
	nick := strings.Join(args, " ")
	busca := func() (int64, error) {
		if id := a.porNick(nick); id != 0 {
			return id, nil
		}
		return 0, fmt.Errorf("no hay nadie con el nick %q", nick)
	}
	switch orden {
	case "lista":
		a.mu.Lock()
		defer a.mu.Unlock()
		var L []*Jugador
		for _, j := range a.J {
			L = append(L, j)
		}
		sort.Slice(L, func(i, k int) bool { return L[i].Total > L[k].Total || L[i].Total == L[k].Total && L[i].ID < L[k].ID })
		var b strings.Builder
		fmt.Fprintf(&b, "%d jugadores\n", len(L))
		for i, j := range L {
			o, d := "", 0
			if j.Oculto {
				o = "  OCULTO"
			}
			if j.Dia == hoy(a.hora()) {
				d = j.DiaPts
			}
			fmt.Fprintf(&b, "%4d  %-14s %7d pts  hoy %5d  desde %s%s\n", i+1, j.Nick, j.Total, d, hoy(j.Creado), o)
		}
		return b.String(), nil
	case "oculta", "muestra":
		id, err := busca()
		if err == nil {
			err = a.oculta(id, orden == "oculta")
		}
		if err != nil {
			return "", err
		}
		log.Printf("consola: %s %s", orden, nick)
		return "listo\n", nil
	case "borra":
		id, err := busca()
		if err == nil {
			err = a.borra(id, "")
		}
		if err != nil {
			return "", err
		}
		log.Print("consola: borra a un jugador")
		return "borrado (sigue en las copias viejas hasta que se reemplacen)\n", nil
	case "aportes":
		return a.listaAportes(), nil
	case "aporte":
		if len(args) < 2 {
			return "", errors.New(`faltan datos: aporte "Nombre" 20000 "nota"`)
		}
		m, err := strconv.ParseInt(args[1], 10, 64)
		if err != nil {
			return "", errors.New(`el monto va en pesos y sin puntos: aporte "Nombre" 20000 "nota"`)
		}
		r, err := a.aporteManual(args[0], m, strings.Join(args[2:], " "))
		if err != nil {
			return "", err
		}
		log.Printf("consola: aporte a mano %s por %d", r, m)
		return "anotado: " + r + "\n", nil
	case "quita-aporte", "anonima-aporte":
		if len(args) == 0 {
			return "", errors.New("falta la referencia (MTL-...)")
		}
		var err error
		if orden == "quita-aporte" {
			err = a.quitaAporte(args[0], strings.Join(args[1:], " "))
		} else {
			err = a.anonimaAporte(args[0])
		}
		if err != nil {
			return "", err
		}
		log.Printf("consola: %s %s", orden, args[0])
		return "listo\n", nil
	case "comentarios":
		return a.listaCom(), nil
	case "oculta-comentario", "muestra-comentario", "borra-comentario":
		id, err := strconv.ParseInt(nick, 10, 64)
		if err != nil {
			return "", errors.New("falta el número del comentario (sale en: comentarios)")
		}
		switch orden {
		case "oculta-comentario":
			err = a.estadoCom(id, "dueño")
		case "muestra-comentario":
			err = a.estadoCom(id, "")
		default:
			err = a.borraCom(id, 0)
		}
		if err == errNoEsta {
			err = fmt.Errorf("no hay ningún comentario %d", id)
		}
		if err != nil {
			return "", err
		}
		log.Printf("consola: %s %d", orden, id)
		return "listo\n", nil
	case "respaldo":
		r, err := a.respaldo()
		return r + "\n", err
	case "vuelca":
		b, err := a.vuelca()
		return string(b), err
	}
	return "", errors.New("orden desconocida")
}

func escuchaConsola(a *Almacen, dir string) (func(), error) {
	r := conexion(dir)
	os.Remove(r)
	l, err := net.Listen("unix", r)
	if err != nil {
		return nil, err
	}
	os.Chmod(r, 0o600)
	s := &http.Server{ReadTimeout: 10 * time.Second, Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		t, err := ejecuta(a, r.URL.Query().Get("orden"), r.URL.Query()["arg"])
		w.Header().Set("Content-Type", "application/octet-stream")
		if err != nil {
			w.WriteHeader(400)
			t = err.Error() + "\n"
		}
		io.WriteString(w, t)
	})}
	go s.Serve(l)
	return func() { s.Close(); os.Remove(r) }, nil
}

const uso = `uso: montelibano admin [-datos carpeta] <orden>
  lista                 todos los jugadores, por puntos
  oculta  <nick>        lo saca del ranking sin que pierda sus puntos
  muestra <nick>        lo vuelve a mostrar
  borra   <nick>        borra todo lo de ese jugador
  aportes               todos los aportes, con su referencia
  aporte "<nombre>" <monto> ["nota"]   anota uno que llegó por la llave Bre-B ("anonimo" = sin nombre)
  quita-aporte <referencia> ["por qué"]   quita uno anotado a mano (queda en la bitácora)
  anonima-aporte <referencia>   le quita el nombre a un aporte
  comentarios           primero los que hay que revisar, y luego los 100 más nuevos
  oculta-comentario <id>   nadie lo ve, salvo quien lo escribió
  muestra-comentario <id>  lo vuelve a mostrar, y los reportes ya no lo ocultan
  borra-comentario <id>    lo borra del todo
  respaldo [ruta|-]     copia en caliente. Sin ruta: en datos/respaldo (deja 3). Con "-": por la salida
  restaura <archivo>    vuelve a una copia (con el servicio apagado)
`

func consola(args []string) int {
	f := flag.NewFlagSet("admin", flag.ContinueOnError)
	dir := f.String("datos", de("MTL_DATOS", "datos"), "carpeta de datos")
	f.Usage = func() { fmt.Fprint(os.Stderr, uso) }
	if f.Parse(args) != nil || f.NArg() == 0 {
		fmt.Fprint(os.Stderr, uso)
		return 2
	}
	orden, args := f.Arg(0), f.Args()[1:]
	resto := strings.Join(args, " ")
	pide := map[string]bool{"oculta": true, "muestra": true, "borra": true, "restaura": true, "aporte": true, "quita-aporte": true, "anonima-aporte": true, "oculta-comentario": true, "muestra-comentario": true, "borra-comentario": true}[orden]
	if !pide && orden != "lista" && orden != "aportes" && orden != "comentarios" && orden != "respaldo" || pide && resto == "" {
		fmt.Fprint(os.Stderr, uso)
		return 2
	}
	mal := func(err error) int { fmt.Fprintln(os.Stderr, err); return 1 }
	if _, err := os.Stat(*dir); err != nil {
		return mal(fmt.Errorf("no se puede abrir la carpeta de datos: %w", err))
	}
	if orden == "restaura" {
		if err := restaura(*dir, resto); err != nil {
			return mal(err)
		}
		fmt.Println("listo. Enciende el servicio")
		return 0
	}
	destino := ""
	if orden == "respaldo" && resto != "" {
		orden, destino, args = "vuelca", resto, nil
	}
	s, err := pregunta(*dir, orden, args)
	if err != nil {
		return mal(err)
	}
	if destino != "" && destino != "-" {
		if err := escribeSeguro(destino, []byte(s)); err != nil {
			return mal(err)
		}
		fmt.Println(destino)
		return 0
	}
	fmt.Print(s)
	return 0
}

func pregunta(dir, orden string, args []string) (string, error) {
	c := http.Client{Timeout: 30 * time.Second, Transport: &http.Transport{DialContext: func(ctx context.Context, _, _ string) (net.Conn, error) {
		return (&net.Dialer{}).DialContext(ctx, "unix", conexion(dir))
	}}}
	r, err := c.Get("http://consola/?" + url.Values{"orden": {orden}, "arg": args}.Encode())
	if err == nil {
		defer r.Body.Close()
		b, err := io.ReadAll(r.Body)
		if err == nil && r.StatusCode != 200 {
			err = errors.New(strings.TrimSpace(string(b)))
		}
		return string(b), err
	}
	// el servidor esta apagado: se abren los datos directamente
	t, err := leeTabla(puntosJSON)
	if err != nil {
		return "", err
	}
	a, err := abre(dir, t, nil)
	if err != nil {
		return "", err
	}
	defer a.cierra()
	return ejecuta(a, orden, args)
}
