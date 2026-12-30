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
