# Landing de Montelíbano a toda

- `npm install`, `npm run build`: sale en `dist/` (estática). `npm run dev` para verla mientras se cambia.
- Llave, correo, nombre y peso del juego: `src/datos.js`. Lo que contesta el servidor: `src/scripts/api.js`.
- Las capturas del juego están en `src/assets/capturas/`; Astro saca los tamaños.
- Las páginas salen como `gracias.html`, `condiciones.html`, `privacidad.html` y `404.html`. Quien las sirva debe entregar `/gracias` con `gracias.html` **sin redirigir**, para no perder el `?ref=` de Mercado Pago.
- CSP que aguanta: `default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'self'`.
