import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hdoria.github.io',
  base: '/fabrica-de-software-ia',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
