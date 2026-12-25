/** Every rupee shown in the app comes from here, so every sum can be tested. */

export interface Split { total: number; company: number; you: number }
const split = (total: number, company: number): Split => {
  const c = Math.round(Math.max(0, Math.min(total, company)));
  return { total: Math.round(total), company: c, you: Math.round(total) - c };
};

/** Indian number format: 225000 -> ₹2,25,000 */
export const rs = (n: number): string => {
  const s = String(Math.abs(Math.round(n)));
  const last = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return (n < 0 ? '-' : '') + '₹' + (rest ? rest + ',' : '') + last;
};

/** The company pays bills only until the yearly cover is used up. */
export const yearlyCover = (sumInsured: number, bills: number[]) => {
  let left = sumInsured;
  const each = bills.map((b) => { const p = Math.min(b, left); left -= p; return split(b, p); });
  const total = bills.reduce((a, b) => a + b, 0);
  return { ...split(total, sumInsured - left), left, each };
};

export const coPay = (bill: number, percent: number): Split => split(bill, bill * (1 - percent / 100));

/** The first `line` rupees of the year are yours. Bills are added together (yearly deductible, super top-up). */
export const deductibleYear = (bills: number[], line: number): Split => {
  const total = bills.reduce((a, b) => a + b, 0);
  return split(total, total - line);
};
/** Every bill must go above `line` by itself (plain top-up). */
export const deductibleEach = (bills: number[], line: number): Split =>
  split(bills.reduce((a, b) => a + b, 0), bills.reduce((a, b) => a + Math.max(0, b - line), 0));

/**
 * Refill of cover, as in papers A and B: it starts after the first paid claim,
 * is used when the normal cover is over, and gives at most the normal cover for one claim.
 */
export const refill = (cover: number, bills: number[], on: boolean) => {
  let left = cover; let company = 0;
  bills.forEach((b, i) => { const own = Math.min(b, left); left -= own; company += own + (on && i > 0 ? Math.min(b - own, cover) : 0); });
  return { ...split(bills.reduce((a, b) => a + b, 0), company), left };
};

/** Yearly bonus in percent of the cover, with its top limit. */
export interface BonusRule { perYear: number; max: number }
export const bonus = (cover: number, r: BonusRule, years: number): number => Math.round((cover * Math.min(r.max, r.perYear * years)) / 100);

/** One bill with a smaller limit for that treatment. */
export const capped = (bill: number, limit: number): Split => split(bill, limit);

/** Birth cover: its own waiting time in months (null = never covered) and its own small limit. */
export const maternity = (bill: number, limit: number, wait: number | null, month: number): Split => split(bill, wait !== null && month >= wait ? limit : 0);

/** Basic premium plus the add-ons picked in the bit mask. */
export const addOns = (base: number, prices: number[], mask: number): number => prices.reduce((sum, p, i) => sum + (mask & (1 << i) ? p : 0), base);

/** Yearly check-ups: the company pays for the ones booked its way. The others you pay yourself. */
export const checkUps = (used: number, price: number, booked: boolean): Split => split(used * price, booked ? used * price : 0);

/** Returning a policy in the first 30 days: the days used and the medical test are cut. */
export const freeLook = (premium: number, day: number, test: number): Split => split(premium, day <= 30 ? premium - Math.round((premium * day) / 365) - test : 0);

/** Years still to wait in the new policy. The finished years count only when you port. */
export const waitLeft = (wait: number, done: number, ported: boolean): number => Math.max(0, wait - (ported ? done : 0));

/** Grace days: 15 for monthly payment, 30 for the rest. Cover stays on only when the premium is paid in parts. */
export const grace = (mode: 'monthly' | 'part' | 'year', day: number) => {
  const days = mode === 'monthly' ? 15 : 30; const years = day <= days;
  return { days, years, bill: years && mode !== 'year' };
};

/** 90 claims of 10,000 (all paid) and 10 claims of 5 lakh, of which `big` are paid. Share paid by number and by money. */
export const claimRates = (big: number) => ({ count: 90 + big, money: ((90 * 10000 + big * 500000) / (90 * 10000 + 10 * 500000)) * 100 });
/** After 5 full years only proven fraud can be questioned. */
export const safeAfter5 = (years: number, fraud: boolean): boolean => years >= 5 && !fraud;
/** Extra premium for health. */
export const loaded = (price: number, pct: number) => ({ extra: Math.round((price * pct) / 100), total: price + Math.round((price * pct) / 100) });
/** A policy that pays a fixed 5 lakh, or one that pays the bill up to 10 lakh. */
export const fixedPay = (bill: number, fixed: boolean) => { const get = fixed ? 500000 : Math.min(bill, 1000000); return { get, pocket: Math.max(0, bill - get), extra: Math.max(0, get - bill) }; };
/** One bill, first policy, then the balance from the second. */
export const twoPolicies = (bill: number, a: number, b: number) => { const first = Math.min(bill, a); const second = Math.min(bill - first, b); return { first, second, you: bill - first - second }; };
/** Income-tax Act 2025, section 126 (old 80D), old tax system: 25,000, or 50,000 when the insured is 60 or more. */
export const tax126 = (own: number, parents: number, selfSenior: boolean, parentsSenior: boolean) => {
  const parentCap = parentsSenior ? 50000 : 25000; const o = Math.min(own, selfSenior ? 50000 : 25000); const p = Math.min(parents, parentCap);
  return { own: o, parents: p, parentCap, total: o + p };
};

