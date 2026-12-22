import { defineConfig } from 'astro/config';

// GitHub Pages serves the site under /SamjhKeLo. Set SITE_BASE=/ for a custom domain.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://buildcool.github.io',
  base: process.env.SITE_BASE ?? '/SamjhKeLo',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
});
