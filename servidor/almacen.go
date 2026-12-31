package main

// Guardado propio, solo con la libreria de Go. Todo vive en memoria y en dos archivos:
//   estado.json   foto completa; se reemplaza de un solo golpe (archivo nuevo + fsync + cambio de nombre)
//   diario.log    un renglon por cambio, con suma de control, y fsync ANTES de contestar
// Si se va la luz: al abrir se lee la foto y se repiten los renglones que le siguen. Un renglon a medias se descarta
// (nadie alcanzo a recibir respuesta de ese).

import (
	"bufio"
	"bytes"
	"compress/gzip"
	"encoding/json"
	"errors"
	"fmt"
	"hash/crc32"
	"io"
	"log"
	"os"
	"path/filepath"
	"sort"
	"sync"
	"syscall"
	"time"
)

type Hecho struct {
	Pts int   `json:"p"`
	V   int   `json:"v"`
	T   int64 `json:"t"` // ultima vez
}

type Visto struct {
	Uid string `json:"u"`
	Pts int    `json:"p"`
}

type Jugador struct {
	ID     int64             `json:"id"`
	Nick   string            `json:"nick"`
	Fichas []string          `json:"fichas"` // sha256 de los tokens, uno por equipo (maximo 5)
	Codigo string            `json:"codigo"` // sha256 del codigo para seguir en otro equipo
	Creado int64             `json:"creado"`
	NickT  int64             `json:"nick_t,omitempty"`
	Oculto bool              `json:"oculto,omitempty"`
	Total  int               `json:"total"`
	Ult    int64             `json:"ult"`
	Sem    string            `json:"sem,omitempty"`
	SemPts int               `json:"sem_pts,omitempty"`
	SemT   int64             `json:"sem_t,omitempty"`
	Dia    string            `json:"dia,omitempty"`
	DiaPts int               `json:"dia_pts,omitempty"`
	DiaRev int               `json:"dia_rev,omitempty"`
	Banco  float64           `json:"banco"`
	BancoT int64             `json:"banco_t"`
	Q      map[string]*Hecho `json:"q"`
	Vistos []Visto           `json:"vistos,omitempty"`
	ComT   int64             `json:"com_t,omitempty"` // ultimo comentario; el conteo sigue asi lo borre
	ComU   string            `json:"com_u,omitempty"` // huella de su texto
	ComDia string            `json:"com_dia,omitempty"`
	ComN   int               `json:"com_n,omitempty"`
	Mar    map[string]*Marca `json:"mar,omitempty"` // tableros de entrenamiento
}

// Cambio es un renglon del diario.
type Cambio struct {
	N      int64   `json:"n"`
	T      int64   `json:"t"`
	Op     string  `json:"op"`
	J      int64   `json:"j"`
	Nick   string  `json:"nick,omitempty"`
	Ficha  string  `json:"ficha,omitempty"`
	Codigo string  `json:"codigo,omitempty"`
	Que    string  `json:"que,omitempty"`
	Uid    string  `json:"uid,omitempty"`
	Pts    int     `json:"pts,omitempty"`
	Rev    bool    `json:"rev,omitempty"`
	Banco  float64 `json:"banco,omitempty"`
	Si     bool    `json:"si,omitempty"`
	Ap     *Aporte `json:"ap,omitempty"`
	Com    int64   `json:"com,omitempty"`
	Txt    string  `json:"txt,omitempty"`
}

type foto struct {
	Version     int           `json:"version"`
	N           int64         `json:"n"`
	Sig         int64         `json:"sig"`
	Jugadores   []*Jugador    `json:"jugadores"`
	Aportes     []*Aporte     `json:"aportes,omitempty"`
	SigCom      int64         `json:"sig_com,omitempty"`
	Comentarios []*Comentario `json:"comentarios,omitempty"`
	Gustan      []string      `json:"gustan,omitempty"`
}

const (
	maxVistos     = 150
	maxFichas     = 5
	maxJugadores  = 100_000
	maxDiario     = 4 << 20
	diasSinPuntos = 60
)

