// Serves dist/ the way GitHub Pages does. Used by the browser tests.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
const port = Number(process.argv[2] ?? 4392), base = '/SamjhKeLo/', root = resolve('dist');
const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.jpg': 'image/jpeg' };
createServer(async (q, r) => {
  try {
    const path = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    let f = normalize(join(root, path.slice(base.length)));
    if (!path.startsWith(base) || !f.startsWith(root)) throw 0;
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    const body = await readFile(f);
    r.writeHead(200, { 'Content-Type': type[extname(f)] ?? 'application/octet-stream' }).end(body);
  } catch { r.writeHead(404).end('Not found'); }
}).listen(port, () => console.log('ready'));
