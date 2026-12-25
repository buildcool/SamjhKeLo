import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

/** Reads the letter widths of the real font, so a speech bubble gets the right size while the site is built. */
const widths = (file: string): ((cp: number) => number | undefined) => {
  const f = readFileSync(`node_modules/@fontsource/mukta/files/${file}`); const t: Record<string, Buffer> = {};
  for (let i = 0; i < f.readUInt16BE(12); i++) { const o = 44 + i * 20; const at = f.readUInt32BE(o + 4), packed = f.readUInt32BE(o + 8), full = f.readUInt32BE(o + 12); const b = f.subarray(at, at + packed); t[f.toString('latin1', o, o + 4)] = packed < full ? inflateSync(b) : b; }
  const cmap = t.cmap!, hmtx = t.hmtx!, many = t.hhea!.readUInt16BE(34), em = t.head!.readUInt16BE(18);
  let sub = 0; for (let i = 0; i < cmap.readUInt16BE(2); i++) { const o = cmap.readUInt32BE(8 + i * 8); if (cmap.readUInt16BE(o) === 4) sub = o; }
  const n = cmap.readUInt16BE(sub + 6) / 2; const end = sub + 14, start = end + n * 2 + 2, delta = start + n * 2, range = delta + n * 2;
  return (cp) => {
    for (let i = 0; i < n; i++) {
      if (cp > cmap.readUInt16BE(end + i * 2)) continue;
      const s = cmap.readUInt16BE(start + i * 2); if (cp < s) return undefined;
      const r = cmap.readUInt16BE(range + i * 2), d = cmap.readUInt16BE(delta + i * 2);
      const g = r ? cmap.readUInt16BE(range + i * 2 + r + (cp - s) * 2) : (cp + d) & 0xffff;
      return g ? hmtx.readUInt16BE(Math.min(g, many - 1) * 4) / em : undefined;
    }
    return undefined;
  };
};
const latin = widths('mukta-latin-700-normal.woff'), deva = widths('mukta-devanagari-700-normal.woff');
/** Width of a text in Mukta bold. Joined Hindi letters are a little narrower than this, never wider. */
export const width = (s: string, size: number): number => [...s].reduce((a, c) => a + (latin(c.codePointAt(0)!) ?? deva(c.codePointAt(0)!) ?? 0.6), 0) * size;
/** The fewest lines that fit, cut so that the lines are about equally long. */
export const wrapText = (s: string, size: number, max: number, most = 3): string[] => {
  const w = s.split(' ');
  const cut = (limit: number) => { const out: string[] = []; let l = ''; for (const x of w) { const n = l ? `${l} ${x}` : x; if (l && width(n, size) > limit) { out.push(l); l = x; } else l = n; } return [...out, l]; };
  const lines = cut(max); if (lines.length > most) throw new Error(`too long for ${most} lines: ${s}`);
  let lo = 40, hi = max; while (hi - lo > 2) { const m = (lo + hi) / 2; const c = cut(m); if (c.length <= lines.length && c.every((x) => width(x, size) <= m + 0.5)) hi = m; else lo = m; }
  return cut(hi);
};