var (
	errNickYa    = errors.New("Ese nick ya lo tiene otra persona")
	errNickPront = errors.New("El nick se cambia una vez al día")
	errNoEsta    = errors.New("no existe")
	errLleno     = errors.New("no cabe más gente por ahora")
	errDisco     = errors.New("no se pudo guardar")
)

type Almacen struct {
	mu      sync.Mutex
	copiaMu sync.Mutex
	copiado int64 // version de la ultima copia
	dir     string
	tabla   *Tabla
	ahora   func() int64
	cerrojo *os.File
	diario  *os.File
	tam     int64
	n, sig  int64
	ultT    int64
	roto    bool
	J       map[int64]*Jugador
	nicks   map[string]int64
	fichas  map[string]int64
	cods    map[string]int64
	Ap      map[string]*Aporte
	Com     []*Comentario // del mas viejo al mas nuevo
	sigCom  int64
	Gustan  map[string]bool
	mirado  map[string]int64 // cuando se le pregunto a Mercado Pago por ultima vez; no se guarda
	ver     int64
	cache   map[string]*lista
}

func abre(dir string, t *Tabla, ahora func() int64) (*Almacen, error) {
	if ahora == nil {
		ahora = func() int64 { return time.Now().UnixMilli() }
	}
	if err := os.MkdirAll(filepath.Join(dir, "respaldo"), 0o700); err != nil {
		return nil, err
	}
	c, err := os.OpenFile(filepath.Join(dir, "cerrojo"), os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		return nil, err
	}
	if err := syscall.Flock(int(c.Fd()), syscall.LOCK_EX|syscall.LOCK_NB); err != nil {
		c.Close()
		return nil, fmt.Errorf("otro programa ya tiene abiertos los datos de %s", dir)
	}
	a := &Almacen{dir: dir, tabla: t, ahora: ahora, cerrojo: c, J: map[int64]*Jugador{}, nicks: map[string]int64{}, fichas: map[string]int64{}, cods: map[string]int64{}, Ap: map[string]*Aporte{}, Gustan: map[string]bool{}, mirado: map[string]int64{}, cache: map[string]*lista{}}
	if err := a.lee(); err != nil {
		if a.diario != nil {
			a.diario.Close()
		}
		c.Close()
		return nil, err
	}
	return a, nil
}

func (a *Almacen) lee() error {
	b, err := os.ReadFile(filepath.Join(a.dir, "estado.json"))
	if err == nil {
		var f foto
		if err := json.Unmarshal(b, &f); err != nil {
			return fmt.Errorf("estado.json está dañado (%v). Usa: montelibano admin restaura <copia>", err)
		}
		a.n, a.sig = f.N, f.Sig
		for _, j := range f.Jugadores {
			a.mete(j)
		}
		for _, p := range f.Aportes {
			a.Ap[p.Ref] = p
		}
		a.Com, a.sigCom = f.Comentarios, f.SigCom
		for _, k := range f.Gustan {
			a.Gustan[k] = true
		}
	} else if !os.IsNotExist(err) {
		return err
	}
	ruta := filepath.Join(a.dir, "diario.log")
	d, err := os.OpenFile(ruta, os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		return err
	}
	a.diario = d
	r := bufio.NewReaderSize(d, 1<<16)
	var bien int64
	hechos := 0
	for {
		l, err := r.ReadBytes('\n')
		if err == io.EOF {
			if len(l) > 0 {
				log.Printf("diario: el último renglón quedó a medias (%d bytes) y se descarta", len(l))
			}
			break
		}
		if err != nil {
			return err
		}
		var c Cambio
		if len(l) < 10 || fmt.Sprintf("%08x", crc32.ChecksumIEEE(l[9:len(l)-1])) != string(l[:8]) || json.Unmarshal(l[9:len(l)-1], &c) != nil {
			// Renglon dañado. Si despues hay mas, no se bota nada a escondidas: se guarda copia de todo.
			resto, _ := io.ReadAll(r)
			if len(resto) > 0 {
				aparte := fmt.Sprintf("%s.dañado-%d", ruta, a.ahora())
				todo, _ := os.ReadFile(ruta)
				if err := os.WriteFile(aparte, todo, 0o600); err != nil {
					return err
				}
				log.Printf("OJO: renglón dañado en el diario; lo que sigue no se aplicó. Copia completa en %s", aparte)
			}
			break
		}
		if c.N > a.n {
			a.aplica(&c)
			hechos++
		}
		bien += int64(len(l))
	}
	if err := d.Truncate(bien); err != nil {
		return err
	}
	if _, err := d.Seek(bien, io.SeekStart); err != nil {
		return err
	}
	a.tam = bien
	if hechos > 0 {
		log.Printf("diario: %d cambios repetidos desde la última foto", hechos)
	}
	a.limpiaViejos()
	return a.fotografia()
}

