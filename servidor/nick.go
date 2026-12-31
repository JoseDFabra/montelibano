package main

import (
	"errors"
	"strings"
	"unicode"
	"unicode/utf8"
)

// Letras con tilde que se aceptan y la letra simple a la que equivalen al comparar.
var sinTilde = map[rune]rune{'á': 'a', 'à': 'a', 'ä': 'a', 'â': 'a', 'ã': 'a', 'å': 'a', 'é': 'e', 'è': 'e', 'ë': 'e', 'ê': 'e',
	'í': 'i', 'ì': 'i', 'ï': 'i', 'î': 'i', 'ó': 'o', 'ò': 'o', 'ö': 'o', 'ô': 'o', 'õ': 'o', 'ú': 'u', 'ù': 'u', 'ü': 'u', 'û': 'u', 'ñ': 'n', 'ç': 'c'}

// Algunos teclados mandan la tilde como un signo aparte (a + ´). Se junta con su letra.
var junta = map[[2]rune]rune{{'a', 0x301}: 'á', {'e', 0x301}: 'é', {'i', 0x301}: 'í', {'o', 0x301}: 'ó', {'u', 0x301}: 'ú', {'n', 0x303}: 'ñ', {'u', 0x308}: 'ü',
	{'A', 0x301}: 'Á', {'E', 0x301}: 'É', {'I', 0x301}: 'Í', {'O', 0x301}: 'Ó', {'U', 0x301}: 'Ú', {'N', 0x303}: 'Ñ', {'U', 0x308}: 'Ü'}

var (
	errNickLargo   = errors.New("El nick lleva de 3 a 14 letras o números")
	errNickLetras  = errors.New("Usa solo letras, números, espacio o raya baja")
	errNickNumeros = errors.New("Ponle letras. Un teléfono no sirve de nick")
	errNickFeo     = errors.New("Ese nick no se puede. Prueba otro")
)

// Groserias que se buscan en cualquier parte del nick.
var feasDentro = []string{"hijueputa", "hijodeputa", "jueputa", "jodeputa", "gonorrea", "malparid", "mierda", "carepicha", "carechimba", "careverga", "carepito", "maricon", "mamaguevo", "mamahuevo", "mamaverga", "laputa", "tuputa", "elputo", "suputa", "putamadre", "putica", "putita", "hitler", "violador", "pedofil", "pornhub", "porno", "nigger", "faggot", "fuck", "malpari", "malnacid", "careculo", "careguevo", "catrehp", "chupamela", "mamamela", "hijueperra"}

// Groserias que solo cuentan como palabra completa (para no tumbar a Vergara, Penelope o Mondragon).
var feasSolas = map[string]bool{"puta": true, "puto": true, "putas": true, "putos": true, "hp": true, "hpta": true, "hijuep": true, "culo": true, "culos": true, "culiao": true, "pene": true, "verga": true, "vergas": true, "monda": true, "mondas": true, "picha": true, "pichas": true, "marica": true, "maricas": true, "polla": true, "cono": true, "chocha": true, "cuca": true, "tetas": true, "pajero": true, "violo": true, "nazi": true, "sexo": true, "sex": true, "xxx": true, "cabron": true, "perra": true, "zorra": true, "ptm": true, "hdp": true, "shit": true, "bitch": true, "cunt": true, "dick": true, "farc": true, "eln": true, "auc": true, "agc": true,
	"pta": true, "puton": true, "putona": true, "puteria": true, "prostituta": true, "culear": true, "culiar": true, "culiada": true, "follar": true, "mamela": true, "guevon": true, "guevona": true, "huevon": true, "huevona": true, "guebon": true, "webon": true,
	"imbecil": true, "imbeciles": true, "cabrones": true, "idiota": true, "estupido": true, "estupida": true, "pirobo": true, "piroba": true, "mongolico": true, "mongolica": true, "veneco": true, "veneca": true, "sudaca": true}

// En un comentario estas no son groserias: el cono de helado, la polla del mundial, las cucas de la tienda, violo el semaforo.
// "coño" y los insultos con "perra" se miran aparte, y para hacerse pasar por otro no sirve un comentario: ahi no cuentan las reservadas.
var enTextoSi = map[string]bool{"cono": true, "polla": true, "cuca": true, "perra": true, "violo": true}

