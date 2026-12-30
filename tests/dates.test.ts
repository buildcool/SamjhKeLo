import { expect, test } from 'vitest';
import { LDAYS, LNEWS, LPLANS, LTRAPS, LTRAP_GROUPS } from '../src/data/pages/life-safe';
import { LIFE } from '../src/data/life';
import { DAYS, NEWS, PLANS, TRAPS, TRAP_GROUPS } from '../src/data/pages/safe';
import { TERMS } from '../src/data/terms';
import { TRICKS } from '../src/data/tricks';
import { VISUALS } from '../src/visuals';
import { addDays, day4 } from '../src/lib/dates';

test('dates cross months, years and leap days', () => {
  expect(addDays('2027-12-31', 1)).toBe('2028-01-01'); expect(addDays('2028-02-28', 1)).toBe('2028-02-29'); expect(addDays('2027-02-28', 1)).toBe('2027-03-01');
  for (const bad of ['', 'abc', '2027-13-01', '27-1-1']) expect(addDays(bad, 5)).toBe('');
  expect([DAYS.papers, DAYS.papers + DAYS.decide].map((n) => addDays('2027-01-31', n))).toEqual(['2027-03-02', '2027-03-17']);
  expect([DAYS.reply + 1, DAYS.year].map((n) => addDays('2027-01-31', n))).toEqual(['2027-03-03', '2028-01-31']);
  expect(day4('2026-12-23')[0]).toBe('23 December 2026'); expect(day4('2026-12-23')[1]).toMatch(/दिसंबर/);
});
test('traps, steps and rule changes point to things that exist', () => {
  for (const x of TRAPS) { expect(TRAP_GROUPS.some((g) => g.k === x.g), x.id).toBe(true); if (x.id !== 'late') expect(TERMS.some((l) => l.id === x.id), x.id).toBe(true); }
  for (const p of PLANS) for (const s of p.steps) expect(VISUALS[s.v], s.v).toBeDefined();
  expect(NEWS.map((n) => n.d)).toEqual([...NEWS.map((n) => n.d)].sort().reverse());
  const pages = ['safe/help/', ...TERMS.map((x) => `learn/${x.id}/`), ...TRICKS.map((x) => `safe/tricks/${x.id}/`)]; for (const n of NEWS) { if (n.go) expect(pages, n.h[0]).toContain(n.go); expect(new URL(n.url).protocol).toBe('https:'); }
});
test('life traps, claim steps and rule changes point to things that exist', () => {
  const life = LIFE.map((x) => `life/learn/${x.id}/`), pages = ['life/safe/claim/', ...life, ...TRICKS.map((x) => `safe/tricks/${x.id}/`)];
  for (const x of LTRAPS) { expect(LTRAP_GROUPS.some((g) => g.k === x.g), x.id).toBe(true); expect(life).toContain(`life/learn/${x.id}/`); }
  for (const p of LPLANS) for (const s of p.steps) { expect(VISUALS[s.v], s.v).toBeDefined(); if (s.go) expect(life).toContain(s.go); }
  expect(LNEWS.map((n) => n.d)).toEqual([...LNEWS.map((n) => n.d)].sort().reverse());
  for (const n of LNEWS) { if (n.go) expect(pages, n.h[0]).toContain(n.go); expect(new URL(n.url).protocol).toBe('https:'); }
});
test('last dates for a death claim, worked out by hand', () => {
  expect([LDAYS.pay, LDAYS.check, LDAYS.reply, LDAYS.ombud].map((n) => addDays('2026-12-30', n))).toEqual(['2027-01-14', '2027-02-13', '2027-01-13', '2027-01-30']);
});