func (a *Almacen) mete(j *Jugador) {
	if j.Q == nil {
		j.Q = map[string]*Hecho{}
	}
	a.J[j.ID] = j
	a.nicks[claveNick(j.Nick)] = j.ID
	for _, f := range j.Fichas {
		a.fichas[f] = j.ID
	}
	a.cods[j.Codigo] = j.ID
}

func (a *Almacen) saca(j *Jugador) {
	delete(a.J, j.ID)
	delete(a.nicks, claveNick(j.Nick))
	for _, f := range j.Fichas {
		delete(a.fichas, f)
	}
	delete(a.cods, j.Codigo)
}

// aplica un cambio ya decidido. Se usa igual en vivo y al repetir el diario.
func (a *Almacen) aplica(c *Cambio) {
	a.n = c.N
	if c.T > a.ultT {
		a.ultT = c.T
	}
	a.ver++
	if c.Op == "crea" {
		if c.J >= a.sig {
			a.sig = c.J + 1
		}
		a.mete(&Jugador{ID: c.J, Nick: c.Nick, Fichas: []string{c.Ficha}, Codigo: c.Codigo, Creado: c.T, Ult: c.T, Banco: c.Banco, BancoT: c.T})
		return
	}
	if c.Op == "aporte" {
		p := *c.Ap
		a.Ap[p.Ref] = &p
		return
	}
	if a.aplicaCom(c) {
		return
	}
	j := a.J[c.J]
	if j == nil {
		return
	}
	switch c.Op {
	case "marca":
		j.aplicaMarca(c)
	case "punto":
		h := j.Q[c.Que]
		if h == nil {
			h = &Hecho{}
			j.Q[c.Que] = h
		}
		h.Pts += c.Pts
		h.V++
		h.T = c.T
		j.Total += c.Pts
		j.Ult = c.T
		if s := semana(c.T); j.Sem != s {
			j.Sem, j.SemPts = s, 0
		}
		j.SemPts += c.Pts
		j.SemT = c.T
		if d := hoy(c.T); j.Dia != d {
			j.Dia, j.DiaPts, j.DiaRev = d, 0, 0
		}
		j.DiaPts += c.Pts
		if c.Rev {
			j.DiaRev++
		}
		j.Banco, j.BancoT = c.Banco, c.T
		j.Vistos = append(j.Vistos, Visto{c.Uid, c.Pts})
		if n := len(j.Vistos) - maxVistos; n > 0 {
			j.Vistos = append([]Visto(nil), j.Vistos[n:]...)
		}
	case "nick":
		delete(a.nicks, claveNick(j.Nick))
		j.Nick, j.NickT = c.Nick, c.T
		a.nicks[claveNick(j.Nick)] = j.ID
	case "ficha":
		j.Fichas = append(j.Fichas, c.Ficha)
		a.fichas[c.Ficha] = j.ID
		for len(j.Fichas) > maxFichas {
			delete(a.fichas, j.Fichas[0])
			j.Fichas = append([]string(nil), j.Fichas[1:]...)
		}
	case "borra":
		a.saca(j)
		a.olvida(c.J, c.Uid)
		for r, o := range a.Ap { // sus aportes quedan en las cuentas, pero sin dueño
			if o.Dueno == deJugador(c.J) {
				p := *o
				p.Nombre, p.Dueno = "", ""
				a.Ap[r] = &p
			}
		}
	case "oculta":
		j.Oculto = c.Si
	}
}

