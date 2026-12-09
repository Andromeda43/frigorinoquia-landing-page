// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';

// Las páginas públicas (/, /gracias, 404) se prerenderizan y se sirven como
// assets estáticos desde Cloudflare sin invocar el Worker.
// Solo /videos/* (servido desde R2, `export const prerender = false`) corre en el Worker.
export default defineConfig({
  site: 'https://frigorinoquia.com',
  output: 'static',
  // URLs sin barra final (/desposte), igual que el canonical y el sitemap.
  trailingSlash: 'never',
  build: { format: 'file' },
  adapter: cloudflare({
    // sharp no corre en Workers: las imágenes se optimizan durante el build.
    imageService: 'compile',
    // Expone los bindings de wrangler.jsonc también en `astro dev`.
    platformProxy: { enabled: true },
  }),
  integrations: [react()],
});
