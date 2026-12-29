// Writes sw.js after each build, so the site works without internet. Videos stay online because of their size.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? walk(p) : [p]; });
export default function offline(base) {
  return { name: 'offline', hooks: { 'astro:build:done': ({ dir }) => {
    const root = fileURLToPath(dir).replace(/\/$/, ''); const files = walk(root).filter((f) => !/\/(video|og)\/|sw\.js$|(sitemap\.xml|robots\.txt|404\.html)$|\.woff$|latin-ext/.test(f)).sort();
    const id = createHash('sha256'); files.forEach((f) => id.update(f).update(readFileSync(f)));
    const urls = files.map((f) => base + f.slice(root.length + 1).replace(/index\.html$/, ''));
    writeFileSync(`${root}/sw.js`, `const NAME = 'skl-${id.digest('hex').slice(0, 12)}', HOME = ${JSON.stringify(base)}, FILES = ${JSON.stringify(urls)};
const get = async (c, u) => { const old = u.includes('/_astro/') && (await caches.match(u)); const r = old || (await fetch(u, { cache: 'no-cache' })); if (!r.ok) throw new Error(u); await c.put(u, r); };
self.addEventListener('install', (e) => e.waitUntil((async () => { const c = await caches.open(NAME); const list = [...FILES]; await Promise.all(Array.from({ length: 4 }, async () => { while (list.length) await get(c, list.shift()); })); await self.skipWaiting(); })()));
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('skl-') && k !== NAME) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(HOME) || /\\/(video|og)\\//.test(u.pathname)) return;
  const saved = () => caches.match(u.origin + u.pathname);
  if (u.pathname.includes('/_astro/')) return e.respondWith(saved().then((r) => r || fetch(e.request)));
  // Pages: the newest when the internet is there within 4 seconds, else the saved one.
  e.respondWith((async () => { const net = fetch(e.request); const slow = new Promise((ok) => setTimeout(ok, 4000)); try { const r = await Promise.race([net, slow]); if (r) return r; return (await saved()) || (await net); } catch { return (await saved()) || (e.request.mode === 'navigate' && (await caches.match(u.origin + HOME))) || Response.error(); } })());
});
`);
  } } };
}