// hora que nunca va para atras, asi muevan el reloj de la maquina.
func (a *Almacen) hora() int64 {
	t := a.ahora()
	if t < a.ultT {
		return a.ultT
	}
	return t
}

// anota escribe el cambio en disco y solo entonces lo aplica.
func (a *Almacen) anota(c *Cambio) error {
	if a.roto {
		return errDisco
	}
	c.N = a.n + 1
	b, err := json.Marshal(c)
	if err != nil {
		return err
	}
	l := append([]byte(fmt.Sprintf("%08x ", crc32.ChecksumIEEE(b))), b...)
	l = append(l, '\n')
	if _, err = a.diario.Write(l); err == nil {
		err = a.diario.Sync()
	}
	if err != nil {
		log.Printf("OJO: no se pudo escribir en disco: %v", err)
		// se quita lo que haya quedado a medias; si ni eso se puede, no se escribe mas hasta reiniciar
		if a.diario.Truncate(a.tam) != nil {
			a.roto = true
		} else if _, e := a.diario.Seek(a.tam, io.SeekStart); e != nil {
			a.roto = true
		}
		return errDisco
	}
	a.tam += int64(len(l))
	a.aplica(c)
	if a.tam > maxDiario {
		if err := a.fotografia(); err != nil {
			log.Printf("OJO: no se pudo guardar la foto: %v", err)
		}
	}
	return nil
}

func escribeSeguro(ruta string, b []byte) error {
	tmp := ruta + ".nuevo"
	f, err := os.OpenFile(tmp, os.O_CREATE|os.O_TRUNC|os.O_WRONLY, 0o600)
	if err != nil {
		return err
	}
	_, err = f.Write(b)
	if err == nil {
		err = f.Sync()
	}
	if e := f.Close(); err == nil {
		err = e
	}
	if err == nil {
		err = os.Rename(tmp, ruta)
	}
	if err != nil {
		os.Remove(tmp)
		return err
	}
	d, err := os.Open(filepath.Dir(ruta))
	if err != nil {
		return err
	}
	defer d.Close()
	return d.Sync()
}

func (a *Almacen) enJSON() ([]byte, error) {
	f := foto{Version: 1, N: a.n, Sig: a.sig, Jugadores: make([]*Jugador, 0, len(a.J))}
	for _, j := range a.J {
		f.Jugadores = append(f.Jugadores, j)
	}
	sort.Slice(f.Jugadores, func(i, k int) bool { return f.Jugadores[i].ID < f.Jugadores[k].ID })
	for _, p := range a.Ap {
		f.Aportes = append(f.Aportes, p)
	}
	sort.Slice(f.Aportes, func(i, k int) bool { return f.Aportes[i].Ref < f.Aportes[k].Ref })
	f.Comentarios, f.SigCom = a.Com, a.sigCom
	for k := range a.Gustan {
		f.Gustan = append(f.Gustan, k)
	}
	sort.Strings(f.Gustan)
	return json.Marshal(&f)
}

// fotografia guarda todo y deja el diario en cero. Si se corta en la mitad no pasa nada:
// los renglones viejos traen un numero que la foto ya incluye y se saltan.
func (a *Almacen) fotografia() error {
	b, err := a.enJSON()
	if err != nil {
		return err
	}
	if err := escribeSeguro(filepath.Join(a.dir, "estado.json"), b); err != nil {
		return err
	}
	if err := a.diario.Truncate(0); err != nil {
		return err
	}
	if _, err := a.diario.Seek(0, io.SeekStart); err != nil {
		a.roto = true
		return err
	}
	a.tam = 0
	return a.diario.Sync()
}