/** Same total cover in two ways: one policy of 25 lakh, or 5 lakh plus a super top-up of 20 lakh above 5 lakh. */
export const twoWays = (p: { big: number; base: number; top: number }, bill: number) => {
  const one = split(bill, 2500000); const two = split(bill, Math.min(bill, 500000) + Math.min(Math.max(0, bill - 500000), 2000000));
  return { one: { ...one, price: p.big }, two: { ...two, price: p.base + p.top }, less: p.big - p.base - p.top };
};
/** How many years of a small yearly saving one loss takes away. */
export const yearsLost = (loss: number, saving: number): number => Math.ceil(loss / saving);

export interface RoomBill { limit: number; rent: number; days: number; linked: number; other: number }
/** (eligible rent / actual rent) x (room + doctor + nurse + theatre). Medicines and tests are not cut. */
export const roomRent = (b: RoomBill) => {
  const ratio = b.limit > 0 ? Math.min(1, b.limit / b.rent) : 1;
  const room = split(b.rent * b.days, b.rent * b.days * ratio);
  const linked = split(b.linked, b.linked * ratio);
  const other = split(b.other, b.other);
  return { ratio, room, linked, other, extraRoom: Math.max(0, b.rent - b.limit) * b.days,
    ...split(room.total + linked.total + other.total, room.company + linked.company + other.company) };
};

/** One shared cover, or one cover for each person. */
export const familyCover = (kind: 'floater' | 'individual', cover: number, bills: number[]): Split => {
  const total = bills.reduce((a, b) => a + b, 0);
  return split(total, kind === 'floater' ? Math.min(cover, total) : bills.reduce((a, b) => a + Math.min(b, cover), 0));
};

/** daysFromStay: negative = before admission, 0 = in hospital, positive = after discharge. */
export type BillReason = 'yes' | 'early' | 'late' | 'other';
export const beforeAfter = (daysFromStay: number, sameIllness: boolean, before: number, after: number): BillReason =>
  !sameIllness ? 'other' : daysFromStay < -before ? 'early' : daysFromStay > after ? 'late' : 'yes';

export type WaitKind = 'accident' | 'illness' | 'listed' | 'old';
export interface Waits { listed: number; old: number }
/** Is this covered after `months` of cover without a break? The first wait is 30 days, counted here as 1 month. */
export const isOpen = (kind: WaitKind, months: number, w: Waits): boolean =>
  kind === 'accident' || months >= { illness: 1, listed: w.listed, old: w.old }[kind];

/** Official definition: found, advised or treated within 36 months before the policy starts. */
export const isPreExisting = (monthsBeforePolicy: number): boolean => monthsBeforePolicy <= 36;

export type RenewalState = 'on-time' | 'grace' | 'broken';
export const renewal = (daysLate: number, monthly = false): RenewalState =>
  daysLate <= 0 ? 'on-time' : daysLate <= (monthly ? 15 : 30) ? 'grace' : 'broken';

export interface FullBill extends RoomBill { nonPayable: number; coPay: number; deductible: number; sumInsured: number }
/**
 * Whole-bill estimate. Order used: unpaid items, room cut, deductible, co-pay, yearly cover.
 * Real policies can use another order, so the page says this is an example.
 */
export const fullBill = (b: FullBill) => {
  const room = roomRent(b);
  const total = room.total + b.nonPayable;
  const afterRoom = room.company;
  const deductible = Math.min(afterRoom, b.deductible);
  const afterDeductible = afterRoom - deductible;
  const coPayCut = Math.round(afterDeductible * b.coPay / 100);
  const afterCoPay = afterDeductible - coPayCut;
  const overCover = Math.max(0, afterCoPay - b.sumInsured);
  return { ...split(total, afterCoPay - overCover),
    cuts: { nonPayable: b.nonPayable, room: room.you, deductible, coPay: coPayCut, overCover } };
};
