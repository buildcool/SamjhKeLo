import type { T4 } from '../../data/schema';
import { C } from '../kit';
import { L, at, bank, box, cash, clinic, cover, cross, day, go, k, lens, num, paper, pen, phone, rope, rows, scales, scissors, them, tick, tower, word, you } from './parts';
const t = (...x: [string, string, string, string]): T4 => x;
const LOAN = t('Loan', 'ऋण', 'लोन', 'Loan'), POLICY = t('Policy', 'पॉलिसी', 'पॉलिसी', 'Policy'), YES = t('Yes', 'हाँ', 'हाँ', 'Haan'), NO = t('No', 'नहीं', 'ना', 'Na'), DAYS = t('days', 'दिन', 'दिन', 'din');
const loan = (): string => `${cash('₹₹₹', 76)}${word(0, 40, LOAN, 17)}`;

export const BANK: Record<string, () => string> = {
  'no-loan': () => `${them(L.banker, { face: ['smile', 'flat', 'flat'], arm: [70, 0, 0] })}
${at('0', 210, 184, loan())}${at('0', 314, 184, cover())}${at('0', 262, 166, rope(186))}
${at('1', 262, 78, paper(112, 124, `<g transform="translate(0 -14)">${scales()}</g>${rows(76, 28, 42)}`))}${at('1', 210, 190, loan())}${at('1', 314, 190, cover())}${at('1', 262, 172, `${rope(186)}${cross(17)}`)}
${at('2', 324, 184, `${loan()}${k(40, -22, tick(14))}`)}${at('2', 194, 184, cover())}${at('2', 258, 176, `<g transform="scale(1.1)">${scissors()}</g>`)}
${you(L.young, { face: ['smile', 'flat', 'talk'], arm: [0, 0, 60] })}`,

  'like-fd': () => `${them(L.banker, { face: ['smile', 'smile', 'flat'], arm: [80, 0, 0] })}
${at('0', 262, 186, `<rect x="-46" y="-54" width="92" height="108" rx="6" fill="#d9f2cf"/><path d="M-34-54v108" stroke-width="2"/>${num(6, 2, 'FD', 34, '#1e6b33')}${rows(56, 26)}`)}
${at('1', 262, 82, paper(132, 136, `${num(0, -34, 'FD', 22, '#6d6880')}<path d="M-20-41h40" stroke="${C.red}" stroke-width="4"/>${word(0, 6, POLICY, 25, C.red)}${rows(92, 26, 42)}`))}${['1', '2', '3'].map((n, i) => at('1', 202 + i * 60, 188, `<g transform="scale(.82)">${day(n)}</g>`) + at('1', 202 + i * 60, 228, `<g transform="scale(.7)">${cash('₹', 52)}</g>`)).join('')}
${at('2', 236, 186, `${paper(116, 118, `${word(0, -26, t('Policy?', 'पॉलिसी?', 'पॉलिसी?', 'Policy?'), 19)}${k(-36, 4, box(true))}${word(8, 10, YES, 17)}${k(-36, 34, box(false))}${word(8, 40, NO, 17)}`)}`)}${at('2', 286, 196, pen())}${at('2', 340, 170, `${day('30', C.leaf)}${word(0, 48, DAYS, 17)}`)}
${you(L.grandpa, { face: ['smile', 'wow', 'talk'], arm: [0, 0, 60] })}`,

  'without-asking': () => `${at('0', 100, 194, phone(`${num(0, -14, '-₹2,000', 18, C.red)}<path d="M-26 6h52M-26 20h34" stroke="#bdb8cc" stroke-width="4"/>`, 92, 126))}${them(L.banker, { face: ['flat', 'smile', 'flat'], arm: [0, 60, 40], at: [0, 1, 1] })}
${at('1', 262, 128, paper(150, 176, `${rows(116, -64, -48, -32, -16)}${rows(116, 40, 56)}${k(-46, 12, box(true))}<path d="M-28 12h72" stroke="#bdb8cc" stroke-width="4"/>`))}${at('1', 226, 142, lens(33))}
${at('2', 224, 186, `${paper(96, 112, `${rows(66, -34, -18)}${k(-20, 8, box(false))}<path d="M-4 8h34" stroke="#bdb8cc" stroke-width="4"/>${rows(66, 34)}`)}${k(42, -46, cross(14))}`)}${at('2', 324, 176, cash('₹2,000', 84))}${at('2', 322, 212, go(70, C.blue))}
${you(L.woman, { face: ['wow', 'flat', 'talk'], arm: [0, 0, 60] })}`,

  'loan-money': () => `${them(L.banker, { face: ['flat', 'flat', 'flat'], arm: [60, 0, 0] })}
${at('0', 214, 200, `<g transform="scale(.95)">${bank()}</g>`)}${k(318, 190, cash('₹', 70), 1, [-104, -30], 0)}${at('0', 272, 190, `<g transform="rotate(180)">${go(30, C.red)}</g>`)}
${at('1', 214, 58, tower())}${at('1', 214, 122, `<g transform="rotate(90)">${go(28, C.blue)}</g>`)}${at('1', 214, 214, `<g transform="scale(.9)">${bank()}</g>`)}${at('1', 316, 178, `<path d="M-44 0h72" stroke-dasharray="9 8" stroke-width="5" stroke="#8f8aa3"/>${cross(17)}`)}
${at('2', 200, 184, `<g transform="scale(1.1)">${tower()}</g>`)}${at('2', 257, 166, `${go(42, C.blue)}${k(-2, 30, cash('₹', 46), [0, 0, 0.8])}`)}${at('2', 334, 184, `<g transform="scale(1.05)">${clinic()}</g>${k(40, -44, tick(15))}`)}
${you(L.man, { face: ['sad', 'sad', 'talk'], arm: [0, 0, 60] })}`,
};
