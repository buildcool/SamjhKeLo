// Writes sitemap.xml and robots.txt after each build. Pages with "noindex" are left out.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? walk(p) : [p]; });
export default function sitemap(site, base) {
  return { name: 'sitemap', hooks: { 'astro:build:done': ({ dir }) => {
    const root = fileURLToPath(dir).replace(/\/$/, ''), home = new URL(base, site).href;
    const pages = walk(root).filter((f) => f.endsWith('/index.html') && !readFileSync(f, 'utf8').includes('content="noindex"')).map((f) => home + f.slice(root.length + 1, -'index.html'.length)).sort();
    writeFileSync(`${root}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${p}</loc></url>`).join('\n')}\n</urlset>\n`);
    writeFileSync(`${root}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${home}sitemap.xml\n`);
  } } };
}
