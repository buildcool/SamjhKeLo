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
