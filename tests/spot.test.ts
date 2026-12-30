import { describe, expect, it } from 'vitest';
import * as HELP from '../src/data/pages/help';
import * as SPOT from '../src/data/pages/spot';
import { SIDES } from '../src/data/schema';
import { LIFE_TRICKS } from '../src/data/life-tricks';
import { LIFE_SPOTS } from '../src/data/pages/life-spot';
import { TRICKS } from '../src/data/tricks';
import { face } from '../src/visuals/tricks';
import { NAMES, deva, fine, texts } from './texts';
const { ROUND, SPOTS } = SPOT; const { NUMBERS, RULES, TROUBLES, WHEN, troubleOf } = HELP;
const rupee = (s: string) => +s.replace(/[₹,]/g, '');
const paper = (id: string) => SPOTS.find((s) => s.id === id)!.lines.map((l) => rupee(l.v![0]));

describe('can you spot the trick?', () => {
  it('has enough tricks and normal situations for a round', () => { for (const SPOTS of [SPOT.SPOTS, LIFE_SPOTS]) { expect(SPOTS.filter((s) => s.trick).length).toBeGreaterThan(ROUND.tricks); expect(SPOTS.filter((s) => !s.trick).length).toBeGreaterThan(ROUND.normal); expect((ROUND.tricks + ROUND.normal) * 2).toBe(20); expect(new Set(SPOTS.map((s) => s.id)).size).toBe(SPOTS.length); } });
  it.each([...SPOTS, ...LIFE_SPOTS].map((s) => [s.id, s] as const))('%s: 4 styles, a line that shows it, and the trick to read', (_id, s) => {
    for (const [p, v] of texts(s)) fine(p, v);
    expect(deva.test(s.at[1]) && deva.test(s.at[2]) && deva.test(s.why[1]) && deva.test(s.why[2])).toBe(true);
    expect(s.show.length).toBeGreaterThan(0); expect(s.show.length).toBeLessThan(s.lines.length + 1); for (const n of s.show) expect(s.lines[n]).toBeDefined();
    if (s.trick) expect((LIFE_SPOTS.includes(s) ? LIFE_TRICKS : TRICKS).some((x) => x.id === s.go), s.go).toBe(true); else expect(s.go).toBeUndefined();
    expect(face(s.pic)).toContain('<'); if (s.look === 'paper') for (const l of s.lines) expect(l.v, s.id).toBeDefined();
  });
  it('the bills add up', () => {
    for (const id of ['other-items', 'clear-bill']) { const n = paper(id); expect(n.slice(0, -1).reduce((a, b) => a + b), id).toBe(n.at(-1)); }
    const [bill, paid, not] = paper('policy-terms'); expect(paid! + not!).toBe(bill); const loan = paper('loan-needs-policy'); expect(loan[0]! + loan[2]!).toBe(loan[3]); expect(2 * 5000).toBe(paper('clear-bill')[0]);
  });
});

describe('first-hour help and safety card', () => {
  it('page texts are in 4 styles, without names of companies or hospitals', () => { for (const [p, v] of [...texts(HELP), ...texts(SPOT)]) fine(p, v); expect(JSON.stringify([HELP.HP, TROUBLES.map((x) => x.steps), HELP.CARD, SPOTS, LIFE_SPOTS])).not.toMatch(NAMES); });
  it('steps go forward in time, and each number to call is on the card or explained', () => {
    const order = Object.keys(WHEN); const known = new Set([...NUMBERS.map((n) => n.no), '14448', '1947']);
    for (const x of TROUBLES) { const w = x.steps.map((s) => order.indexOf(s.w)); expect(w, x.id).toEqual([...w].sort((a, b) => a - b)); expect(w[0]).toBe(0); expect(x.src.length).toBeGreaterThan(0); for (const s of x.steps) { expect(face(s.pic)).toContain('<'); if (s.tel) { expect(known).toContain(s.tel); expect(s.n[0] + s.d[0]).toContain(s.tel); } if (s.go) expect(s.goN).toHaveLength(4); if (s.href) expect(s.href).toContain(s.site); } }
  });
  it('every trick leads to help that exists, or to none on purpose', () => { for (const s of SIDES) expect(troubleOf('x', s), s).toBeDefined(); expect(TRICKS.filter((x) => !troubleOf(x.id, x.help ?? x.who)).map((x) => x.id).sort()).toEqual(['loan-money', 'price-jump']); expect(RULES).toHaveLength(5); });
});
