import type { T4 } from '../../data/schema';
import { C } from '../kit';
import { L, at, bank, bed, box, cash, cover, cross, day, flag, folder, go, idcard, k, lens, lock, mask, note, num, paper, pen, phone, ring, rows, scales, seal, signed, tag, them, third, tick, tower, why, word, years, you } from './parts';
const t = (...x: [string, string, string, string]): T4 => x;
const TOB = t('Tobacco', 'तंबाकू', 'तंबाकू', 'Tambaaku'), NO = t('No', 'नहीं', 'नहीं', 'Nahi'), YES = t('Yes', 'हाँ', 'हाँ', 'Haan'), OLD = t('Old', 'पुरानी', 'पुरानी', 'Purani'), NEW = t('New', 'नई', 'नई', 'Nayi');
const TERM = t('Term', 'टर्म', 'टर्म', 'Term'), SAVE = t('Saving', 'बचत', 'सेविंग', 'Saving'), FAMILY = t('For the family', 'परिवार को', 'घरवालों को', 'Gharwalon ko'), YEARLY = t('Every year', 'हर वर्ष', 'हर साल', 'Har saal'), ONCE = t('Pay once', 'एक बार', 'बस एक बार', 'Bas ek baar');
const PROOF = t('Proof', 'प्रमाण', 'सबूत', 'Saboot'), FREE = t('FREE', 'निःशुल्क', 'फ्री', 'FREE'), HELP = t('Govt help', 'सरकारी सहायता', 'सरकारी मदद', 'Sarkari madad'), FEE = t('Fee', 'शुल्क', 'चार्ज', 'Charge'), WAIT = t('3 years', '3 वर्ष', '3 साल', '3 saal');
const form = (w: number, h: number, answer = ''): string => paper(w, h, `${rows(w - 32, -h / 2 + 22, -h / 2 + 36)}${word(-w / 4 + 6, 3, TOB, 17)}${answer}${rows(w - 32, 24)}`);
/** A policy paper with a name on top. */
const plan = (w: number, h: number, n: T4, fill: string = C.ink, inside = ''): string => paper(w, h, `${word(0, -h / 2 + 28, n, 18, fill)}${inside}`);
const more = (r = 13): string => `<circle r="${r}" fill="${C.leaf}"/>${num(0, r * 0.68, '+', r * 1.9, '#fff')}`;

