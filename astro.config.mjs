import { defineConfig } from 'astro/config';
import offline from './tools/offline.mjs';
import sitemap from './tools/sitemap.mjs';

const base = process.env.SITE_BASE ?? '/SamjhKeLo';
const site = process.env.SITE_URL ?? 'https://buildcool.github.io';

// GitHub Pages serves the site under /SamjhKeLo. Set SITE_BASE=/ for a custom domain.
export default defineConfig({
  site,
  base,
  integrations: [sitemap(site, base.replace(/\/?$/, '/')), offline(base.replace(/\/?$/, '/'))],
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
});
