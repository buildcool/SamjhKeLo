import { C } from '../kit';
import type { Pic } from '../../data/pages/spot';
import type { Side, T4 } from '../../data/schema';
import { AGENT } from './agent';
import { BANK } from './bank';
import { CARD } from './card';
import { COMPANY } from './company';
import { HOSPITAL } from './hospital';
import { ONLINE } from './online';
import { LIFE_SCENES } from './life';
import { STRANGER } from './stranger';
import { L, bag, bank, bill, bubble, clinic, day, go, govcard, lens, line, list, lock, mask, num, paper, phone, portrait, ring, room, rows, scales, still, tower } from './parts';

export const SCENES: Record<string, () => string> = { ...HOSPITAL, ...COMPANY, ...AGENT, ...BANK, ...ONLINE, ...CARD, ...STRANGER, ...LIFE_SCENES };
/** The whole picture of a trick. With a step it is a still picture, without bubbles if asked. */
export const picture = (x: { id: string; who: Side; hear: T4; tell: T4 }, step?: 0 | 1 | 2, bubbles = true): string => {
  const draw = () => room(x.who, `${SCENES[x.id]!()}${bubble(x.hear, false)}${bubble(x.tell, true)}`, x.who === 'online' ? line() : '');
  return step === undefined ? draw() : still(step, draw, bubbles);
};
const ICONS: Record<Side, () => string> = { hospital: clinic, company: tower, agent: () => `<g transform="scale(1.6)">${bag()}</g>`, bank: () => `<g transform="translate(0 4)">${bank()}</g>`, online: () => phone('<path d="M-12-14h24M-12-2h24M-12 10h14" stroke="#0a4fb5" stroke-width="4"/>', 58, 100), card: () => `<g transform="scale(1.2)">${govcard()}</g>`, stranger: () => `<g transform="translate(0 -12)">${mask()}</g>` };
export const icon = (s: Side): string => ICONS[s]();
/** The round pictures of the game. */
const FACES: Record<Pic, () => string> = {
  desk: () => portrait(L.desk), doctor: () => portrait(L.doctor), lady: () => portrait(L.lady),
  unknown: () => '<circle cy="-10" r="17" fill="#8f8aa6"/><path d="M-32 44c0-48 64-48 64 0z" fill="#8f8aa6"/>', phone: () => ring('#3f9b46', 34), sms: () => '<path d="M-28-22h56v38h-30l-14 14v-14h-12z" fill="#fff"/><path d="M-16-8h32M-16 4h20" stroke="#0a4fb5" stroke-width="5"/>',
  stop: () => ring(C.red, 34), nonet: () => `<g transform="scale(.72)">${phone('<path d="M-17-8c10-9 24-9 34 0M-10 1c6-5 14-5 20 0" fill="none" stroke-width="5"/><circle cy="11" r="3"/>', 62, 104)}</g><path d="M-30-30l60 60" stroke="#d01f2e" stroke-width="8"/>`,
  coin: () => `<circle r="28" fill="#ffd02e"/>${num(0, 12, '₹', 34)}`, refund: () => `<circle cx="14" r="20" fill="#ffd02e"/>${num(14, 9, '₹', 25)}<g transform="translate(-24 0) scale(-1 1)">${go(30, '#1d6b35')}</g>`,
  paper: () => paper(46, 58, `<g transform="translate(0 4)">${rows(28, -16, -5, 6, 17)}</g>`), card: () => `<g transform="scale(.92)">${govcard()}</g>`, police: () => portrait(L.police),
  bill: () => `<g transform="scale(.62)">${bill(76, 100, [['₹', 'old'], ['₹', 'old'], ['₹', 'old']])}</g>`, scales: () => `<g transform="translate(0 2) scale(1.02)">${scales()}</g>`, letter: () => '<path d="M-31-21h62v42h-62z" fill="#fff"/><path d="M-31-21L0 6l31-27" fill="none"/>',
  calendar: () => `<g transform="scale(1.25)">${day('30')}</g>`, lock: () => `<g transform="translate(0 2) scale(1.5)">${lock()}</g>`, list: () => `<g transform="scale(.6)">${list(84, 104, ['tick', 'why', 'tick'])}</g>`,
  search: () => `<g transform="scale(1.5)">${lens(16)}</g>`, hospital: () => `<g transform="scale(.8)">${clinic()}</g>`, company: () => `<g transform="scale(.7)">${tower()}</g>`, agent: () => `<g transform="scale(1.2)">${bag()}</g>`, bank: () => `<g transform="translate(0 3) scale(.72)">${bank()}</g>`,
};
export const face = (p: Pic): string => FACES[p]();
