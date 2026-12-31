# Cómo colaborar

Gracias por meterle la mano al pueblo. No hace falta ser duro programando: corregir el color de una casa ya ayuda.

## Los pasos

1. Haz un **fork** de este repo y crea una rama.
2. Haz tu cambio en `fuente/` y arma el juego: `cd fuente && python3 armar.py ../juego/index.html`.
3. Corre `node repetidos.js`. Si no imprime nada, vas bien.
4. Pruébalo en el navegador (ver el [README](README.md)), y ojalá en un celular.
5. Manda el **pull request** contando qué cambiaste, con una captura si se ve en pantalla.

Los cambios los revisa Fabra Studios antes de aceptarlos, y no todos entran. Si es algo grande, abre primero un issue para no trabajar en vano.

## Por dónde empezar

- **Tu cuadra:** las casas están en `fuente/src/23-casas-*.js`, con su color, puertas, rejas y techo. El formato está en [`fuente/GUIA.md`](fuente/GUIA.md).
- **Un sitio que falta o cambió.** Vale más lo que hay hoy que lo que muestre una foto vieja.
- **Que ande mejor en celulares sencillos.**
- **Dichos y frases** del pueblo para la gente de la calle.

## Las reglas

- **Livianito.** El juego tiene que correr en un celular normal: sin texturas grandes ni archivos externos.
- **Respeto por la gente.** Nada de personas reales, apellidos, placas, teléfonos ni de quién es una casa.
- **Nada ajeno.** No copies logos, canciones, personajes, modelos ni fotos de otros. Los avisos van con letra sencilla.
- **Humor costeño sí, burla no.** Sin política, sin insultos y sin contenido sexual.
- **La plata del juego es de mentira.** Nada de pagos reales dentro del juego.
- Puedes usar inteligencia artificial, pero revisa y prueba lo que mandes.

Al mandar un cambio aceptas que quede bajo la licencia [MIT](LICENSE) del proyecto.

## Fallas de seguridad

No las publiques en un issue. Escribe a contacto@fabrastudios.com.
