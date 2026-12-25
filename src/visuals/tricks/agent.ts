import type { T4 } from '../../data/schema';
import { C } from '../kit';
import { L, at, bin, cash, cover, cross, day, flag, gift, go, k, lens, mask, note, num, paper, pen, phone, rows, signed, them, third, tick, tower, why, word, years, you } from './parts';
const t = (...x: [string, string, string, string]): T4 => x;
const SUGAR = t('Sugar', 'शुगर', 'शुगर', 'Sugar'), NO = t('No', 'नहीं', 'नहीं', 'Nahi'), YES = t('Yes', 'हाँ', 'हाँ', 'Haan'), FREE = t('FREE', 'मुफ़्त', 'फ्री', 'FREE'), YEARLY = t('Every year', 'हर वर्ष', 'हर साल', 'Har saal'), DAYS = t('days', 'दिन', 'दिन', 'din'), OLD = t('Old', 'पुरानी', 'पुरानी', 'Purani'), NEW = t('New', 'नई', 'नई', 'Nayi');
const TOP = t('TOP', 'टॉप', 'टॉप', 'TOP'), ROOM = t('Room', 'कमरा', 'रूम', 'Room'), COPAY = t('Co-pay', 'को-पे', 'को-पे', 'Co-pay'), WAIT = t('Waiting', 'प्रतीक्षा', 'वेटिंग', 'Waiting');
/** A form with one line about sugar. */
const form = (w: number, h: number, answer = ''): string => paper(w, h, `${rows(w - 32, -h / 2 + 22, -h / 2 + 36)}${word(-w / 4 + 2, 3, SUGAR, 18)}${answer}${rows(w - 32, 24)}`);

/** A list on a phone. The first line is yellow. */
const ranks = (w: number): string => [0, 1, 2].map((i) => `<g transform="translate(0 ${-30 + i * 34})"><rect x="${-w / 2}" y="-13" width="${w}" height="26" rx="5" fill="${i ? '#fff' : C.sun}"/>${num(-w / 2 + 13, 7, String(i + 1), 18)}<path d="M${-w / 2 + 27} 0h${w - 38}" stroke="#a9a4ba" stroke-width="4"/></g>`).join('');

