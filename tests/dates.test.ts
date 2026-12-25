import { expect, test } from 'vitest';
import { DAYS, NEWS, PLANS, TRAPS, TRAP_GROUPS } from '../src/data/pages/safe';
import { TERMS } from '../src/data/terms';
import { TRICKS } from '../src/data/tricks';
import { VISUALS } from '../src/visuals';
import { addDays, claimDates, day4, ombudsmanDates } from '../src/lib/dates';

test('dates cross months, years and leap days', () => {
  expect(addDays('2027-12-31', 1)).toBe('2028-01-01'); expect(addDays('2028-02-28', 1)).toBe('2028-02-29'); expect(addDays('2027-02-28', 1)).toBe('2027-03-01');
  for (const bad of ['', 'abc', '2027-13-01', '27-1-1']) expect(addDays(bad, 5)).toBe('');
  expect(claimDates('2027-01-31', DAYS)).toEqual({ papers: '2027-03-02', answer: '2027-03-17' });
  expect(ombudsmanDates('2027-01-31', DAYS)).toEqual({ open: '2027-03-03', last: '2028-01-31' });
  expect(day4('2026-12-23')[0]).toBe('23 December 2026'); expect(day4('2026-12-23')[1]).toMatch(/दिसंबर/);
});
test('traps, steps and rule changes point to things that exist', () => {
  for (const x of TRAPS) { expect(TRAP_GROUPS.some((g) => g.k === x.g), x.id).toBe(true); if (x.id !== 'late') expect(TERMS.some((l) => l.id === x.id), x.id).toBe(true); }
  for (const p of PLANS) for (const s of p.steps) expect(VISUALS[s.v], s.v).toBeDefined();
  expect(NEWS.map((n) => n.d)).toEqual([...NEWS.map((n) => n.d)].sort().reverse());
  const pages = ['safe/help/', ...TERMS.map((x) => `learn/${x.id}/`), ...TRICKS.map((x) => `safe/tricks/${x.id}/`)]; for (const n of NEWS) { if (n.go) expect(pages, n.h[0]).toContain(n.go); expect(new URL(n.url).protocol).toBe('https:'); }
});
