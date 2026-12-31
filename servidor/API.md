# API del ranking

Mismo origen que la página: `https://montelibano.fabrastudios.com/api/...`. Todo es JSON, `Cache-Control: no-store`, sin CORS.
Los errores traen `{"error":"motivo","txt":"frase lista para mostrar"}` y, si es 429, también `"seg"` (cuántos segundos esperar).

## Lo que usa la landing: `GET /api/ranking?que=semana`

Sin token. `que` puede ser `semana` (empieza el lunes, hora de Bogotá), `total` o `mision:<id>` (por ejemplo `mision:m_cartones`).

```json
{
  "que": "semana",
  "hay": 128,
  "lista": [
    { "p": 1, "n": "Ñoño Pérez", "pts": 850 },
    { "p": 2, "n": "ana_99", "pts": 700 }
  ],
  "desde": "2026-12-28"
}
```

- `hay`: cuánta gente tiene puntos en ese ranking. `lista`: los primeros 50, ya en orden. `p` puesto, `n` nick, `pts` puntos.
- `desde`: el lunes en que empezó la semana. Solo viene con `que=semana`.
- Nadie todavía: `{"que":"semana","hay":0,"lista":[],"desde":"2026-12-28"}`. Texto: "Todavía no hay nadie. Sé el primero".
- **`n` lo escribe la gente: ponerlo siempre con `textContent`, nunca con `innerHTML`.**
- Si la llamada falla o tarda, esconder el bloque; no inventar nombres. Con pedirlo una vez al abrir la página basta (límite: 120 seguidas y luego 4 por segundo por IP).

## Lo que usa el juego

El token va en `Authorization: Bearer <ficha>`. Los POST llevan `Content-Type: application/json` y máximo 1 KB.

| Llamada | Manda | Contesta |
|---|---|---|
| `GET /salud` | | `{"montelibano":1,"ok":true}` |
| `GET /api/tabla` | | `{"cosas":{"m_cartones":{"n","tipo","pts","rep","seg","pide"}},"reglas":{}}` |
| `POST /api/entrar` | `{"nick":"Ana"}` | `{"ficha","codigo":"7K3M-QX0P-9TRA","nick"}`; 400 nick malo, 409 ocupado |
| `POST /api/seguir` | `{"codigo":"..."}` | igual a entrar; 404 si no existe |
| `GET /api/yo` + token | | `{"nick","total","puesto","semana","puesto_semana","hechas":["m_cartones"]}` |
| `POST /api/punto` + token | `{"que":"m_cartones","id":"id único"}` | `{"estado":"bien","pts":100,"primera":true,"ya":false,"total":100,"puesto":12}` o `{"estado":"no","motivo","seg","falta","falta_n","total","puesto"}` |
| `GET /api/ranking?que=..&cerca=1` + token | | lo de arriba, más `"yo":true` en tu fila, `"yo":{"p","n","pts","yo"}` y, si pasas del 50, `"vecinos":[...]` |
| `POST /api/nick` + token | `{"nick":"Otro"}` | `{"ok":true,"nick"}`; una vez al día |
| `POST /api/borrar` + token | `{}` | `{"ok":true}` |

`motivo` de un punto que no se dio: `ritmo` (muy rápido), `dia` (menos de 24 horas), `tope` (tope diario), `falta` (algo va antes), los que se pueden volver a mandar; `revanchas` y `nada`, que no.

## Comentarios y me gusta

Quien tiene nick va con su `Authorization: Bearer <ficha>`. Quien no, manda `X-Quien: <id al azar de 22 a 64 letras y números>`, que inventa el navegador la primera vez y guarda; aquí solo queda su huella (sha256). El juego manda los dos si los tiene, para no contar a nadie dos veces.

| Llamada | Manda | Contesta |
|---|---|---|
| `GET /api/comentarios?antes=<id>` | | `{"gusta":12,"di":true,"hay":40,"ahora":1798700000000,"lista":[{"id":7,"n":"Ana","txt":"...","t":1798700000000,"mio":true}],"antes":7}` |
| `GET /api/comentarios?resumen=1` | | lo mismo con la lista vacía; es lo que se pide para el número |
| `POST /api/gusta` | `{"si":true}` o `{"si":false}` | `{"gusta":13,"di":true}` |
| `POST /api/comentario` + token | `{"txt":"Qué bacano"}` | `{"ok":true,"comentario":{...}}` |
| `POST /api/comentario/{id}/borrar` + token | `{}` | `{"ok":true}`; 404 si no es suyo o ya no está |
| `POST /api/comentario/{id}/reportar` | `{}` | `{"ok":true}`, también si ya lo había reportado |

- Van de a 30, del más nuevo al más viejo. `antes` en la respuesta solo viene si hay más. `t` y `ahora` en milisegundos.
- En cada fila, si aplican: `mio`, `reportado` (ya lo reporté) y `revision` (está oculto y solo lo ve quien lo escribió).
- **`n` y `txt` los escribe la gente: siempre con `textContent`.**
- El texto: de 2 a 200 letras en un renglón, solo abecedario latino y números normales. No pasan groserías, enlaces, correos, 6 dígitos o más aunque vayan separados (un año suelto no cuenta) ni repetir algo propio. 400 `texto` o 409 `repetido`.
- Límites: uno por minuto (429 `pronto`, con `seg`) y 10 al día (429 `tope`); borrar no devuelve cupo. Por IP, en memoria: 10 comentarios seguidos y luego uno por minuto; 30 me gusta y luego uno cada 30 segundos; 15 reportes y luego uno por minuto.
- Con 3 reportes de personas distintas se oculta solo. Desde una misma IP cuenta un solo reporte por comentario al día; los demás contestan `ok` igual.
- Un nick oculto no puede comentar (403 `oculto`) y sus comentarios no salen. `POST /api/borrar` se lleva también sus comentarios, su me gusta y sus reportes.
- Se guardan los 5.000 más nuevos.

