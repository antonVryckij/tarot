// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://antonvryckij.github.io/tarot/
// Коли з'явиться власний домен — змінити SITE і прибрати BASE (або задати через env).
const SITE = process.env.SITE_URL ?? 'https://antonvryckij.github.io';
const BASE = process.env.BASE_PATH ?? '/tarot';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    // Маленький CSS інлайниться в <head> — менше запитів на мобільному
    inlineStylesheets: 'auto',
  },
});
