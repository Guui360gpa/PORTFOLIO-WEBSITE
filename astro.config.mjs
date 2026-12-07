// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

// TODO: replace with the final production domain once it is defined.
const SITE_URL = process.env.SITE_URL ?? 'https://guilhermepaiva.dev';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap(), icon()],
  // Inline CSS to remove the render-blocking stylesheet request.
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