## Aportes (Mercado Pago)

Aportar **no da puntos, plata del juego ni ventajas**. Este ranking va aparte del de juego. Montos siempre en pesos enteros, sin centavos.

### `GET /api/aportes?que=total|mes`

```json
{
  "activo": true, "que": "mes", "desde": "2026-12-01", "min": 5000, "max": 2000000,
  "recaudado": 185000, "aportes": 9,
  "lista": [ { "puesto": 1, "nombre": "Ñoño Pérez", "total": 60000, "veces": 2 } ],
  "anonimos": { "total": 45000, "veces": 3 }
}
```

- `activo:false`: el pago en línea está apagado (falta la llave). Esconder ese formulario y dejar la llave Bre-B; la tabla sigue sirviendo.
- `lista`: hasta 20. Los anónimos no salen ahí, pero sí suman en `recaudado` y `aportes`. Vacío: `"lista":[]`, "Todavía no hay aportes. Sé el primero".
- `desde` solo viene con `que=mes` (mes calendario, hora de Bogotá). Con token, tu fila trae `"yo":true`.
- `nombre` lo escribe la gente: solo con `textContent`.

### `POST /api/aporte`

```json
{ "monto": 20000, "mostrar": "nick", "nombre": "Ana", "aportante": "", "mayor": true, "correo": "ana@example.com" }
```

- `monto`: entero entre `min` y `max`. `mayor` debe ser `true` (casilla "Soy mayor de edad"), si no: 400 `mayor`.
- `correo`: obligatorio, lo exige Mercado Pago. No se guarda. Si está mal: 400 `correo`.
- `mostrar`: `"nick"` o `"anonimo"`. Con `anonimo` no se manda ni se guarda nombre.
- Si la persona ya tiene nick del juego, manda `Authorization: Bearer <ficha>` y no hace falta `nombre`: sale con su nick. La landing es del mismo origen, así que puede leerlo:
  `JSON.parse(localStorage.mtlrk||'{}')` trae `ficha` y `nick`. Si contesta 401 `ficha`, repetir sin ese encabezado y pidiendo nombre.
- Sin ficha y con `mostrar:"nick"`: `nombre` obligatorio, con las reglas del nick (3 a 14). 409 `ocupado` si es el nick de un jugador.
- `aportante`: la primera vez va vacío. La respuesta trae uno; guardarlo en `localStorage` y mandarlo siempre, para que los aportes de la misma persona sumen juntos. Es secreto: no mostrarlo.

Contesta 200:

```json
{ "referencia": "MTL-7K3MQX0P9TRA4B2C8D1E", "url": "https://www.mercadopago.com.co/checkout/...", "vence": "2026-12-31T05:10:00.000Z", "aportante": "..." }
```

Guardar `referencia` en `localStorage` y abrir con `location.assign(url)` (no con un `<form>`: la CSP lo bloquea). Vence en 2 horas.
Errores: 400 `monto` / `nick` / `mayor` / `json`, 401 `ficha`, 409 `ocupado`, 429 `muchos`, 502 `pago`, 503 `apagado`. Todos con `txt` listo para mostrar.

### Página `/gracias` y `GET /api/aporte/{referencia}`

Mercado Pago devuelve a `/gracias?ref=MTL-...` y le agrega sus propios datos. **Volver a esa página no significa que pagó**: hay que preguntarle al servidor.
Sacar la referencia con `/MTL-[0-9A-Z]{20}/.exec(location.search)`; si no viene, la de `localStorage`.

`GET /api/aporte/MTL-...` →

```json
{ "referencia": "MTL-...", "estado": "aprobado", "monto": 20000, "nombre": "Ana", "seg": 0 }
```

| `estado` | Qué decir |
|---|---|
| `pendiente` | "Estamos confirmando tu pago". Volver a preguntar a los `seg` segundos, hasta unos 2 minutos; después: "Si pagaste por PSE puede tardar. Apenas se confirme sale en la lista" |
| `aprobado` | Gracias |
| `rechazado` | El pago no pasó, no se cobró. Botón para intentar otra vez |
| `anulado` | El pago se devolvió |
| `vencido` | Nunca llegó el pago |
| `revision` | Algo no cuadra con el monto; escribir a Fabra Studios |

`nombre` va vacío si es anónimo. 404 `noexiste` si la referencia no es nuestra.

## Tableros de entrenamiento

La marca es lo más que alguien hizo de un ejercicio en una sola serie. Hay tabla de la semana (arranca el lunes) y global. Los ejercicios y el tope de cada uno están en `marcas.go`.

| Ruta | Manda | Contesta |
| --- | --- | --- |
| `GET /api/marcas` | | `{"lideres":{"dominadas":{"semana":{"p":1,"n":"Ana","v":20},"total":{...}}}}` |
| `GET /api/marcas?k=dominadas&que=semana` (o `total`) | | `{"hay":2,"lista":[{"p":1,"n":"Ana","v":20}],"yo":{...},"arriba":{...}}`: los 20 primeros, tu puesto y a quién te falta pasar |
| `POST /api/marca` (con ficha) | `{"k":"dominadas","n":20}` | `{"record":true,"semana":1,"total":3}`: los puestos |