export const LIFE_SCENES: Record<string, () => string> = {
  'leave-it-out': () => `${them(L.agent, { face: ['smile', 'smile', 'flat'], arm: [80, 0, 0], at: [1, 0, 1] })}${third(100, L.office, { at: [0, 1, 0], face: 'flat', arm: 80 })}
${at('0', 256, 188, form(128, 116, `<rect x="16" y="-14" width="42" height="24" rx="3" fill="#ffd9d9" stroke="none"/>${word(37, 4, NO, 18, C.red)}`))}${at('0', 334, 172, pen())}
${at('1', 232, 134, `<g transform="scale(1.2)">${form(128, 118, `<rect x="16" y="-14" width="42" height="24" rx="3" fill="#ffd9d9" stroke="none"/>${word(37, 4, NO, 18, C.red)}`)}${k(4, 42, signed())}</g>${k(-64, -66, lens(20))}`)}${at('1', 344, 118, `${cover()}${k(30, -20, cross(16))}`)}
${at('2', 246, 186, `${form(128, 118, `<rect x="16" y="-14" width="42" height="24" rx="3" fill="#d9f2cf" stroke="none"/>${word(37, 4, YES, 18)}`)}${k(0, 42, signed())}${k(60, -50, tick(15))}`)}${at('2', 340, 178, pen())}
${you(L.man, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60], at: [1, 0, 1] })}${third(420, L.woman, { at: [0, 1, 0], face: 'sad' }, false)}`,

  'not-term': () => `${them(L.agent, { face: ['smile', 'sly', 'flat'], arm: [80, 60, 0] })}
${at('0', 216, 196, `<g transform="rotate(-8)" opacity=".55">${plan(80, 92, TERM, C.ink, rows(54, 6, 20))}</g>${k(24, -34, cross(13))}`)}${at('0', 316, 188, `${plan(98, 112, SAVE, C.blue, rows(68, 26, 40))}${k(2, 4, tag('₹ ₹ ₹', C.sun, 84))}`)}
${at('1', 262, 82, word(0, 0, YEARLY, 21, C.red))}${[0, 1, 2].map((i) => at('1', 204 + i * 60, 116, cash('₹', 48))).join('')}${at('1', 262, 170, word(0, 0, FAMILY, 21))}${at('1', 262, 204, `<g transform="scale(.7)">${cover()}</g>${k(44, 0, why(13))}`)}
${at('2', 206, 186, `${plan(92, 118, TERM, C.blue, `${k(0, 8, cover(), [0, 0, 0.85])}${k(0, 44, note('₹', 38))}`)}${k(42, -50, tick(13))}`)}${at('2', 318, 186, plan(92, 118, SAVE, C.ink, `${k(0, 2, cover(), [0, 0, 0.42])}${k(0, 34, cash('₹₹₹', 70))}`))}
${you(L.young, { face: ['smile', 'wow', 'talk'], arm: [0, 0, 60] })}`,

  'swap-policy': () => `${them(L.agent, { face: ['smile', 'smile', 'flat'], arm: [80, 40, 0] })}
${at('0', 210, 190, plan(90, 108, OLD, C.ink, `${k(0, 4, years(3))}${rows(58, 34)}`))}${at('0', 318, 190, `${plan(90, 108, NEW, C.blue, rows(58, 28, 40))}${k(6, 0, flag(t('NEW!', 'नई!', 'नई!', 'NAYI!'), C.sun, 82, 17))}`)}
${at('1', 206, 150, `<g transform="rotate(-14)" opacity=".5">${plan(84, 100, OLD, C.ink, k(0, 8, years(3), [0, 0, 0.92]))}</g>${k(30, -44, cross(14))}`)}${at('1', 318, 142, `${plan(108, 132, NEW, C.blue, `${k(0, 2, years(3, false))}${word(0, 40, WAIT, 18, C.red)}`)}`)}${at('1', 262, 224, `<g transform="scale(.9)">${tag('₹ +', C.red, 70)}</g>`)}
${at('2', 210, 188, `${plan(92, 112, OLD, C.ink, `${k(0, 4, years(3))}${rows(58, 34)}`)}${k(42, -48, tick(13))}`)}${at('2', 264, 188, more(15))}${at('2', 322, 188, `${plan(88, 112, NEW, C.blue, k(0, 8, cover(), [0, 0, 0.85]))}`)}
${you(L.mother, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'pay-once': () => `${them(L.banker, { face: ['smile', 'smile', 'flat'], arm: [80, 0, 0] })}
${at('0', 224, 196, `<g transform="scale(1.05)">${bank()}</g>`)}${at('0', 324, 176, `${flag(ONCE, C.sun, 116, 18)}${k(-4, 40, cash('₹', 66))}`)}
${['1', '2', '3'].map((n, i) => at('1', 194 + i * 68, 88, day(n)) + at('1', 194 + i * 68, 148, cash('₹', 52))).join('')}${at('1', 262, 204, word(0, 0, YEARLY, 23, C.red))}
${at('2', 242, 182, `${paper(128, 126, `${rows(94, -44)}<rect x="-54" y="-26" width="108" height="28" fill="#fff0a8" stroke="none"/>${num(0, -6, 'PAY TERM', 17)}${num(0, 26, '10 × ₹', 21, C.red)}${rows(94, 44)}`)}${k(56, -24, lens(20))}`)}${at('2', 340, 196, `${day('30', C.leaf)}`)}
${you(L.grandpa, { face: ['smile', 'wow', 'talk'], arm: [0, 0, 60] })}`,

  'hidden-fact': () => `${them(L.office, { face: ['flat', 'flat', 'sad'], arm: [80, 0, 0] })}
${at('0', 262, 184, `${paper(118, 122, `${rows(84, -40, -24)}${k(0, 6, cross(20))}${rows(84, 42)}`)}`)}${at('0', 344, 206, `<g transform="scale(.8)">${tower()}</g>`)}
${at('1', 214, 128, `${folder()}${k(0, 6, why(17))}${word(0, 52, PROOF, 19, C.red)}`)}${at('1', 326, 112, `<g transform="scale(1.1)">${scales()}</g>`)}${at('1', 326, 176, `${years(3, false)}${word(0, 40, WAIT, 18, C.red)}`)}
${at('2', 226, 184, `${paper(104, 122, `${word(0, -34, PROOF, 19)}${k(-32, -8, box(false, 16))}${k(-32, 14, box(false, 16))}${k(-32, 36, box(false, 16))}<path d="M-16-8h50M-16 14h50M-16 36h34" stroke="#bdb8cc" stroke-width="4"/>`)}`)}${at('2', 328, 186, `${scales()}${k(34, -36, tick(14))}`)}
${you(L.woman, { face: ['sad', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'old-policy-money': () => `${them(L.caller, { face: ['smile', 'sly', 'sad'], arm: [0, 80, 0] })}
${at('0', 252, 188, `${plan(96, 116, OLD, C.ink, rows(66, 6, 20))}${k(26, 36, seal())}`)}${at('0', 330, 172, tag('₹1,04,00,000', C.sun, 142))}
${[0, 1, 2].map((i) => at('1', 214, 84 + i * 50, `${cash('₹', 58)}${k(58, 0, word(0, 6, FEE, 17, C.red))}`)).join('')}${at('1', 344, 136, `<g opacity=".3">${cash('₹₹₹', 78)}</g>${k(0, 0, cross(18))}`)}
${at('2', 220, 184, phone(k(0, -4, ring(C.red, 22)), 72, 118))}${at('2', 322, 182, `${phone(`${k(0, -8, tower(), [0, 0, 0.55])}<path d="M-20 38h40" stroke="#bdb8cc" stroke-width="4"/>`, 72, 118)}${k(34, -52, tick(14))}`)}
${you(L.granny, { face: ['wow', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'claim-helper': () => `${them(L.helper, { face: ['smile', 'sly', 'sad'], arm: [80, 80, 0] })}
${at('0', 256, 188, `${paper(104, 116, `${rows(74, -38, -22)}${k(0, 6, cover(), [0, 0, 0.9])}${rows(74, 42)}`)}`)}${at('0', 338, 156, tag('10%', C.sun, 74))}
${at('1', 214, 104, cash('₹', 66))}${at('1', 214, 162, `${paper(96, 46, `${k(16, 6, signed())}${num(-28, 6, '₹ ?', 17, C.red)}`)}`)}${at('1', 270, 132, `<g transform="rotate(180)">${go(34, C.red)}</g>`)}${at('1', 338, 132, `${day('15')}${k(24, -24, why(12))}`)}
${at('2', 216, 186, `<g transform="scale(1.1)">${tower()}</g>${k(0, -66, flag(FREE, C.sun, 96, 16))}`)}${at('2', 276, 190, `<g transform="rotate(180)">${go(38, C.blue)}</g>`)}${at('2', 338, 186, `${paper(70, 88, rows(46, -20, -6, 8, 22))}${k(32, -38, tick(13))}`)}
${you(L.mother, { face: ['sad', 'sad', 'talk'], arm: [60, 60, 60] })}`,

  'secret-policy': () => `${them(L.helper, { face: ['smile', 'sly', 'sad'], arm: [80, 80, 0] })}
${at('0', 270, 212, bed(true, 'sad'))}${at('0', 238, 130, flag(HELP, C.sun, 152, 17))}${k(336, 180, idcard(), 1, [-126, -92], [0, 26, 1.1])}
${at('1', 222, 126, cover())}${at('1', 234, 150, cover())}${at('1', 306, 206, `<g transform="rotate(180)">${go(46, C.red)}</g>`)}${at('1', 206, 206, cash('₹₹₹', 72))}${at('1', 338, 126, `${k(0, 0, mask(), [0, 0, 1.1])}`)}
${at('2', 236, 184, `<g transform="scale(1.35)">${lock()}</g>`)}
${you(L.woman, { face: ['smile', 'sad', 'talk'], arm: [70, 0, 60] })}`,
};
