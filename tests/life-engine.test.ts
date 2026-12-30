import { describe, expect, it } from 'vitest';
import { claimDays, coverNeed, monthly, paidInAll, payState, worthLater, yearsLast, moment, tank, tankYears, instalment, risingCover, earlyPart, taxSaved, BACK, paidBy, earlyMax, smartExit, twoLives, giveBack, restartCost, grow, recordShare, splitCover, backOrSave, coverPrice } from '../src/lib/life';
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

describe('the money tank', () => {
  it('without growth and price rise: 1 crore, 30 lakh loan, 5 lakh a year lasts 14 years', () => {
    expect(tankYears(10000000, 3000000, 500000, 0, 0)).toBe(14);
    expect(tank(10000000, 3000000, 500000, 0, 0).slice(0, 3)).toEqual([7000000, 6500000, 6000000]);
    expect(tank(10000000, 3000000, 500000, 0, 0)[14]).toBe(0);
  });
  it('growth equal to the price rise gives the same number of years', () => { expect(tankYears(10000000, 3000000, 500000, 6, 6)).toBe(14); });
  it('hand sum: 10 lakh, 2 lakh a year, 0% growth, 10% price rise = 2 + 2.2 + 2.42 + 2.662 = 9.282, so 4 years', () => { expect(tankYears(1000000, 0, 200000, 0, 10)).toBe(4); });
  it('a loan bigger than the cover leaves nothing', () => { expect(tank(1000000, 2000000, 100000, 6, 6)[0]).toBe(0); expect(tankYears(1000000, 2000000, 100000, 6, 6)).toBe(0); });
  it('stops at the limit', () => { expect(tankYears(100000000, 0, 100000, 6, 6)).toBe(30); });
});
describe('one policy, month by month', () => {
  it('all paid: covered, answers can be checked for 36 months', () => {
    expect(moment(1, 'paid')).toEqual({ cover: true, why: 'check', firmIn: 35 });
    expect(moment(36, 'paid')).toEqual({ cover: true, why: 'ok', firmIn: 0 });
  });
  it('late but inside the 30 days: covered, and the 3 years go on', () => { expect(moment(12, 'late')).toEqual({ cover: true, why: 'grace', firmIn: 24 }); expect(moment(40, 'late').why).toBe('ok'); });
  it('restart: no cover from month 13 to 17, then the 3 years start again and end in month 54', () => {
    expect(moment(13, 'restart').cover).toBe(false); expect(moment(17, 'restart').cover).toBe(false);
    expect(moment(18, 'restart')).toEqual({ cover: true, why: 'check', firmIn: 36 }); expect(moment(53, 'restart').why).toBe('check'); expect(moment(54, 'restart').why).toBe('ok');
  });
  it('never paid again: no cover', () => { expect(moment(12, 'never').cover).toBe(true); expect(moment(13, 'never')).toMatchObject({ cover: false, why: 'off' }); expect(moment(60, 'never').cover).toBe(false); });
});

describe('level 2 sums', () => {
  it('instalments: 0% is a plain division; with interest the parts are worth the sum again', () => {
    expect(instalment(10000000, 10, 0)).toBe(1000000);
    const p = instalment(10000000, 10, 5); let left = 10000000; for (let y = 0; y < 10; y++) left = (left - p) * 1.05;
    expect(Math.abs(left)).toBeLessThan(20); // nothing left after the last part
    expect(instalment(1050, 2, 5)).toBe(538); // 538 now, (1050 - 538) x 1.05 = 537.6 next year
  });
  it('rising cover', () => { expect([1, 5, 6, 7, 14, 15, 16, 30].map((y) => risingCover(100, y))).toEqual([100, 100, 110, 120, 190, 200, 200, 200]); });
  it('early part', () => expect(earlyPart(10000000, 25)).toEqual({ now: 2500000, later: 7500000 }));
  it('tax: 9135 at 30% with 4% cess = 2850.12', () => { expect(taxSaved(9135, 30)).toBe(2850); expect(taxSaved(200000, 30)).toBe(46800); });
  it('money back: 40 payments are the total in the paper, within rounding', () => expect(Math.abs(BACK.yearly * BACK.years - BACK.total)).toBeLessThan(40));
});

describe('sums of the level 2 pictures', () => {
  it('what was paid until a death', () => {
    expect(paidBy('yearly', 2)).toBe(18270); expect(paidBy('yearly', 20)).toBe(182700);
    expect(paidBy('stop10', 15)).toBe(135720); expect(paidBy('once', 2)).toBe(100833);
  });
  it('money before death stops at 1 crore', () => { expect(earlyMax(15000000)).toEqual({ now: 10000000, later: 5000000 }); expect(earlyMax(5000000)).toEqual({ now: 5000000, later: 0 }); });
  it('smart exit door', () => { expect([24, 25, 30, 36, 37].map((y) => smartExit(y, 12000))).toEqual([0, 300000, 360000, 432000, 0]); expect(smartExit(25, 12000, 29)).toBe(0); });
  it('two lives', () => { expect([twoLives('him', false), twoLives('her', false), twoLives('both', false), twoLives('her', true), twoLives('both', true)]).toEqual([10000000, 0, 10000000, 5000000, 15000000]); });
});

describe('sums of the expert level', () => {
  it('policy given back', () => { expect(giveBack(9135, 10)).toBe(9135 - 250 - 3500); expect(giveBack(9135, 31)).toBe(0); expect(giveBack(9135, 0)).toBe(5635); });
  it('restart: every missed premium with interest', () => { expect(restartCost(10000, 0)).toBe(10000); expect(restartCost(10000, 6)).toBe(10475); expect(restartCost(10000, 12)).toBe(Math.round(10000 * 1.0475 ** 2) + 10000); });
  it('saving every year', () => { expect(grow(1000, 1, 10)).toBe(1100); expect(grow(1000, 2, 10)).toBe(2310); });
  it('official claim record of all companies', () => { expect(recordShare()).toEqual({ byNumber: 97.82, byAmount: 96.29, paidEach: 333000, refusedEach: 563000 }); });
  it('two policies end at two ages', () => { expect([40, 51, 61].map((a) => splitCover(a, true))).toEqual([10000000, 5000000, 0]); expect(splitCover(51, false)).toBe(10000000); });
});

describe('same cover, less money', () => {
  it('gives the printed prices for 1 crore', () => { expect([20, 30, 40].map((a) => coverPrice(a as 20, 10000000))).toEqual([7047, 9135, 17889]); });
  it('works out other covers with the printed discount', () => {
    expect(coverPrice(30, 5000000)).toBe(5250); expect(coverPrice(30, 7500000)).toBe(7875);
    expect(coverPrice(30, 20000000)).toBe(16380); expect(coverPrice(40, 20000000)).toBe(33366);
  });
  it('adds 2% of the table price for half-yearly payment', () => { expect(coverPrice(30, 10000000, true)).toBe(9345); });
  it('compares money back with own saving', () => {
    expect(backOrSave(12000, 24000, 30, 0)).toEqual({ back: 720000, self: 360000, extra: 12000 });
    expect(backOrSave(12000, 24000, 30, 6).self).toBe(1005620);
  });
});
