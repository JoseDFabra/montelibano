# Montelíbano a toda (beta)

El pueblo de Montelíbano, Córdoba, calle por calle, en un juego 3D de mundo abierto que corre en el navegador.

**[Jugar ahora](https://montelibano.fabrastudios.com)**

## Colabora

¿Tu cuadra está mal, falta la tienda de la esquina o encontraste un error? Haz un fork, arréglalo y manda un pull request. Todo está explicado en [CONTRIBUTING.md](CONTRIBUTING.md). Si no programas, [abre un issue](https://github.com/JoseDFabra/montelibano/issues) y cuéntanos.

## Correrlo en tu computador

Necesitas Python 3 y Node.

```bash
cd fuente
python3 armar.py ../juego/index.html
cd ../juego
python3 -m http.server 8000
```

Abre http://localhost:8000. El ranking solo aparece con el servidor prendido; el resto funciona sin él.

## Qué hay aquí

| Carpeta | Qué es |
|---|---|
| `fuente/` | El código del juego. Guía: [`fuente/GUIA.md`](fuente/GUIA.md) |
| `juego/` | Las voces, y el juego ya armado (`index.html`, que no se guarda en el repo) |
| `landing/` | La página principal, condiciones y privacidad (Astro) |
| `servidor/` | API en Go: nicks, ranking y aportes. Contrato: [`API.md`](servidor/API.md) |
| `despliegue/` | Imágenes, Caddy y Docker Compose |

Cada cambio aceptado en `main` se publica solo.

## Licencia

El código es [MIT](LICENSE). Las voces, el mapa y los nombres tienen sus propias reglas: [CREDITS.md](CREDITS.md).