var frasesFeas = []string{"hijo de perra", "hija de perra", "gran perra", "eres una perra", "sos una perra", "maldita perra", "perra malparida",
	"te voy a matar", "te vamos a matar", "los voy a matar", "deberias morirte", "ojala te mueras", "matate", "suicidate"}

// Nadie se hace pasar por quien administra ni por el jefe del juego.
var reservadosDentro = []string{"admin", "moderador", "soporte", "sistema", "servidor", "fabrastudio", "webmaster"}
var reservadosSolos = map[string]bool{"root": true, "mod": true, "gta": true, "pitbull": true, "oficial": true, "anonimo": true, "anonima": true, "policia": true, "alcaldia": true, "montelibano": true, "claude": true, "anthropic": true, "null": true, "undefined": true, "tu": true}

var malasSolas, malasDentro = func() (map[string]bool, []string) {
	m, L := map[string]bool{}, []string{}
	for _, q := range []map[string]bool{feasSolas, reservadosSolos} {
		for k := range q {
			m[strings.ReplaceAll(k, "i", "l")] = true
		}
	}
	for _, k := range append(append(L, feasDentro...), reservadosDentro...) {
		L = append(L, strings.ReplaceAll(k, "i", "l"))
	}
	return m, L
}()

func baja(r rune) rune {
	r = []rune(strings.ToLower(string(r)))[0]
	if s, ok := sinTilde[r]; ok {
		return s
	}
	return r
}

func juntaTildes(s string) []rune {
	var L []rune
	for _, r := range s {
		if n := len(L); n > 0 {
			if j, ok := junta[[2]rune{L[n-1], r}]; ok {
				L[n-1] = j
				continue
			}
		}
		L = append(L, r)
	}
	return L
}

// limpiaNick deja el nick como se va a mostrar, o dice por que no sirve.
func limpiaNick(s string) (string, error) {
	if len(s) > 120 || !utf8.ValidString(s) {
		return "", errNickLetras
	}
	L := []rune(strings.Join(strings.FieldsFunc(string(juntaTildes(s)), func(r rune) bool { return r == ' ' || r == '\t' || r == '\u00a0' }), " "))
	if len(L) < 3 || len(L) > 14 {
		return "", errNickLargo
	}
	letras, numeros := 0, 0
	for _, r := range L {
		b := baja(r)
		switch {
		case b >= 'a' && b <= 'z':
			letras++
		case r >= '0' && r <= '9':
			numeros++
		case r == ' ' || r == '_':
		default:
			return "", errNickLetras
		}
	}
	if letras == 0 || numeros >= 7 {
		return "", errNickNumeros
	}
	if feo(string(L)) {
		return "", errNickFeo
	}
	return string(L), nil
}

// claveNick: lo que se compara para saber si dos nicks son el mismo.
// No cuentan mayusculas, tildes, espacios ni rayas; 0 es o; 1, i y l son la misma.
func claveNick(s string) string {
	var b strings.Builder
	for _, r := range s {
		switch r = baja(r); r {
		case ' ', '_':
		case '0':
			b.WriteByte('o')
		case '1', 'i':
			b.WriteByte('l')
		default:
			b.WriteRune(r)
		}
	}
	return b.String()
}

var numLetra = map[rune]rune{'0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b'}

func feo(s string) bool {
	var junto, quita strings.Builder
	var partes []string
	for _, p := range strings.FieldsFunc(s, func(r rune) bool { return r == ' ' || r == '_' }) {
		var a, b strings.Builder
		for _, r := range p {
			r = baja(r)
			if r < '0' || r > '9' {
				b.WriteRune(r)
			}
			if l, ok := numLetra[r]; ok {
				r = l
			}
			a.WriteRune(r)
		}
		partes = append(partes, a.String(), b.String())
		junto.WriteString(a.String())
		quita.WriteString(b.String())
	}
	partes = append(partes, junto.String(), quita.String())
	for _, p := range partes {
		for _, q := range []string{p, sinRepetir(p)} {
			q = strings.ReplaceAll(q, "i", "l") // 1, i y l se confunden
			if malasSolas[q] {
				return true
			}
			for _, f := range malasDentro {
				if strings.Contains(q, f) {
					return true
				}
			}
		}
	}
	return false
}

