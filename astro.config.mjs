// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare Pages: https://tarot-manara.pages.dev
// Коли з'явиться власний домен — змінити SITE (або задати SITE_URL у налаштуваннях проєкту).
const SITE = process.env.SITE_URL ?? 'https://tarot-manara.pages.dev';
const BASE = process.env.BASE_PATH ?? '/';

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
