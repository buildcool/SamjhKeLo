import type { Side, T4 } from '../../data/schema';
import { AGENT } from './agent';
import { BANK } from './bank';
import { CARD } from './card';
import { COMPANY } from './company';
import { HOSPITAL } from './hospital';
import { ONLINE } from './online';
import { STRANGER } from './stranger';
import { bag, bank, bubble, clinic, govcard, line, mask, phone, room, still, tower } from './parts';

export const SCENES: Record<string, () => string> = { ...HOSPITAL, ...COMPANY, ...AGENT, ...BANK, ...ONLINE, ...CARD, ...STRANGER };
/** The whole picture of a trick. With a step it is a still picture, without bubbles if asked. */
export const picture = (x: { id: string; who: Side; hear: T4; tell: T4 }, step?: 0 | 1 | 2, bubbles = true): string => {
  const draw = () => room(x.who, `${SCENES[x.id]!()}${bubble(x.hear, false)}${bubble(x.tell, true)}`, x.who === 'online' ? line() : '');
  return step === undefined ? draw() : still(step, draw, bubbles);
};
const ICONS: Record<Side, () => string> = { hospital: clinic, company: tower, agent: () => `<g transform="scale(1.6)">${bag()}</g>`, bank: () => `<g transform="translate(0 4)">${bank()}</g>`, online: () => phone('<path d="M-12-14h24M-12-2h24M-12 10h14" stroke="#0a4fb5" stroke-width="4"/>', 58, 100), card: () => `<g transform="scale(1.2)">${govcard()}</g>`, stranger: () => `<g transform="translate(0 -12)">${mask()}</g>` };
export const icon = (s: Side): string => ICONS[s]();
