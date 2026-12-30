/** Sums for term life insurance. Every rupee shown in that part comes from here or from a price table below. */

/** Whole years the money lasts: first the loan is paid, then the family uses `yearly` each year. No interest, no price rise. */
export const yearsLast = (cover: number, loan: number, yearly: number): number => Math.max(0, Math.floor((cover - loan) / yearly));

/** Yearly price of ₹1 crore for 20 years, non-smoking man, from the official sales paper of life paper G (ages 20, 30, 40). */
export const PRICE = {
  20: { yearly: 7047, stop5: 8091, stop10: 10266, once: 75603, rising: 9345 },
  30: { yearly: 9135, stop5: 10527, stop10: 13572, once: 100833, rising: 13083 },
  40: { yearly: 17889, stop5: 20737, stop10: 26878, once: 203187, rising: 27846 },
} as const;
export type PriceAge = keyof typeof PRICE;
/** What is paid in all, for the 4 ways to pay in the same table. */
export const paidInAll = (age: PriceAge) => { const p = PRICE[age]; return { yearly: p.yearly * 20, stop5: p.stop5 * 15, stop10: p.stop10 * 10, once: p.once }; };

/** Days after the day the premium was due. Yearly, half-yearly or quarterly payment: 30 days of grace. Monthly: 15. */
export const payState = (late: number, monthly = false): 'grace' | 'revive' | 'gone' => (late <= (monthly ? 15 : 30) ? 'grace' : late <= 5 * 365 ? 'revive' : 'gone');

/** Official time limit for a death claim, in days from the day the company is told. */
export const claimDays = (check: boolean): 15 | 45 => (check ? 45 : 15);

/** What a sum of today can buy after some years, when prices rise by `rate` percent a year. */
export const worthLater = (sum: number, years: number, rate = 6): number => Math.round(sum / (1 + rate / 100) ** years);

export interface Need { yearly: number; years: number; loan: number; goals: number; savings: number; cover: number }
/** Cover that is still missing: living costs + loans + big goals, minus savings and old cover. Rounded up to ₹5 lakh. */
export const coverNeed = (n: Need) => {
  const living = n.yearly * n.years; const need = living + n.loan + n.goals; const have = n.savings + n.cover;
  return { living, need, have, gap: Math.ceil(Math.max(0, need - have) / 500000) * 500000 };
};
/** A lump sum paid as equal monthly parts, without interest. */
export const monthly = (sum: number, years: number): number => Math.round(sum / (years * 12));

/** The money tank after a death, year by year. Each year the family takes the living cost of that year, the rest grows. Both in percent. Index 0 = after the loan is paid. */
export const tank = (cover: number, loan: number, yearly: number, grow: number, rise: number, years = 30): number[] => {
  const out = [Math.max(0, cover - loan)]; let cost = yearly;
  for (let y = 1; y <= years; y++) { out.push(Math.max(0, Math.round((out[y - 1]! - cost) * (1 + grow / 100)))); cost *= 1 + rise / 100; }
  return out;
};
/** Full years the tank could pay for. */
export const tankYears = (cover: number, loan: number, yearly: number, grow: number, rise: number, max = 30): number => {
  let left = cover - loan, cost = yearly, y = 0;
  while (y < max && left >= cost) { left = (left - cost) * (1 + grow / 100); cost *= 1 + rise / 100; y++; }
  return y;
};

export type Way = 'paid' | 'late' | 'restart' | 'never';
export interface Moment { cover: boolean; why: 'ok' | 'check' | 'grace' | 'off'; /** months until the company can no longer question the answers in the form */ firmIn: number }
/** One policy with yearly payment. A payment is due in month 12. late: paid within the 30 days. restart: stopped after the 30 days, started again in month 18. never: not paid again. */
export const moment = (month: number, way: Way): Moment => {
  const start = way === 'restart' && month >= 18 ? 18 : 0; const firmIn = Math.max(0, start + 36 - month);
  if (way !== 'paid' && month === 12) return { cover: true, why: 'grace', firmIn };
  if ((way === 'never' && month > 12) || (way === 'restart' && month > 12 && month < 18)) return { cover: false, why: 'off', firmIn };
  return { cover: true, why: firmIn ? 'check' : 'ok', firmIn };
};