// limpiaViejos libera los nicks que en 60 dias no hicieron ni un punto ni un aporte ni tienen comentarios, y olvida los intentos de pago que nunca pasaron.
func (a *Almacen) limpiaViejos() {
	lim := a.hora() - diasSinPuntos*24*3600_000
	con := map[string]bool{}
	for r, p := range a.Ap {
		if p.Estado == "vencido" && p.Creado < lim {
			delete(a.Ap, r)
			delete(a.mirado, r)
			continue
		}
		con[p.Dueno] = true
	}
	for _, c := range a.Com {
		con[deJugador(c.J)] = true
	}
	for _, j := range a.J {
		if j.Total == 0 && len(j.Mar) == 0 && j.Ult < lim && !j.Oculto && !con[deJugador(j.ID)] {
			a.saca(j)
			a.olvida(j.ID, "")
			a.ver++
		}
	}
}

func (a *Almacen) cierra() error {
	a.mu.Lock()
	defer a.mu.Unlock()
	err := a.fotografia()
	a.diario.Close()
	a.cerrojo.Close()
	a.roto = true
	return err
}

// vuelca da una copia completa y comprimida, sin parar el servidor.
func (a *Almacen) vuelca() ([]byte, error) {
	a.mu.Lock()
	b, err := a.enJSON()
	a.mu.Unlock()
	if err != nil {
		return nil, err
	}
	var z bytes.Buffer
	w := gzip.NewWriter(&z)
	w.Write(b)
	err = w.Close()
	return z.Bytes(), err
}

const copia = "montelibano.json.gz"

// respaldo deja una copia consistente en respaldo/ y corre las anteriores (.1 y .2). Siempre hay tres.
// El tar nocturno del volumen puede agarrar los archivos vivos a medio cambiar; esta copia no: aparece completa de un golpe.
func (a *Almacen) respaldo() (string, error) {
	a.mu.Lock()
	ver := a.ver
	a.mu.Unlock()
	z, err := a.vuelca()
	if err != nil {
		return "", err
	}
	a.copiaMu.Lock()
	defer a.copiaMu.Unlock()
	d := filepath.Join(a.dir, "respaldo")
	r := filepath.Join(d, copia)
	if _, err := os.Stat(r); err == nil {
		os.Rename(r+".1", r+".2")
		// enlace y no cambio de nombre: asi nunca falta la copia principal
		os.Remove(r + ".1")
		if err := os.Link(r, r+".1"); err != nil {
			return "", err
		}
	}
	if err := escribeSeguro(r, z); err != nil {
		return "", err
	}
	a.mu.Lock()
	a.copiado = ver
	a.mu.Unlock()
	return r, nil
}

// respaldoSiCambio no gasta disco cuando nadie ha jugado.
func (a *Almacen) respaldoSiCambio() error {
	a.mu.Lock()
	igual := a.copiado == a.ver
	a.mu.Unlock()
	if igual {
		if _, err := os.Stat(filepath.Join(a.dir, "respaldo", copia)); err == nil {
			return nil
		}
	}
	_, err := a.respaldo()
	return err
}

// restaura pone una copia como estado. Solo con el servidor apagado.
func restaura(dir, archivo string) error {
	f, err := os.Open(archivo)
	if err != nil {
		return err
	}
	defer f.Close()
	z, err := gzip.NewReader(f)
	if err != nil {
		return err
	}
	b, err := io.ReadAll(z)
	if err != nil {
		return err
	}
	var q foto
	if err := json.Unmarshal(b, &q); err != nil || q.Version != 1 {
		return fmt.Errorf("esa copia no sirve")
	}
	c, err := os.OpenFile(filepath.Join(dir, "cerrojo"), os.O_CREATE|os.O_RDWR, 0o600)
	if err != nil {
		return err
	}
	defer c.Close()
	if syscall.Flock(int(c.Fd()), syscall.LOCK_EX|syscall.LOCK_NB) != nil {
		return fmt.Errorf("apaga primero el servidor")
	}
	for _, n := range []string{"estado.json", "diario.log"} {
		r := filepath.Join(dir, n)
		if _, err := os.Stat(r); err == nil {
			if err := os.Rename(r, r+".antes"); err != nil {
				return err
			}
		}
	}
	return escribeSeguro(filepath.Join(dir, "estado.json"), b)
}

