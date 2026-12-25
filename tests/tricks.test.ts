import { describe, expect, it } from 'vitest';
import * as PAGE from '../src/data/pages/tricks';
import { PROOFS, SIDES, type T4 } from '../src/data/schema';
import { TERMS } from '../src/data/terms';
import { TRICKS } from '../src/data/tricks';
import { when4 } from '../src/lib/dates';
import { SCENES, icon, picture } from '../src/visuals/tricks';

const deva = /[\u0900-\u097F]/;
const texts = (v: unknown, path = ''): [string, T4][] => Array.isArray(v) && v.length === 4 && v.every((x) => typeof x === 'string') ? [[path, v as unknown as T4]] : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => k !== 'learn').flatMap(([k, x]) => texts(x, `${path}.${k}`)) : [];
const nums = (s: string) => (s.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((x) => x.replace(/,/g, '')).sort().join(' ');
const fine = (path: string, x: T4) => {
  expect(x.every((s) => s.trim().length > 0), path).toBe(true);
  expect(deva.test(x[0]) || deva.test(x[3]), `${path}: Hindi letters in English or Hinglish`).toBe(false);
  expect(new Set(x.map(nums)).size, `${path}: numbers differ: ${x.map(nums).join(' | ')}`).toBe(1);
  for (const s of x) expect(s, path).not.toMatch(/—|…| {2}|\bbest\b/i);
};
/** News pages can name people, so they get no link. These are official papers, laws, orders and studies. */
const LINKS = ['irdai.gov.in', 'qps.nhsrcindia.org', 'ijme.in', 'f1000research.com', 'taxguru.in', 'pmc.ncbi.nlm.nih.gov', 'sansad.in', 'www.pib.gov.in', 'cag.gov.in'];

describe('tricks and scams', () => {
  it('every trick has its picture, and every picture its trick', () => { expect(Object.keys(SCENES).sort()).toEqual(TRICKS.map((x) => x.id).sort()); expect(new Set(TRICKS.map((x) => x.id)).size).toBe(TRICKS.length); });
  it.each(TRICKS.map((x) => [x.id, x] as const))('%s: 4 styles, same numbers, cases with source and date', (_id, x) => {
    for (const [p, v] of texts(x)) { fine(p, v); expect(deva.test(v[1]) && deva.test(v[2]), `${p}: no Hindi letters`).toBe(true); }
    expect(SIDES).toContain(x.who); expect(x.signs.length).toBeGreaterThan(1); expect(x.safe.length).toBeGreaterThan(1); expect(x.cases.length).toBeGreaterThan(0); expect(x.learn.length).toBeGreaterThan(0);
    for (const id of x.learn) expect(TERMS.some((t) => t.id === id), id).toBe(true);
    for (const c of x.cases) {
      expect(PROOFS).toContain(c.kind); expect(c.src.length).toBeGreaterThan(2);
      expect(c.d).toMatch(/^\d{4}(-\d{2}(-\d{2})?)?$/); if (c.kind !== 'rule') expect(c.d <= x.checked, `${c.id}: date in the future`).toBe(true);
      if (c.url) expect(LINKS, c.id).toContain(new URL(c.url).host);
    }
    expect(x.hear.every((s) => s.length < 60) && x.tell.every((s) => s.length < 60)).toBe(true);
    for (const s of [undefined, 0, 1, 2] as const) expect(picture(x, s)).not.toMatch(/undefined|NaN/);
  });
  it('a case that is used twice is the same everywhere', () => { const m = new Map<string, string>(); for (const c of TRICKS.flatMap((x) => x.cases)) { const s = JSON.stringify(c); expect(m.get(c.id) ?? s, c.id).toBe(s); m.set(c.id, s); } });
  it('page texts are in 4 styles', () => { const all = texts(PAGE); expect(all.length).toBeGreaterThan(60); for (const [p, v] of all) fine(p, v); });
  it('names no company, hospital or person', () => expect(JSON.stringify([TRICKS, PAGE])).not.toMatch(/zuno|sompo|\bergo\b|niva|bupa|\bcare (classic|health|supreme)|hdfc|star health|icici|tata aig|bajaj|acko|digit|aditya|cholamandalam|manipal|fortis|\bmax\b|apollo|medanta|artemis|khyati|kingsway|\bmr\.? [A-Z]|\bdr\.? [A-Z]/i));
  it('every group has a name, an icon and help', () => { for (const s of SIDES) { expect(PAGE.SIDE_NAME[s]).toHaveLength(4); expect(PAGE.HELP[s].length).toBeGreaterThan(2); expect(icon(s)).toContain('<'); } });
});
/** Sums that people can see in a picture. The last number is the total. */
const SUMS: Record<string, number[]> = { 'one-line-bill': [32000, 45000, 18000, 85000, 180000], 'silent-cut': [68000, 32000, 100000] };
it.each(Object.entries(SUMS))('%s: the numbers in the picture add up', (id, n) => { const p = picture(TRICKS.find((x) => x.id === id)!); for (const v of n) expect(p, `${id}: ${v}`).toContain(`₹${v.toLocaleString('en-IN')}`); expect(n.slice(0, -1).reduce((a, b) => a + b)).toBe(n.at(-1)); });
it('silent-cut: the two cuts make the missing money', () => { const p = picture(TRICKS.find((x) => x.id === 'silent-cut')!); expect(p).toContain('₹20,000'); expect(p).toContain('₹12,000'); expect(20000 + 12000).toBe(32000); });
it('dates with only a year or a month', () => { expect(when4('2019')).toEqual(['2019', '2019', '2019', '2019']); expect(when4('2026-02')[0]).toBe('February 2026'); expect(when4('2026-02')[1]).toBe('फ़रवरी 2026'); expect(when4('2026-08-19')[0]).toBe('19 August 2026'); });
