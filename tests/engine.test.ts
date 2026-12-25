import { PRICES, HURT } from '../src/data/pages/save';
import { describe, expect, it } from 'vitest';
import { beforeAfter, coPay, familyCover, fullBill, isOpen, isPreExisting, renewal, roomRent, rs, yearlyCover, deductibleEach, deductibleYear, refill, bonus, capped, maternity, addOns, freeLook, waitLeft, grace, twoWays, yearsLost, claimRates, safeAfter5, loaded, fixedPay, twoPolicies, tax126, checkUps } from '../src/lib/engine';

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

describe('refill, bonus, small limits (worked by hand)', () => {
  const B = [400000, 400000, 800000];
  it('refill on a 5 lakh cover: 4 + 4 + 5 lakh paid, 3 lakh yours', () => {
    expect(refill(500000, B.slice(0, 1), true)).toMatchObject({ company: 400000, you: 0, left: 100000 });
    expect(refill(500000, B.slice(0, 2), true)).toMatchObject({ company: 800000, you: 0, left: 0 });
    expect(refill(500000, B, true)).toMatchObject({ company: 1300000, you: 300000 });
  });
  it('no refill: only 5 lakh in the year', () => expect(refill(500000, B, false)).toMatchObject({ company: 500000, you: 1100000 }));
  it('a very big first bill is not helped by the refill', () => expect(refill(500000, [800000], true).you).toBe(300000));
  it('bonus on 10 lakh: 1 crore after 10 years at 10 times; stops at 100% and 150%', () => {
    expect(bonus(1000000, { perYear: 100, max: 1000 }, 10)).toBe(10000000);
    expect(bonus(1000000, { perYear: 50, max: 100 }, 1)).toBe(500000);
    expect(bonus(1000000, { perYear: 50, max: 100 }, 10)).toBe(1000000);
    expect(bonus(1000000, { perYear: 25, max: 150 }, 3)).toBe(750000);
    expect(bonus(1000000, { perYear: 25, max: 150 }, 10)).toBe(1500000);
  });
  it('cataract limit 40,000, bill 70,000: 30,000 yours', () => expect(capped(70000, 40000)).toMatchObject({ company: 40000, you: 30000 }));
});

describe('birth, add-ons, return, moving, grace (worked by hand)', () => {
  it('birth: own wait and own limit', () => {
    expect(maternity(80000, 50000, 9, 6)).toMatchObject({ company: 0, you: 80000 });
    expect(maternity(80000, 50000, 9, 12)).toMatchObject({ company: 50000, you: 30000 });
    expect(maternity(80000, 50000, 24, 24)).toMatchObject({ company: 50000, you: 30000 });
    expect(maternity(80000, 50000, null, 60)).toMatchObject({ company: 0, you: 80000 });
  });
  it('add-ons: 14,000 + 900 + 5,500', () => { expect(addOns(14000, [900, 5500, 700, 2400], 0)).toBe(14000); expect(addOns(14000, [900, 5500, 700, 2400], 3)).toBe(20400); });
  it('check-ups: 3 x 2,500 booked in the app, or at your own lab', () => { expect(checkUps(3, 2500, true)).toEqual({ total: 7500, company: 7500, you: 0 }); expect(checkUps(3, 2500, false)).toEqual({ total: 7500, company: 0, you: 7500 }); expect(checkUps(0, 2500, true)).toEqual({ total: 0, company: 0, you: 0 }); });
  it('return on day 10: 15,000 - 411 - 500', () => { expect(freeLook(15000, 10, 500)).toMatchObject({ company: 14089, you: 911 }); expect(freeLook(15000, 30, 500).company).toBe(13267); expect(freeLook(15000, 31, 500).company).toBe(0); });
  it('porting keeps the finished years', () => { expect(waitLeft(3, 2, true)).toBe(1); expect(waitLeft(3, 2, false)).toBe(3); expect(waitLeft(3, 4, true)).toBe(0); });
  it('grace days', () => {
    expect(grace('monthly', 15)).toEqual({ days: 15, years: true, bill: true }); expect(grace('monthly', 16).years).toBe(false);
    expect(grace('part', 30)).toEqual({ days: 30, years: true, bill: true }); expect(grace('year', 16)).toEqual({ days: 30, years: true, bill: false }); expect(grace('year', 31).years).toBe(false);
  });
});

describe('saving page (worked by hand)', () => {
  it('two policies cost less and pay the same', () => {
    expect(PRICES.map((p) => twoWays(p, 0).less)).toEqual([4824, 4169, 10870, 20630]);
    for (const b of [0, 300000, 500000, 800000, 2500000, 3000000]) { const r = twoWays(PRICES[1], b); expect(r.one.company).toBe(r.two.company); }
    expect(twoWays(PRICES[1], 3000000).two).toMatchObject({ company: 2500000, you: 500000, price: 19861 });
  });
  it('losses match the lessons', () => {
    expect(HURT.map((h) => h.loss)).toEqual([coPay(500000, 20).you, 75000, capped(150000, 100000).you]);
    expect(yearsLost(100000, 2000)).toBe(50); expect(yearsLost(75000, 10000)).toBe(8);
  });
});

describe('expert lessons (worked by hand)', () => {
  it('claims by number and by money', () => {
    expect(claimRates(5).count).toBe(95); expect(claimRates(5).money).toBeCloseTo(57.63, 1); // 34 of 59 lakh
    expect(claimRates(0).count).toBe(90); expect(claimRates(0).money).toBeCloseTo(15.25, 1); expect(claimRates(10).money).toBe(100);
  });
  it('5 years, extra premium, fixed money', () => {
    expect([safeAfter5(4, false), safeAfter5(5, false), safeAfter5(9, true)]).toEqual([false, true, false]);
    expect(loaded(15000, 25)).toEqual({ extra: 3750, total: 18750 }); expect(loaded(15000, 0).total).toBe(15000);
    expect(fixedPay(200000, true)).toEqual({ get: 500000, pocket: 0, extra: 300000 }); expect(fixedPay(800000, true).pocket).toBe(300000); expect(fixedPay(800000, false)).toEqual({ get: 800000, pocket: 0, extra: 0 });
  });
  it('two policies and tax', () => {
    expect(twoPolicies(600000, 300000, 500000)).toEqual({ first: 300000, second: 300000, you: 0 }); expect(twoPolicies(1000000, 300000, 500000).you).toBe(200000); expect(twoPolicies(250000, 300000, 500000).second).toBe(0);
    expect(tax126(20000, 40000, false, true).total).toBe(60000); expect(tax126(20000, 40000, false, false).total).toBe(45000); expect(tax126(60000, 60000, true, true).total).toBe(100000);
  });
});
