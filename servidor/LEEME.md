# Montelíbano a toda: ranking y despliegue

Son dos programas en la misma máquina, junto a los otros proyectos y sin tocarlos:

- **web** (Caddy): la página de entrada en `/` y el juego en `/jugar/`.
- **api** (Go, un solo archivo de 7 MB): los nicks y los puntos. Datos en el volumen `uploads`.

## Subirlo

1. Sube tu cambio a `main`: `.github/workflows/desplegar.yml` prueba, arma el juego y lo publica solo.
2. Abre `https://montelibano.fabrastudios.com/salud`. Debe decir `"ok":true`.

## Consola (en el servidor)

```
docker exec montelibano-api-1 /montelibano admin lista
docker exec montelibano-api-1 /montelibano admin oculta "Nick feo"    # muestra: lo devuelve
docker exec montelibano-api-1 /montelibano admin borra "Nick feo"
docker exec montelibano-api-1 /montelibano respaldo - > copia.json.gz  # copia sin apagar nada
```

Aportes (los de Bre-B se anotan a mano; los de Mercado Pago entran solos):

```
docker exec montelibano-api-1 /montelibano admin aportes
docker exec montelibano-api-1 /montelibano admin aporte "Tía Nena" 50000 "Bre-B 30 dic"   # "anonimo" = sin nombre
docker exec montelibano-api-1 /montelibano admin quita-aporte MTL-... "se repitió"
docker exec montelibano-api-1 /montelibano admin anonima-aporte MTL-...
```

Para volver a una copia: apaga `api`, corre `admin restaura <archivo>` con el mismo volumen y enciéndelo.
Lo que había antes queda al lado, con `.antes` en el nombre.

## Los puntos

Todo sale de `puntos.json`; ni el juego ni el jugador pueden mandar un número. Una misión suma una vez cada 24 horas.
Un reto, ronda o carrera vale completo la primera vez y muy poco después. Hay tope de 3.000 puntos al día.
Si agregas una misión al juego y olvidas ponerla ahí, `go test` falla y te dice cuál.

## Los aportes

Van por Mercado Pago, y son opcionales. Un aporte cuenta solo cuando este servidor le pregunta
por la orden que él mismo creó y Mercado Pago dice acreditado, con el monto completo. Si se devuelve o hay contracargo, se descuenta solo durante los 30 días siguientes.
La llave (`MP_ACCESS_TOKEN`) va en Parameter Store (`/proyectos-personales/montelibano/env-manual`); sin ella solo se apaga ese botón.
Aportar no da puntos, plata del juego ni ventajas. Se guarda referencia, monto, estado, fechas y nombre público; ni correo ni medio de pago.

## Lo que hay que saber

- **Trampas:** las misiones se juegan en el navegador, así que alguien que sepa puede fingir que las hizo. El orden, los
  tiempos mínimos y el tope diario lo frenan, no lo impiden. Para el resto está `oculta`.
- **Datos:** nick, puntos y fechas. Nada de correo, clave ni IP. El jugador puede borrarse solo; sigue en las copias viejas
  hasta que se reemplacen. Un nick sin puntos en 60 días queda libre.
- **Tráfico:** cada jugador nuevo baja unos 10 MB (8,4 son las voces); el que vuelve, casi nada. Mil jugadores nuevos son 10 GB.
  AWS regala 100 GB de salida al mes para toda la cuenta; después cobra cerca de 0,09 dólares por GB.
- **Base:** no es SQLite. Es un archivo propio más un diario que se escribe en disco antes de contestar, y aguanta cortes de luz.
  Cada hora y al apagar deja una copia completa en `respaldo/montelibano.json.gz` (guarda 3).
- **Licencias:** three.js r128 (MIT) y las letras (SIL OFL) van dentro del sitio, con su licencia en `/jugar/`.
