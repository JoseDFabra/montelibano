import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://montelibano.fabrastudios.com',
  output: 'static',
  trailingSlash: 'never',
  // /gracias sale como gracias.html: el servidor la sirve sin redirigir y no se pierde el ?ref= de Mercado Pago.
  build: { format: 'file' },
  // Los guiones salen siempre en archivos, para poder usar una CSP sin 'unsafe-inline' en scripts.
  vite: { build: { assetsInlineLimit: 0 } },
});
