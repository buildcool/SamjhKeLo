import { defineConfig } from 'astro/config';
import offline from './tools/offline.mjs';

const base = process.env.SITE_BASE ?? '/SamjhKeLo';

// GitHub Pages serves the site under /SamjhKeLo. Set SITE_BASE=/ for a custom domain.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://buildcool.github.io',
  base,
  integrations: [offline(base.replace(/\/?$/, '/'))],
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
});
