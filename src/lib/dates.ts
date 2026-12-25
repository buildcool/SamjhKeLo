import type { T4 } from '../data/schema';
const ISO = /^\d{4}-\d{2}-\d{2}$/;
/** Adds whole days to a yyyy-mm-dd date. Works in UTC, so no time zone can shift the day. Empty text for a bad date. */
export const addDays = (iso: string, n: number): string => {
  const d = new Date(`${iso}T00:00:00Z`);
  if (!ISO.test(iso) || isNaN(+d)) return '';
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const f = (loc: string, iso: string) => new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
/** The date in the 4 styles. */
export const day4 = (iso: string): T4 => { const e = f('en-IN', iso), h = f('hi-IN', iso); return [e, h, h, e]; };
/** A date that may have only a year, or only a year and a month. */
export const when4 = (d: string): T4 => {
  if (/^\d{4}$/.test(d)) return [d, d, d, d];
  if (!/^\d{4}-\d{2}$/.test(d)) return day4(d);
  const g = (loc: string) => new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}-01T00:00:00Z`)); const e = g('en-IN'), h = g('hi-IN'); return [e, h, h, e];
};
/** All last dates that the claim page shows. */
export const claimDates = (home: string, d: { papers: number; decide: number }) => ({ papers: addDays(home, d.papers), answer: addDays(home, d.papers + d.decide) });
/** The Ombudsman opens after the company's days are over. The end is counted from the complaint, which is the safe side. */
export const ombudsmanDates = (complaint: string, d: { reply: number; year: number }) => ({ open: addDays(complaint, d.reply + 1), last: addDays(complaint, d.year) });