/* ---- lo que piden la API y la consola ---- */

func (a *Almacen) crea(nick, ficha, codigo string) (string, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	if len(a.J) >= maxJugadores {
		return "", errLleno
	}
	if _, ya := a.nicks[claveNick(nick)]; ya {
		return "", errNickYa
	}
	c := &Cambio{Op: "crea", T: a.hora(), J: max(a.sig, 1), Nick: nick, Ficha: ficha, Codigo: codigo, Banco: float64(a.tabla.Reglas.BancoInicial)}
	if err := a.anota(c); err != nil {
		return "", err
	}
	return a.J[c.J].Nick, nil
}

func (a *Almacen) sigue(codigo, ficha string) (string, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	id, ok := a.cods[codigo]
	if !ok {
		return "", errNoEsta
	}
	if err := a.anota(&Cambio{Op: "ficha", T: a.hora(), J: id, Ficha: ficha}); err != nil {
		return "", err
	}
	return a.J[id].Nick, nil
}

func (a *Almacen) deFicha(ficha string) int64 {
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.fichas[ficha]
}

func (a *Almacen) cambiaNick(id int64, nick string) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	j := a.J[id]
	if j == nil {
		return errNoEsta
	}
	if nick == j.Nick {
		return nil
	}
	t := a.hora()
	if j.NickT > 0 && t-j.NickT < 24*3600_000 {
		return errNickPront
	}
	if otro, ya := a.nicks[claveNick(nick)]; ya && otro != id {
		return errNickYa
	}
	return a.anota(&Cambio{Op: "nick", T: t, J: id, Nick: nick})
}

// borra a un jugador con todo lo suyo. anon es la clave de su navegador (su me gusta de antes de tener nick), si se sabe.
func (a *Almacen) borra(id int64, anon string) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.J[id] == nil {
		return errNoEsta
	}
	if err := a.anota(&Cambio{Op: "borra", T: a.hora(), J: id, Uid: anon}); err != nil {
		return err
	}
	// que no quede rastro en el diario
	return a.fotografia()
}

func (a *Almacen) oculta(id int64, si bool) error {
	a.mu.Lock()
	defer a.mu.Unlock()
	if a.J[id] == nil {
		return errNoEsta
	}
	return a.anota(&Cambio{Op: "oculta", T: a.hora(), J: id, Si: si})
}

func (a *Almacen) porNick(n string) int64 {
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.nicks[claveNick(n)]
}

type Pago struct {
	Pts     int
	Primera bool
	Ya      bool // ese mismo aviso ya se habia contado
	Total   int
	Puesto  int
	Fallo   *Fallo
}

func (a *Almacen) punto(id int64, que, uid string) (*Pago, error) {
	a.mu.Lock()
	defer a.mu.Unlock()
	j := a.J[id]
	if j == nil {
		return nil, errNoEsta
	}
	for i := len(j.Vistos) - 1; i >= 0; i-- {
		if j.Vistos[i].Uid == uid {
			return &Pago{Pts: j.Vistos[i].Pts, Ya: true, Total: j.Total, Puesto: a.puesto("total", id)}, nil
		}
	}
	t := a.hora()
	pts, pri, banco, f := a.tabla.decide(j, que, t)
	if f != nil {
		return &Pago{Fallo: f, Total: j.Total, Puesto: a.puesto("total", id)}, nil
	}
	if err := a.anota(&Cambio{Op: "punto", T: t, J: id, Que: que, Uid: uid, Pts: pts, Banco: banco, Rev: !pri && !a.tabla.Cosas[que].diaria()}); err != nil {
		return nil, err
	}
	return &Pago{Pts: pts, Primera: pri, Total: j.Total, Puesto: a.puesto("total", id)}, nil
}

