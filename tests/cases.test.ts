import { describe, expect, it } from 'vitest';
import { TITLES } from '../src/content/case-titles';
import { MORE } from '../src/content/more-cases';
import { HABITS, HABIT_OF, LOST, timeline } from '../src/data/cases';
import * as PAGE from '../src/data/pages/cases';
import { PROOFS, SIDES } from '../src/data/schema';
import { TERMS } from '../src/data/terms';
import { MORE_LIFE } from '../src/content/more-life-cases';
import { LIFE_TRICKS } from '../src/data/life-tricks';
import * as LIFEPAGE from '../src/data/pages/life-cases';
import { TRICKS } from '../src/data/tricks';
import { NAMES, deva, fine, texts } from './texts';

const LINKS = ['irdai.gov.in', 'qps.nhsrcindia.org', 'ijme.in', 'f1000research.com', 'taxguru.in', 'pmc.ncbi.nlm.nih.gov', 'sansad.in', 'www.pib.gov.in', 'cag.gov.in'];
const all = timeline(TRICKS), life = timeline(LIFE_TRICKS, MORE_LIFE), both = [...TRICKS, ...LIFE_TRICKS]; const of = (id: string) => all.find((c) => c.id === id)!;

describe('the page with all real cases', () => {
  it('every case of a trick is there once, and every title belongs to a case', () => {
    const ids = (x: typeof TRICKS) => new Set(x.flatMap((y) => y.cases).filter((c) => c.kind !== 'rule').map((c) => c.id)); const old = ids(TRICKS); const more = MORE.map((c) => c.id);
    expect(new Set(more).size).toBe(more.length); expect(all.map((c) => c.id).sort()).toEqual([...new Set([...old, ...more])].sort());
    expect(life.map((c) => c.id).sort()).toEqual([...ids(LIFE_TRICKS), ...MORE_LIFE.map((c) => c.id)].sort());
    expect(Object.keys(TITLES).filter((id) => !(old.has(id) || ids(LIFE_TRICKS).has(id)) || more.includes(id))).toEqual([]);
  });
  it('the newest case is first, and no date is in the future', () => {
    for (const c of [...all, ...life]) { expect(c.d).toMatch(/^\d{4}(-\d{2}(-\d{2})?)?$/); expect(c.d <= LIFEPAGE.LIFE_CASES_CHECKED, c.id).toBe(true); }
    const y = all.map((c) => +c.d.slice(0, 4)); expect(y).toEqual([...y].sort((a, b) => b - a));
  });
  it.each([...all, ...life].map((c) => [c.id, c] as const))('%s: 4 styles, how sure, source, picture and a page that helps', (_id, c) => {
    for (const [p, v] of texts(c)) { fine(p, v); expect(deva.test(v[1]) && deva.test(v[2]), `${p}: no Hindi letters`).toBe(true); }
    expect(PROOFS).toContain(c.kind); expect(c.kind).not.toBe('rule'); expect(c.src.length).toBeGreaterThan(2); expect(c.sides.length).toBeGreaterThan(0); for (const s of c.sides) expect(SIDES).toContain(s);
    if (c.url) expect(LINKS, c.id).toContain(new URL(c.url).host);
    if (c.go.startsWith('learn/')) expect(TERMS.some((t) => t.id === c.go.slice(6)), c.go).toBe(true); else expect(both.some((t) => t.id === c.go), c.go).toBe(true);
    const [, id] = /^(.+)-[012]$/.exec(c.pic)!; expect(both.some((t) => t.id === id), c.pic).toBe(true);
    expect(c.title.every((s) => s.length < 62), c.title[0]).toBe(true);
  });
  it('the money in the chart stands in the text of the case', () => {
    const back = [...all, ...life].filter((c) => c.back); expect(back.length).toBeGreaterThan(13);
    for (const c of back) expect([`₹${c.back!.toLocaleString('en-IN')}`, ...[0, 1, 2].map((d) => `₹${(c.back! / 100000).toFixed(d)} lakh`)].some((s) => c.text[0].includes(s)), c.id).toBe(true);
    for (const id of LOST) { expect(of(id)).toBeTruthy(); expect(of(id).back).toBeUndefined(); }
  });
  it('the numbers in the two pictures and on top are the numbers of the cases', () => {
    for (const s of ['₹40,000', '₹1,30,000']) expect(of('kerala-bill').text[0]).toContain(s); for (const s of ['₹85,091', '₹86,170']) expect(of('karnataka-study').text[0]).toContain(s);
    expect(of('unfair-complaints').text[0]).toContain(PAGE.SIZE[1]!.n[0]); expect(of('scheme-action').text[0]).toContain(PAGE.SIZE[2]!.n[0]);
  });
  it('every trick has a habit that helps, and every habit has cases', () => { expect(Object.keys(HABIT_OF).sort()).toEqual(both.map((x) => x.id).sort()); for (const h of HABITS) { expect(PAGE.HABIT_TEXT[h]).toBeTruthy(); expect(all.some((c) => HABIT_OF[c.go] === h), h).toBe(true); } });
  it('page texts are in 4 styles, and no company, hospital or person is named', () => { const t = [...texts(PAGE), ...texts(LIFEPAGE)]; expect(t.length).toBeGreaterThan(50); for (const [p, v] of t) fine(p, v); expect(JSON.stringify([all, life, PAGE, LIFEPAGE])).not.toMatch(NAMES); });
});
