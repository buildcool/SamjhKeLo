import type { T4 } from '../../data/schema';
import { C } from '../kit';
import { L, at, bag, bed, bill, cash, clinic, clock, cover, cross, day, gate, go, govcard, heart, jab, k, lab, lens, lock, med, moon, num, paper, pen, phone, rows, seal, signed, sunny, tag, tent, them, third, tick, tower, why, word, you } from './parts';
const t = (...x: [string, string, string, string]): T4 => x;
const WHY = t('Why?', 'क्यों?', 'क्यों?', 'Kyun?');

export const HOSPITAL: Record<string, () => string> = {
  'free-camp': () => `${at('0', 262, 186, `<g transform="scale(1.05)">${tent()}</g>`)}${them(L.camp, { face: ['smile', 'sly', 'flat'], arm: [60, 80, 0] })}
${at('1', 216, 104, `${paper(96, 116, `${k(0, -16, heart(false))}${rows(64, 26, 40)}`)}${k(42, -50, `<circle r="17" fill="${C.red}"/>${num(0, 9, '!', 26, '#fff')}`)}`)}${at('1', 284, 104, go(30, C.red))}${at('1', 344, 98, clinic())}${at('1', 262, 204, govcard())}
${third(238, L.doctor, { at: [0, 0, 1], face: 'smile', arm: [0, 0, 60] })}${at('2', 322, 186, `${paper(82, 100, `${k(0, -14, heart(true), [0, 0, 0.85])}${rows(52, 22, 34)}`)}${k(38, -44, tick(13))}`)}
${you(L.grandpa, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'bill-grows': () => `${them(L.desk, { face: ['smile', 'sly', 'flat'], arm: [70, 60, 0] })}
${at('1', 262, 128, bill(112, 212, [['₹40,000', 'old'], ['₹1,30,000', 'big']]))}
${at('2', 262, 186, `${paper(108, 118, `${num(0, 4, '₹40,000', 21)}${rows(76, -34, 26, 40)}`)}${k(50, 48, tick(17))}`)}
${k(334, 190, cover(), 1, [-168, 0], 0)}${you(L.woman, { face: ['smile', 'sad', 'talk'], arm: [70, 0, 60] })}`,

  'pay-twice': () => `${them(L.desk, { face: ['smile', 'sly', 'flat'], arm: [70, 80, 40] })}
${at('1', 262, 72, tower())}${k(262, 134, cash('₹50,000'), 0, [-92, 26], 0)}${at('1', 220, 104, `<g transform="rotate(140)">${go(44, C.blue)}</g>`)}
${k(338, 184, cash('₹50,000'), 1, [-166, 14], 0)}${at('1', 272, 200, `<g transform="rotate(180)">${go(60, C.red)}</g>`)}
${at('2', 262, 186, `${paper(104, 120, `${num(0, -18, '₹50,000', 19)}${rows(72, -42, 2, 16)}`)}${k(22, 36, seal())}`)}
${you(L.man, { face: ['smile', 'sad', 'talk'], arm: [70, 0, 60] })}`,

  'extra-days': () => `${k(262, 218, bed(true, 'sad'), 1, 1, 0)}
${at('0', 322, 158, day('3'))}${k(322, 158, day('4'), 0, [-62, -96], 0)}${k(322, 158, day('5'), 0, [6, -96], 0)}${at('1', 184, 62, day('3', C.leaf))}
${at('1', 260, 122, cash('+₹', 46))}${at('1', 328, 122, cash('+₹', 46))}
${them(L.doctor, { face: ['smile', 'sly', 'flat'], arm: [60, 90, 50] })}
${at('2', 262, 186, `${paper(108, 116, `${word(0, -24, WHY, 22, C.red)}${rows(76, -4, 14, 32)}`)}${k(50, 34, pen())}`)}
${you(L.grandpa, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'costly-medicine': () => `${them(L.lady, { face: ['smile', 'sly', 'flat'], arm: [80, 60, 0] })}
${k(262, 192, med(), 1, 0, 0)}
${at('1', 212, 150, `${k(0, -58, clinic(), [0, 0, 0.8])}${k(0, 28, med())}${k(4, 72, tag('₹4,750', C.red, 86))}`)}
${at('1', 318, 150, `${k(0, -58, `<rect x="-34" y="-28" width="68" height="62" fill="#fff"/><path d="M-40-28h80l-6 16h-68z" fill="${C.leaf}"/><path d="M0 0v22M-11 11h22" stroke="${C.leaf}" stroke-width="7"/>`)}${k(0, 28, med())}${k(4, 72, tag('₹700', C.leaf, 86))}`)}
${at('2', 236, 186, `${paper(92, 112, `${rows(60, 6, 22, 38)}${k(0, -26, med(), [0, 0, 0.7])}`)}`)}${at('2', 322, 190, phone(`${num(0, -16, '₹ ?', 17)}${num(0, 12, '₹700', 15)}${k(0, 32, tick(9))}`))}
${you(L.man, { face: ['flat', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'unneeded-operation': () => `${them(L.doctor, { face: ['talk', 'sly', 'flat'], arm: [70, 40, 0] })}
${k(250, 186, `${paper(104, 122, k(0, -6, heart(false)))}`, 1, 0, 0)}${at('0', 324, 158, clock(11, 55, 26))}
${at('1', 262, 138, `${paper(132, 170, `${k(0, -22, heart(true), [0, 0, 1.25])}${rows(88, 44, 60)}`)}${k(46, 28, tick(20))}`)}${at('1', 172, 214, cash('₹₹', 60))}
${third(236, L.lady, { at: [0, 0, 1], face: 'flat', arm: 70 })}${at('2', 316, 194, `${paper(78, 96, k(0, -6, heart(true), [0, 0, 0.8]))}${k(18, 16, lens(20))}`)}
${you(L.woman, { face: ['sad', 'sad', 'talk'], arm: [0, 0, 50] })}`,

  'not-letting-go': () => `${gate(262, 178)}${at('0', 262, 184, lock())}
${at('1', 262, 118, `${paper(128, 130, `<path d="M0-40v52M-30-34h60M-30-34l-12 24h24zM30-34L18-10h24zM-18 14h36" fill="none" stroke="${C.blue}" stroke-width="4"/>${rows(84, 34, 48)}`)}${k(56, 52, cross(17))}`)}
${at('1', 186, 206, `${lock()}${k(16, -20, cross(13))}`)}${them(L.guard, { face: ['flat', 'flat', 'flat'], arm: [90, 90, 0] })}
${at('2', 262, 122, sunny())}
${you(L.young, { face: ['sad', 'talk', 'talk'], arm: [0, 0, 60], at: [1, 1, 1] })}`,

  'one-line-bill': () => `${them(L.desk, { face: ['smile', 'sly', 'flat'], arm: [70, 60, 0] })}
${k(262, 186, `${paper(112, 122, `${num(0, 8, '₹1,80,000', 20)}`)}`, 1, 0, 0)}
${at('1', 262, 134, `${paper(134, 204, `${num(0, -62, '₹1,80,000', 21)}${[-28, 6, 40, 74].map((y) => `${k(-38, y, why(12))}<path d="M-16 ${y}h58" stroke="#bdb8cc" stroke-width="4"/>`).join('')}`)}${k(30, 26, lens(30))}`)}
${at('2', 240, 188, `${paper(132, 126, [['₹32,000', -32], ['₹45,000', -6], ['₹18,000', 20], ['₹85,000', 46]].map(([s, y]) => `${k(-46, +y! - 5, tick(8))}${num(20, +y!, String(s), 17)}`).join(''))}`)}
${you(L.woman, { face: ['flat', 'wow', 'talk'], arm: [0, 0, 55] })}`,

  commission: () => `${them(L.doctor, { face: ['smile', 'sly', 'flat'], arm: [80, 100, 0] })}
${k(292, 188, lab(), 1, 1, 0)}${at('0', 214, 184, go(56, C.red))}
${k(292, 128, cash('₹'), 0, [-126, 6], 0)}${at('1', 232, 72, `<path d="M58 34C46-22-40-26-58 22M-58 22l-8-16M-58 22l16-6" fill="none" stroke="${C.red}" stroke-width="5"/>`)}
${at('2', 214, 194, lab('#fff', 'A'))}${at('2', 306, 194, `${lab('#eaf7e4', 'B')}${k(28, -34, tick(15))}`)}
${you(L.grandpa, { face: ['flat', 'sad', 'talk'], arm: [0, 0, 70] })}`,

  'blank-form': () => `${them(L.desk, { face: ['smile', 'sly', 'flat'], arm: [70, 80, 0] })}
${k(262, 186, `${paper(112, 126, `${rows(80, -38, -20, -2)}<path d="M-40 44h80" stroke-width="2" stroke-dasharray="5 6"/>${k(28, 24, pen())}`)}`, 1, 0, 0)}
${at('1', 262, 134, `${paper(134, 204, `${num(0, -52, '₹1,30,000', 23, C.red)}<path d="M-46-76h92M-46-30h92M-46-10h60" stroke="${C.red}" stroke-width="4"/>${k(0, 70, signed(), [0, 0, 1.4])}<path d="M-46 84h92" stroke-width="2" stroke-dasharray="5 6"/>`)}${k(64, -66, pen())}`)}
${at('2', 232, 186, `${paper(102, 126, `${num(0, -24, '₹40,000', 18)}${rows(70, -44, -8, 8)}${k(0, 38, signed())}`)}${k(48, -52, tick(14))}`)}${at('2', 326, 196, phone(`<rect x="-17" y="-24" width="34" height="42" fill="#fff" stroke-width="2"/><path d="M-10-12h20M-10-2h20M-10 8h12" stroke-width="2"/>`))}
${you(L.man, { face: ['smile', 'sad', 'talk'], arm: [70, 0, 60] })}`,

  'slow-discharge': () => `${them(L.desk, { face: ['smile', 'flat', 'flat'], arm: [50, 0, 0] })}
${k(262, 168, clock(10, 0, 40), 1, 0, 0)}${at('0', 326, 142, sunny())}
${at('1', 262, 86, clock(8, 0, 48))}${at('1', 338, 52, moon())}${at('1', 262, 186, `${tag('', C.red, 100)}${word(-6, 6, t('+1 day', '+1 दिन', '+1 दिन', '+1 din'), 18, '#fff')}`)}
${at('2', 238, 182, `${phone(`${k(0, -18, tower(), [0, 0, 0.42])}<path d="M-14 26c8-10 20-10 28 0" stroke="${C.leaf}" stroke-width="4" fill="none"/><path d="M-8 36c5-5 11-5 16 0" stroke="${C.leaf}" stroke-width="4" fill="none"/>`, 70, 118)}`)}${at('2', 322, 164, `${clock(3, 0, 27)}${word(0, 46, t('3 hours', '3 घंटे', '3 घंटे', '3 ghante'), 16)}`)}
${k(352, 238, bag(), 1, 1, 1)}${you(L.granny, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60] })}`,
};
