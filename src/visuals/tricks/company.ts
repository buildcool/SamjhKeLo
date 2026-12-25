import type { T4 } from '../../data/schema';
import { C } from '../kit';
import { L, at, bag, bed, bill, cash, climb, clinic, clock, cover, cross, day, drip, folder, go, heart, house, k, lens, list, lock, num, paper, pen, phone, rows, scissors, seal, signed, snap, tag, them, third, tick, tower, why, word, you } from './parts';
const t = (...x: [string, string, string, string]): T4 => x;
const WHY = t('Why?', 'क्यों?', 'क्यों?', 'Kyun?'), ROOM = t('Room', 'कमरा', 'रूम', 'Room'), OTHER = t('Other', 'अन्य', 'बाकी', 'Baaki'), YEARS = t('years', 'वर्ष', 'साल', 'saal');

export const COMPANY: Record<string, () => string> = {
  'hid-illness': () => `${them(L.office, { face: ['flat', 'wow', 'flat'], arm: [80, 40, 0] })}
${at('0', 262, 184, `${paper(108, 122, rows(74, -40, -22, -4))}${k(0, 30, cross(20))}`)}
${at('1', 262, 118, paper(96, 132, `<path d="M-32-40h64M-32-22h44" stroke="#bdb8cc" stroke-width="4"/>${k(0, 12, why(24))}`))}${at('1', 262, 176, `<g transform="scale(1.5)">${folder()}</g>`)}
${at('2', 236, 186, `${paper(108, 126, `<path d="M-40-24h80v18h-80z" fill="#ffe98a" stroke="none"/>${rows(76, -42, -15, 4)}${k(0, 38, signed(), [0, 0, 1.2])}`)}${k(50, -46, tick(16))}`)}${at('2', 326, 172, `${day('5', C.leaf)}${word(0, 48, YEARS, 16)}`)}
${you(L.man, { face: ['sad', 'talk', 'talk'], arm: [0, 0, 60] })}`,

  'not-needed': () => `${them(L.boss, { face: ['flat', 'flat', 'smile'], arm: [80, 0, 0] })}
${at('0', 262, 190, house())}
${at('1', 262, 218, bed(true, 'sad'))}${at('1', 336, 168, drip())}${at('1', 262, 118, `<circle r="40" fill="#fff"/><g transform="translate(0 2) scale(.62)">${house()}</g>${k(28, 26, cross(14))}`)}
${third(214, L.lady, { at: [0, 0, 1], face: 'smile', arm: 70 })}${at('2', 298, 178, `${paper(96, 120, `<g transform="translate(-22 -26) scale(.42)">${drip()}</g><g transform="translate(20 -26) scale(.5)">${heart(false)}</g>${rows(66, 8, 22)}${k(0, 44, signed())}`)}${k(44, -44, tick(14))}`)}
${you(L.granny, { face: ['sad', 'sad', 'talk'], arm: [0, 0, 0], at: [1, 0, 1] })}`,

  'silent-cut': () => `${them(L.office, { face: ['smile', 'sly', 'flat'], arm: [80, 90, 0] })}
${at('0', 262, 184, paper(118, 122, `${num(0, -20, '₹1,00,000', 19, '#6d6880')}<path d="M-46-26h92" stroke="${C.red}" stroke-width="3"/>${num(0, 14, '₹68,000', 24)}${rows(82, 38)}`))}
${at('1', 262, 122, `<path d="M-66-92h132v112l-12 7-12-7-12 7-12-7-12 7-12-7-12 7-12-7-12 7-12-7-12 7z" fill="#fff"/>${num(0, -44, '₹68,000', 24)}<path d="M-46-20h92M-46-4h60" stroke="#bdb8cc" stroke-width="4"/>`)}${at('1', 268, 196, `<g transform="rotate(6)"><path d="M-62-22l12-7 12 7 12-7 12 7 12-7 12 7 12-7 12 7 12-7 12 7v50H-62z" fill="#ffd9d9"/>${num(-10, 14, '₹32,000', 21, C.red)}${k(44, 4, why(14))}</g>`)}${at('1', 186, 150, `<g transform="rotate(75)">${scissors()}</g>`)}
${at('2', 254, 182, `${paper(150, 128, `${word(-22, -26, ROOM, 17)}${num(34, -26, '₹20,000', 16)}${word(-22, 10, OTHER, 17)}${num(34, 10, '₹12,000', 16)}${rows(110, 38)}`)}${k(-60, -32, tick(10))}${k(-60, 4, why(11))}`)}${at('2', 194, 187, lens(19))}
${you(L.woman, { face: ['flat', 'wow', 'talk'], arm: [0, 0, 60] })}`,

  'yes-then-no': () => `${them(L.desk, { face: ['flat', 'flat', 'flat'], arm: [80, 60, 60] })}
${at('0', 262, 184, `${paper(112, 122, k(0, -20, cover()))}${k(0, 32, cross(20))}`)}
${at('1', 214, 104, `${day('1', C.leaf)}`)}${at('1', 214, 178, paper(76, 78, tick(18)))}${at('1', 262, 178, go(18))}${at('1', 310, 104, day('4'))}${at('1', 310, 178, paper(76, 78, cross(18)))}
${at('2', 214, 188, paper(90, 114, `${word(0, -22, WHY, 22, C.red)}${rows(62, -4, 12)}${k(0, 38, signed())}`))}${at('2', 306, 196, `${folder()}${k(0, 6, tick(15))}`)}
${you(L.young, { face: ['sad', 'wow', 'talk'], arm: [0, 0, 70] })}`,

  'one-more-paper': () => `${them(L.office, { face: ['flat', 'smile', 'flat'], arm: [80, 80, 0] })}
${at('0', 262, 184, paper(92, 108, `${rows(60, -30, -14, 2)}${k(0, 30, why(15))}`))}
${at('1', 262, 132, [[-70, -34, -12], [-32, -66, -4], [28, -66, 6], [66, -30, 14], [62, 34, 8], [-66, 36, -8]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${paper(44, 52, rows(26, -8, 2, 12))}</g>`).join(''))}${at('1', 262, 132, clock(9, 40, 32))}
${at('2', 236, 182, list(112, 130, ['tick', 'tick', 'tick', 'tick']))}${at('2', 330, 196, `<g transform="scale(.95)">${folder()}</g>${k(0, 6, tick(15))}`)}
${you(L.mother, { face: ['flat', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'price-jump': () => `${them(L.office, { face: ['smile', 'smile', 'flat'], arm: [80, 60, 0] })}
${at('0', 262, 184, paper(116, 122, `${num(0, -20, '₹20,000', 18, '#6d6880')}<path d="M-38-26h76" stroke="${C.red}" stroke-width="3"/>${num(0, 14, '₹31,000', 24, C.red)}${rows(82, 38)}`))}
${at('1', 192, 226, climb([34, 46, 66, 98, 150]))}${at('1', 206, 172, num(0, 0, '1', 19))}${at('1', 322, 58, num(0, 0, '5', 19))}${at('1', 186, 96, `<path d="M0 52C40 40 66 18 92-26M92-26l-18 8M92-26l4 20" fill="none" stroke="${C.red}" stroke-width="6"/>`)}
${at('2', 216, 188, `${paper(84, 112, `${num(0, -26, 'A', 24)}${rows(56, -8, 8, 24)}`)}`)}${at('2', 312, 188, `${paper(84, 112, `${num(0, -26, 'B', 24, C.blue)}${rows(56, -8, 8, 24)}`)}${k(36, -44, tick(14))}`)}${at('2', 264, 188, lens(20))}
${you(L.grandpa, { face: ['wow', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'cashless-stops': () => `${them(L.desk, { face: ['flat', 'flat', 'flat'], arm: [60, 0, 0] })}
${at('0', 262, 184, `<g transform="scale(1.1)">${clinic()}</g>`)}${at('0', 310, 210, `${cover()}${k(0, 0, cross(20))}`)}
${at('1', 200, 150, `<g transform="scale(1.15)">${clinic()}</g>`)}${at('1', 326, 150, `<g transform="scale(1.15)">${tower()}</g>`)}${at('1', 262, 146, snap())}${at('1', 200, 72, tag('₹₹₹', C.sun, 74))}${at('1', 326, 72, tag('₹', C.sun, 60))}
${at('2', 196, 150, `<g transform="scale(.72)">${tower()}</g>`)}${at('2', 262, 150, cash('₹', 54))}${at('2', 324, 150, go(44, C.blue))}
${at('2', 196, 212, `<g transform="scale(.66)">${clinic()}</g>`)}${at('2', 320, 212, cash('₹', 54))}${at('2', 256, 212, `<g transform="rotate(180)">${go(44, C.red)}</g>`)}
${you(L.man, { face: ['sad', 'flat', 'talk'], arm: [0, 0, 60] })}`,

  'data-leak': () => `${them(L.caller, { face: ['smile', 'sly', 'sad'], arm: [0, 90, 0] })}
${at('0', 262, 176, phone(`${num(0, -18, '12345', 17)}<path d="M-16 4h32M-16 16h20" stroke="#bdb8cc" stroke-width="4"/>${k(0, 34, `<circle r="8" fill="${C.leaf}"/>`)}`, 72, 124))}
${at('1', 318, 164, `<g transform="scale(1.35)">${tower()}</g>`)}${at('1', 318, 208, lock(true))}${at('1', 238, 112, [[36, -44, 14], [0, -20, -8], [-40, 4, -18], [22, 30, 6]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${paper(42, 50, `<circle cx="-8" cy="-8" r="6" fill="#b9784a" stroke-width="1.500"/><path d="M3-10h10M-13 6h26M-13 15h18" stroke="#bdb8cc" stroke-width="3"/>`)}</g>`).join(''))}
${at('2', 226, 178, `<g transform="scale(1.15)">${tower()}</g>`)}${at('2', 324, 184, phone(`<g transform="translate(0 -14) scale(.5)">${cover()}</g><path d="M-14 16h28M-14 27h18" stroke="${C.blue}" stroke-width="4"/>`))}${at('2', 276, 176, `<g transform="rotate(180)">${go(30, C.blue)}</g>`)}
${you(L.woman, { face: ['flat', 'wow', 'talk'], arm: [70, 0, 60] })}`,
};