export const AGENT: Record<string, () => string> = {
  'not-written': () => `${them(L.agent, { face: ['smile', 'smile', 'flat'], arm: [80, 0, 0], at: [1, 0, 1] })}${third(100, L.office, { at: [0, 1, 0], face: 'flat', arm: 80 })}
${at('0', 256, 188, form(118, 116, `<path d="M8 0h40" stroke="${C.red}" stroke-width="3" stroke-dasharray="6 5"/>`))}${at('0', 326, 172, pen())}
${at('1', 262, 138, `<g transform="scale(1.35)">${form(118, 124, `<rect x="4" y="-14" width="46" height="24" rx="3" fill="#ffd9d9" stroke="none"/>${word(27, 4, NO, 19, C.red)}`)}${k(4, 44, signed())}</g>${k(78, -76, cross(20))}`)}
${at('2', 246, 186, `${form(118, 118, `<rect x="4" y="-14" width="46" height="24" rx="3" fill="#d9f2cf" stroke="none"/>${word(27, 4, YES, 19)}`)}${k(0, 42, signed())}${k(56, -50, tick(15))}`)}${at('2', 336, 178, pen())}
${you(L.grandpa, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'wrong-selling': () => `${them(L.agent, { face: ['smile', 'smile', 'flat'], arm: [80, 0, 0] })}
${at('0', 256, 200, `<g transform="scale(1.35)">${gift()}</g>`)}${at('0', 322, 164, `<g transform="rotate(-10)">${flag(FREE, C.sun, 92, 18)}</g>`)}
${['1', '2', '3'].map((n, i) => at('1', 194 + i * 68, 84, day(n)) + at('1', 194 + i * 68, 142, cash('₹', 52))).join('')}${at('1', 262, 200, word(0, 0, YEARLY, 23, C.red))}
${at('2', 236, 186, `${paper(108, 118, rows(76, -36, -20, -4, 12, 28))}${k(8, 0, lens(24))}`)}${at('2', 334, 176, `${day('30', C.leaf)}${word(0, 48, DAYS, 17)}`)}
${you(L.woman, { face: ['smile', 'wow', 'talk'], arm: [0, 0, 60] })}`,

  'top-list': () => `${them(L.agent, { face: ['smile', 'sly', 'flat'], arm: [80, 60, 0] })}
${at('0', 262, 182, phone(ranks(74), 92, 150))}${at('0', 322, 122, `<g transform="rotate(8)">${flag(TOP, C.sun, 78, 19)}</g>`)}
${at('1', 262, 150, phone(ranks(82), 100, 164))}${at('1', 184, 120, `<g transform="rotate(180)">${go(44, C.leaf)}</g>`)}${at('1', 184, 88, note('₹', 46))}
${[0, 1].map((i) => at('1', 344, 82 + i * 84, `<g transform="scale(.66)">${tower()}</g>${k(20, -26, why(13))}`)).join('')}
${at('2', 262, 182, paper(128, 138, [ROOM, COPAY, WAIT].map((x, i) => `<g transform="translate(-44 ${-34 + i * 38})">${tick(11)}</g>${word(16, -28 + i * 38, x, 18)}`).join('')))}${at('2', 340, 176, lens(20))}
${you(L.young, { face: ['smile', 'flat', 'talk'], arm: [60, 0, 60] })}`,

  'leave-old': () => `${them(L.agent, { face: ['smile', 'smile', 'flat'], arm: [80, 40, 0] })}
${at('0', 212, 190, paper(92, 108, `${word(0, -22, OLD, 18)}${k(0, 6, years(3))}${rows(60, 34)}`))}${at('0', 320, 190, `${paper(92, 108, `${word(0, -22, NEW, 18, C.blue)}${rows(60, 28, 40)}`)}${k(4, 4, flag(t('₹ low', '₹ कम', '₹ कम', '₹ kam'), C.sun, 84, 17))}`)}
${at('1', 210, 128, `<g transform="rotate(-14)">${paper(80, 96, `${word(0, -18, OLD, 16)}${k(0, 8, years(3), [0, 0, 0.9])}`)}</g>`)}${at('1', 214, 200, `<g transform="scale(1.5)">${bin()}</g>`)}${at('1', 322, 142, paper(100, 128, `${word(0, -30, NEW, 20, C.blue)}${k(0, 4, years(3, false))}${rows(66, 34)}`))}
${at('2', 208, 190, paper(84, 104, `${word(0, -20, OLD, 17)}${rows(56, 2, 18, 34)}`))}${at('2', 264, 190, go(30, C.blue))}${at('2', 326, 190, `${paper(96, 108, `${word(0, -22, NEW, 18, C.blue)}${k(0, 6, years(3))}${rows(60, 34)}`)}${k(44, -46, tick(14))}`)}
${you(L.mother, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'cash-agent': () => `${them(L.agent, { face: ['smile', 'sly', 'sad'], arm: [80, 70, 0], at: [1, [-34, 0], 1] })}
${at('1', 262, 146, phone(`${k(0, -8, mask(), [0, 0, 0.72])}<path d="M-20 46h40" stroke="#bdb8cc" stroke-width="4"/>`, 86, 146))}${at('1', 346, 104, `${cover()}${k(26, 18, cross(16))}`)}
${at('2', 214, 184, `<g transform="scale(1.15)">${tower()}</g>`)}${at('2', 268, 184, `<g transform="rotate(180)">${go(34, C.blue)}</g>`)}${at('2', 328, 184, `${phone(`${num(0, 0, '₹', 26)}`)}${k(26, -46, tick(14))}`)}
${k(330, 190, cash('₹', 66), 1, [-216, -2], 0)}${you(L.granny, { face: ['smile', 'sad', 'talk'], arm: [70, 0, 60] })}`,
};
