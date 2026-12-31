package main

import (
	"errors"
	"strings"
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
var feasDentro = []string{"hijueputa", "hijodeputa", "jueputa", "jodeputa", "gonorrea", "malparid", "mierda", "carepicha", "carechimba", "careverga", "carepito", "maricon", "mamaguevo", "mamahuevo", "mamaverga", "laputa", "tuputa", "elputo", "suputa", "putamadre", "putica", "putita", "hitler", "violador", "pedofil", "pornhub", "porno", "nigger", "faggot", "fuck", "malpari"}

// Groserias que solo cuentan como palabra completa (para no tumbar a Vergara, Penelope o Mondragon).
var feasSolas = map[string]bool{"puta": true, "puto": true, "putas": true, "putos": true, "hp": true, "hpta": true, "hijuep": true, "culo": true, "culos": true, "culiao": true, "pene": true, "verga": true, "vergas": true, "monda": true, "mondas": true, "picha": true, "pichas": true, "marica": true, "maricas": true, "polla": true, "cono": true, "chocha": true, "cuca": true, "tetas": true, "pajero": true, "violo": true, "nazi": true, "sexo": true, "sex": true, "xxx": true, "cabron": true, "perra": true, "zorra": true, "ptm": true, "hdp": true, "shit": true, "bitch": true, "cunt": true, "dick": true, "farc": true, "eln": true, "auc": true, "agc": true}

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

// limpiaNick deja el nick como se va a mostrar, o dice por que no sirve.
func limpiaNick(s string) (string, error) {
	if len(s) > 120 || !utf8.ValidString(s) {
		return "", errNickLetras
	}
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
	L = []rune(strings.Join(strings.FieldsFunc(string(L), func(r rune) bool { return r == ' ' || r == '\t' || r == '\u00a0' }), " "))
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
