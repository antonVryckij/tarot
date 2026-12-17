// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare Pages (проєкт tarot-manara) на власному домені https://vrutska.com
const SITE = process.env.SITE_URL ?? 'https://vrutska.com';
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
