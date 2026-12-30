import { expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { LIFE } from '../src/data/life';
import { ABOUT, LIFE_WANTS, LOST, PARTS, SHARE, TELL, WANTS, WANT_H } from '../src/data/pages/about';
import { fine, texts } from './texts';

test('about, privacy, error page and sharing: 4 complete styles', () => {
  const list = texts([ABOUT, LOST, PARTS, SHARE, TELL, WANTS, LIFE_WANTS, WANT_H]); expect(list.length).toBeGreaterThan(35);
  for (const [path, x] of list) fine(path, x);
});
test('the needs on the home page lead to pages that exist', () => {
  expect(LIFE_WANTS[0]!.d[0]).toContain(`${LIFE.length} words`); for (const w of [...WANTS, ...LIFE_WANTS]) { const p = `src/pages/${w.href.replace(/\/$/, '')}`; expect(existsSync(`${p}.astro`) || existsSync(`${p}/index.astro`), w.href).toBe(true); }
  expect(PARTS.map((p) => p.id)).toEqual(expect.arrayContaining(['privacy', 'mistake']));
});
