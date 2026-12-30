import { expect, it } from 'vitest';
import { claimDays, coverNeed, monthly, paidInAll, payState, worthLater, yearsLast } from '../src/lib/life';
it('years the money lasts', () => { expect(yearsLast(10000000, 3000000, 500000)).toBe(14); expect(yearsLast(2500000, 3000000, 500000)).toBe(0); expect(yearsLast(10000000, 0, 500000)).toBe(20); });
it('paid in all, worked by hand from the price table', () => { expect(paidInAll(30)).toEqual({ yearly: 182700, stop5: 157905, stop10: 135720, once: 100833 }); expect(paidInAll(20).yearly).toBe(140940); expect(paidInAll(40).yearly).toBe(357780); });
it('missed payment', () => { expect(payState(30)).toBe('grace'); expect(payState(31)).toBe('revive'); expect(payState(16, true)).toBe('revive'); expect(payState(15, true)).toBe('grace'); expect(payState(1826)).toBe('gone'); });
it('claim days', () => { expect(claimDays(false)).toBe(15); expect(claimDays(true)).toBe(45); });
it('worth later', () => { expect(worthLater(3176369, 40)).toBe(308814); expect(worthLater(10000000, 0)).toBe(10000000); });
it('missing cover', () => {
  expect(coverNeed({ yearly: 480000, years: 20, loan: 3000000, goals: 2500000, savings: 800000, cover: 0 })).toEqual({ living: 9600000, need: 15100000, have: 800000, gap: 14500000 });
  expect(coverNeed({ yearly: 100000, years: 1, loan: 0, goals: 0, savings: 500000, cover: 0 }).gap).toBe(0);
});
it('monthly parts', () => { expect(monthly(10000000, 10)).toBe(83333); expect(monthly(6000000, 10)).toBe(50000); });