/** A sum paid out in equal yearly parts, the first one at once. rate in percent. The same rule as in life papers A and G: the value of all parts today equals the sum. */
export const instalment = (sum: number, years: number, rate: number): number => {
  const i = rate / 100; if (!i) return Math.round(sum / years);
  return Math.round((sum * i) / (1 - (1 + i) ** -years) / (1 + i));
};
/** Rising cover of life paper G: 100% for 5 years, then 10% of the first cover more each year, up to double from year 15. */
export const risingCover = (base: number, year: number): number => Math.round(base * (1 + Math.min(10, Math.max(0, year - 5)) / 10));
/** Money of a serious-illness cover that is cut from the life cover (life paper D: 25%). */
export const earlyPart = (cover: number, percent: number) => { const now = Math.round((cover * percent) / 100); return { now, later: cover - now }; };
/** Tax saved with the old tax way: the yearly premium counts up to the limit, times the tax rate with 4% cess. */
export const taxSaved = (premium: number, rate: number, limit = 150000): number => Math.round(Math.min(premium, limit) * (rate / 100) * 1.04);
/** Life paper F, money-back version: a 45-year-old pays this until 85 and then gets the total back. */
export const BACK = { yearly: 79409, years: 40, total: 3176369 } as const;
/** Life paper F, 35 to 85, cover 1 crore: without and with 1 crore of accident cover. */
export const ACCIDENT = { plain: 24359, with: 30581 } as const;
export type PayWay = 'yearly' | 'stop5' | 'stop10' | 'once';
const PAY_YEARS: Record<PayWay, number> = { yearly: 20, stop5: 15, stop10: 10, once: 1 };
/** What a 30-year-old has paid if the death comes in this policy year (20-year plan, price table of paper G). */
export const paidBy = (way: PayWay, year: number): number => PRICE[30][way] * Math.min(year, PAY_YEARS[way]);
/** Money before death: paper F pays at most ₹1 crore early, the rest stays for the family. */
export const earlyMax = (cover: number, max = 10000000) => { const now = Math.min(cover, max); return { now, later: cover - now }; };
/** Smart exit of paper B on a 40-year policy: open from year 25, closed in the last 4 years. Returns the premiums that come back. */
export const smartExit = (year: number, premium: number, term = 40): number => (term >= 30 && year >= 25 && year <= term - 4 ? premium * year : 0);
/** One policy with spouse option (paper A) or two policies. Cover ₹1 crore and ₹50 lakh. Money that comes to the family at that moment. */
export const twoLives = (first: 'him' | 'her' | 'both', own: boolean): number => (first === 'him' ? 10000000 : first === 'her' ? (own ? 5000000 : 0) : own ? 15000000 : 10000000);
/** Policy given back within 30 days: the premium minus the days of cover used, the stamp duty and the medical test. */
export const giveBack = (premium: number, days: number, stamp = 2000, medical = 1500): number => (days > 30 ? 0 : Math.max(0, premium - Math.round((premium * days) / 365) - stamp - medical));
/** Money to restart a stopped yearly policy, `months` after the first unpaid day: every missed premium with 9.5% interest, added half-yearly (paper G, 2024-25). */
export const restartCost = (premium: number, months: number): number => {
  let sum = 0; for (let due = 0; due <= months; due += 12) sum += premium * 1.0475 ** ((months - due) / 6);
  return Math.round(sum);
};
/** The same sum saved at the start of each year, with yearly growth in percent. */
export const grow = (yearly: number, years: number, rate: number): number => { let s = 0; for (let i = 0; i < years; i++) s = (s + yearly) * (1 + rate / 100); return Math.round(s); };
/** Individual death claims of all life insurers together, 2024-25 (IRDAI Handbook, table 14). All kinds of life policies. Amounts in crore rupees. */
export const RECORD = { claims: 1034455, paid: 1011880, refused: 17333, claimedCr: 34994.69, paidCr: 33696.84, refusedCr: 976.45 } as const;
export const recordShare = () => ({ byNumber: Math.round((RECORD.paid / RECORD.claims) * 10000) / 100, byAmount: Math.round((RECORD.paidCr / RECORD.claimedCr) * 10000) / 100, paidEach: Math.round((RECORD.paidCr * 1e7) / RECORD.paid / 1000) * 1000, refusedEach: Math.round((RECORD.refusedCr * 1e7) / RECORD.refused / 1000) * 1000 });
/** Two policies of ₹50 lakh, one until 50 and one until 60, or one of ₹1 crore until 60. Cover at an age. */
export const splitCover = (age: number, split: boolean): number => (age > 60 ? 0 : split && age > 50 ? 5000000 : 10000000);
/** Table price of ₹1 crore before the discount for a big cover (paper G, 20 years). 13% off at 20 and 30, 11% off at 40 give exactly the printed prices in PRICE. */
const TABLE = { 20: 8100, 30: 10500, 40: 20100 } as const;
/** Yearly price of paper G for another cover, worked out from the table price and the printed discount. Half-yearly payment costs 2% more. */
export const coverPrice = (age: PriceAge, cover: number, half = false): number => {
  const young = age <= 30; const off = cover >= 20000000 ? (young ? 22 : 17) : cover >= 10000000 ? (young ? 13 : 11) : 0;
  return Math.round((TABLE[age] * (cover / 10000000) * (100 - off + (half ? 2 : 0))) / 100);
};
/** Money-back plan against a plain plan with your own saving of the difference. Growth in percent. */
export const backOrSave = (plain: number, back: number, years: number, rate: number) => ({ back: back * years, self: grow(Math.max(0, back - plain), years, rate), extra: Math.max(0, back - plain) });
