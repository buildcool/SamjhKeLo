import { describe, expect, it } from 'vitest';
import { beforeAfter, coPay, familyCover, fullBill, isOpen, isPreExisting, renewal, roomRent, rs, yearlyCover, deductibleEach, deductibleYear } from '../src/lib/engine';

const room = { limit: 5000, rent: 8000, days: 5, linked: 160000, other: 100000 };

describe('money format', () => {
  it.each([[0, '₹0'], [999, '₹999'], [1000, '₹1,000'], [225000, '₹2,25,000'], [11000000, '₹1,10,00,000']])('%i', (n, s) => expect(rs(n)).toBe(s));
});
describe('room rent, checked by hand', () => {
  it('8,000 room with 5,000 limit: 62.5% of 2,00,000 plus 1,00,000', () => {
    const r = roomRent(room);
    expect([r.total, r.company, r.you, r.extraRoom]).toEqual([300000, 225000, 75000, 15000]);
  });
  it('no cut at or under the limit', () => { expect(roomRent({ ...room, rent: 5000 }).you).toBe(0); expect(roomRent({ ...room, rent: 3000 }).you).toBe(0); });
  it('no limit means no cut', () => expect(roomRent({ ...room, limit: 0 }).you).toBe(0));
});
describe('other sums', () => {
  it('co-pay 20% of 5 lakh', () => expect(coPay(500000, 20).you).toBe(100000));
  it('cover runs out in the year', () => {
    const y = yearlyCover(500000, [80000, 250000, 300000]);
    expect([y.company, y.you, y.left]).toEqual([500000, 130000, 0]);
    expect(y.each[2]).toEqual({ total: 300000, company: 170000, you: 130000 });
  });
  it('family: shared 10 lakh or 3 lakh each, bills of 4 lakh', () => {
    const b = (n: number) => Array(n).fill(400000);
    expect([1, 2, 3, 4].map((n) => familyCover('floater', 1000000, b(n)).you)).toEqual([0, 0, 200000, 600000]);
    expect([1, 2, 3, 4].map((n) => familyCover('individual', 300000, b(n)).you)).toEqual([100000, 200000, 300000, 400000]);
  });
});
describe('time rules at the edges', () => {
  it('before and after hospital', () => {
    expect([-61, -60, 0, 180, 181].map((d) => beforeAfter(d, true, 60, 180))).toEqual(['early', 'yes', 'yes', 'yes', 'late']);
    expect(beforeAfter(120, true, 60, 90)).toBe('late');
    expect(beforeAfter(5, false, 60, 180)).toBe('other');
  });
  it('waiting periods', () => {
    const w = { listed: 24, old: 36 };
    expect(isOpen('accident', 0, w)).toBe(true);
    expect([0, 1].map((m) => isOpen('illness', m, w))).toEqual([false, true]);
    expect([23, 24].map((m) => isOpen('listed', m, w))).toEqual([false, true]);
    expect([35, 36].map((m) => isOpen('old', m, w))).toEqual([false, true]);
  });
  it('old illness looks back 36 months', () => expect([36, 37].map(isPreExisting)).toEqual([true, false]));
  it('grace period', () => {
    expect([0, 1, 30, 31].map((d) => renewal(d))).toEqual(['on-time', 'grace', 'grace', 'broken']);
    expect([15, 16].map((d) => renewal(d, true))).toEqual(['grace', 'broken']);
  });
});
describe('whole bill, checked by hand', () => {
  const b = { ...room, nonPayable: 10000, coPay: 20, deductible: 25000, sumInsured: 500000 };
  it('225000 - 25000 = 200000, minus 20% = 160000', () => {
    const f = fullBill(b);
    expect([f.total, f.company, f.you]).toEqual([310000, 160000, 150000]);
    expect(f.cuts).toEqual({ nonPayable: 10000, room: 75000, deductible: 25000, coPay: 40000, overCover: 0 });
  });
  it('the cuts always add up to what you pay', () => {
    for (const rent of [3000, 8000, 15000]) for (const cp of [0, 10, 30]) for (const d of [0, 50000, 900000]) for (const si of [100000, 500000]) {
      const f = fullBill({ ...b, rent, coPay: cp, deductible: d, sumInsured: si });
      expect(Object.values(f.cuts).reduce((x, y) => x + y, 0)).toBe(f.you);
      expect(f.company + f.you).toBe(f.total);
    }
  });
});

describe('start line: yearly deductible, top-up, super top-up (worked by hand)', () => {
  const L = 100000;
  it('yearly: 2 + 2 lakh, line 3 lakh: company 1 lakh; a third bill is paid in full', () => {
    expect(deductibleYear([2 * L, 2 * L], 3 * L)).toMatchObject({ company: 100000, you: 300000 });
    expect(deductibleYear([2 * L, 2 * L, 2 * L], 3 * L)).toMatchObject({ company: 300000, you: 300000 });
  });
  it('two bills of 4 lakh, line 5 lakh: top-up 0, super top-up 3 lakh', () => {
    expect(deductibleEach([4 * L, 4 * L], 5 * L).company).toBe(0);
    expect(deductibleYear([4 * L, 4 * L], 5 * L).company).toBe(300000);
  });
  it('two bills of 7 lakh: top-up 4 lakh, super top-up 9 lakh', () => {
    expect(deductibleEach([7 * L, 7 * L], 5 * L).company).toBe(400000);
    expect(deductibleYear([7 * L, 7 * L], 5 * L).company).toBe(900000);
  });
  it('lesson questions: 1.5 lakh under a 2 lakh line; one 8 lakh bill; three 3 lakh bills', () => {
    expect(deductibleYear([150000], 2 * L)).toMatchObject({ company: 0, you: 150000 });
    expect(deductibleEach([8 * L], 5 * L).company).toBe(300000);
    expect(deductibleEach([3 * L, 3 * L, 3 * L], 5 * L).company).toBe(0);
    expect(deductibleYear([3 * L, 3 * L, 3 * L], 5 * L).company).toBe(400000);
  });
  it('a bill exactly on the line pays nothing, and an even bigger line never gives a negative amount', () => {
    expect(deductibleEach([5 * L], 5 * L).company).toBe(0);
    expect(deductibleYear([L], 5 * L)).toMatchObject({ company: 0, you: L });
  });
});