/* ---- ranking ---- */

type Fila struct {
	P   int    `json:"p"`
	N   string `json:"n"`
	Pts int    `json:"pts"`
	Yo  bool   `json:"yo,omitempty"`
	id  int64
	t   int64
}

type lista struct {
	ver int64
	sem string
	L   []Fila
	pos map[int64]int
}

// ordena da la lista completa; se rehace solo si algo cambio.
func (a *Almacen) ordena(que string) *lista {
	s := semana(a.hora())
	if l := a.cache[que]; l != nil && l.ver == a.ver && l.sem == s {
		return l
	}
	l := &lista{ver: a.ver, sem: s, pos: map[int64]int{}}
	for id, j := range a.J {
		f := Fila{N: j.Nick, id: id}
		switch {
		case j.Oculto:
			continue
		case que == "total":
			f.Pts, f.t = j.Total, j.Ult
		case que == "semana":
			if j.Sem != s {
				continue
			}
			f.Pts, f.t = j.SemPts, j.SemT
		default:
			h := j.Q[que]
			if h == nil {
				continue
			}
			f.Pts, f.t = h.Pts, h.T
		}
		if f.Pts > 0 {
			l.L = append(l.L, f)
		}
	}
	// a igual puntaje, primero quien llego antes
	sort.Slice(l.L, func(i, k int) bool {
		x, y := &l.L[i], &l.L[k]
		if x.Pts != y.Pts {
			return x.Pts > y.Pts
		}
		if x.t != y.t {
			return x.t < y.t
		}
		return x.id < y.id
	})
	for i := range l.L {
		l.L[i].P = i + 1
		l.pos[l.L[i].id] = i + 1
	}
	a.cache[que] = l
	return l
}

func (a *Almacen) puesto(que string, id int64) int { return a.ordena(que).pos[id] }

type Ranking struct {
	Que     string `json:"que"`
	Hay     int    `json:"hay"`
	Lista   []Fila `json:"lista"`
	Yo      *Fila  `json:"yo,omitempty"`
	Vecinos []Fila `json:"vecinos,omitempty"`
	Desde   string `json:"desde,omitempty"`
}

func (a *Almacen) ranking(que string, id int64, cerca bool) *Ranking {
	a.mu.Lock()
	defer a.mu.Unlock()
	l := a.ordena(que)
	r := &Ranking{Que: que, Hay: len(l.L), Lista: append([]Fila{}, l.L[:min(50, len(l.L))]...)}
	if que == "semana" {
		r.Desde = l.sem
	}
	p := l.pos[id]
	if p == 0 {
		return r
	}
	f := l.L[p-1]
	f.Yo = true
	r.Yo = &f
	if p <= len(r.Lista) {
		r.Lista[p-1].Yo = true
	} else if cerca {
		for i := max(p-3, 50); i < min(p+2, len(l.L)); i++ {
			v := l.L[i]
			v.Yo = i == p-1
			r.Vecinos = append(r.Vecinos, v)
		}
	}
	return r
}

type Ficha struct {
	Nick    string   `json:"nick"`
	Total   int      `json:"total"`
	Puesto  int      `json:"puesto"`
	Semana  int      `json:"semana"`
	PuestoS int      `json:"puesto_semana"`
	Hechas  []string `json:"hechas"`
	Oculto  bool     `json:"oculto,omitempty"`
}

func (a *Almacen) ficha(id int64) *Ficha {
	a.mu.Lock()
	defer a.mu.Unlock()
	j := a.J[id]
	if j == nil {
		return nil
	}
	f := &Ficha{Nick: j.Nick, Total: j.Total, Puesto: a.puesto("total", id), PuestoS: a.puesto("semana", id), Hechas: []string{}, Oculto: j.Oculto}
	if j.Sem == semana(a.hora()) {
		f.Semana = j.SemPts
	}
	for k := range j.Q {
		f.Hechas = append(f.Hechas, k)
	}
	sort.Strings(f.Hechas)
	return f
}