var feasTextoSolas, feasTextoDentro, feasPartidas = func() (map[string]bool, []string, []string) {
	m, L, P := map[string]bool{}, []string{}, []string{}
	for k := range feasSolas {
		if !enTextoSi[k] {
			m[strings.ReplaceAll(k, "i", "l")] = true
		}
	}
	for _, k := range feasDentro {
		q := strings.ReplaceAll(k, "i", "l")
		L = append(L, q)
		if len(k) >= 7 && k != "maricon" { // "Mari con Ana" y "por no ir" no son nada malo
			P = append(P, q)
		}
	}
	return m, L, P
}()

// feoTexto es feo() para un comentario: palabra por palabra, porque pegar una frase entera inventa groserias que nadie escribio.
// Solo se pegan las que van en pedacitos (p u t a, p.u.t.a) y las parejas que forman una larga (mal parido).
func feoTexto(s string) bool {
	s = strings.ToLower(s)
	for _, p := range palabras(s) {
		if p == "coño" || p == "coños" {
			return true
		}
	}
	R := []rune(s)
	for i, r := range R { // put@, mier$a
		pegado := i > 0 && unicode.IsLetter(R[i-1]) || i+1 < len(R) && unicode.IsLetter(R[i+1])
		if r == '@' && i > 0 && unicode.IsLetter(R[i-1]) {
			R[i] = 'a'
		} else if r == '$' && pegado {
			R[i] = 's'
		} else {
			R[i] = baja(r)
		}
	}
	P := palabras(string(R))
	todo := " " + strings.Join(P, " ") + " "
	for _, f := range frasesFeas {
		if strings.Contains(todo, " "+f+" ") {
			return true
		}
	}
	mala := func(p string, solas bool, dentro []string) bool {
		var a, b strings.Builder
		for _, r := range p {
			if r < '0' || r > '9' {
				b.WriteRune(r)
			}
			if l, ok := numLetra[r]; ok {
				r = l
			}
			a.WriteRune(r)
		}
		for _, q := range []string{a.String(), b.String(), sinRepetir(a.String()), sinRepetir(b.String())} {
			q = strings.ReplaceAll(q, "i", "l")
			if solas && (feasTextoSolas[q] || feasTextoSolas[strings.TrimSuffix(q, "s")]) {
				return true
			}
			for _, f := range dentro {
				if strings.Contains(q, f) {
					return true
				}
			}
		}
		return false
	}
	corta := func(p string) bool { return utf8.RuneCountInString(p) <= 2 }
	for i, p := range P {
		if strings.TrimLeft(p, "0123456789") == "hp" && (p != "hp" || i > 0 && strings.Trim(P[i-1], "0123456789") == "") {
			continue // una moto de 15 hp
		}
		if mala(p, true, feasTextoDentro) || i > 0 && mala(P[i-1]+p, false, feasPartidas) || i > 0 && corta(P[i-1]) && corta(p) && P[i-1]+p != "eln" && mala(P[i-1]+p, true, nil) {
			return true
		}
	}
	for i := 0; i < len(P); { // letras sueltas seguidas
		k := i
		for k < len(P) && len(P[k]) == 1 {
			k++
		}
		if j := strings.Join(P[i:k], ""); k-i > 2 {
			if mala(j, true, feasTextoDentro) {
				return true
			}
			for f := range feasTextoSolas {
				if len(f) > 3 && strings.Contains(strings.ReplaceAll(j, "i", "l"), f) {
					return true
				}
			}
		}
		i = k + 1
	}
	return false
}

// sinRepetir: "puuuta" pasa a "puta".
func sinRepetir(s string) string {
	var b strings.Builder
	var u rune
	for _, r := range s {
		if r != u {
			b.WriteRune(r)
		}
		u = r
	}
	return b.String()
}
