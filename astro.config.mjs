import { defineConfig } from 'astro/config';

// GitHub Pages serves the site under /samajhkelo. Set SITE_BASE=/ for a custom domain.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://buildcool.github.io',
  base: process.env.SITE_BASE ?? '/samajhkelo',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
});
