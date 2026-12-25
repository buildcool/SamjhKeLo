import type { T4 } from '../../data/schema';
import { C } from '../kit';
import { L, at, bed, cash, clinic, cover, cross, day, flag, gift, go, hook, idcard, k, laptop, lens, list, lock, mask, num, paper, phone, ring, rows, tag, them, tick, tower, why, word, you } from './parts';
const t = (...x: [string, string, string, string]): T4 => x;
const DAYS = t('days', 'दिन', 'दिन', 'din'), CLAIM = t('Claim', 'दावा', 'क्लेम', 'Claim'), YEAR = t('₹999', '₹999', '₹999', '₹999');
const line3 = (n: number): string => `<path d="M-26 ${n}h52" stroke="#bdb8cc" stroke-width="4"/>`;

export const ONLINE: Record<string, () => string> = {
  'expired': () => `${them(L.caller, { face: ['smile', 'sly', 'sad'], arm: [0, 80, 0] })}
${at('0', 256, 184, phone(`${k(0, -12, ring())}${line3(24)}`, 72, 118))}${at('0', 336, 190, `${cover()}${k(32, -20, why(13))}`)}
${k(336, 190, cash('₹', 66), 0, [-160, -6], 0)}${at('1', 268, 190, `<g transform="rotate(180)">${go(54, C.red)}</g>`)}${at('1', 290, 96, `${paper(106, 126, `${k(0, -14, mask(), [0, 0, 0.8])}${rows(70, 44)}`)}${k(48, -54, cross(15))}`)}
${at('2', 236, 184, `${phone(k(0, -2, tower(), [0, 0, 0.62]), 72, 118)}${k(34, -52, tick(14))}`)}${at('2', 326, 176, `${day('30', C.leaf)}${word(0, 48, DAYS, 17)}`)}
${you(L.granny, { face: ['wow', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'bonus-call': () => `${them(L.caller, { face: ['smile', 'sly', 'sad'], arm: [0, 80, 0] })}
${at('0', 262, 196, `<g transform="scale(1.25)">${gift()}</g>${k(48, -44, tag('₹2,50,000', C.sun, 106), [0, 0, 1, -8])}`)}
${[0, 1, 2].map((i) => at('1', 206, 84 + i * 50, cash('₹', 62))).join('')}${at('1', 268, 134, `<g transform="rotate(180)">${go(44, C.red)}</g>`)}${at('1', 336, 134, `<g opacity=".3">${gift()}</g>${cross(18)}`)}
${at('2', 226, 184, phone(k(0, -4, ring(C.red, 22)), 72, 118))}${at('2', 318, 204, cover())}${at('2', 330, 166, `${cover()}${k(-46, 20, `<circle r="13" fill="${C.leaf}"/>${num(0, 9, '+', 26, '#fff')}`)}`)}
${you(L.grandpa, { face: ['wow', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'fake-complaint-site': () => `${at('0', 98, 196, laptop(`${num(0, -14, 'IRDAI ?', 19, C.blue)}<rect x="-40" y="-4" width="80" height="20" rx="3" fill="#fff"/>${num(0, 13, '••••', 20)}`))}${at('0', 262, 186, `${paper(96, 114, `${word(0, -20, CLAIM, 20)}${rows(64, 2, 16, 30)}`)}${k(46, -48, why(15))}`)}
${them(L.caller, { face: ['sly', 'sly', 'sad'], arm: [0, 80, 0], at: [0, 1, 1] })}
${at('1', 270, 92, laptop(k(0, -14, mask(), [0, 0, 0.75])))}${at('1', 236, 188, `${k(18, -18, hook())}${idcard()}`)}${at('1', 330, 188, `${cash('₹', 58)}${k(-2, 2, cross(14))}`)}
${at('2', 262, 180, `<g transform="scale(1.12)">${laptop(`${num(0, -12, '.gov.in', 24, C.blue)}${k(0, 8, lock(), [0, 0, 0.72])}`)}</g>${k(66, -50, tick(16))}`)}
${you(L.man, { face: ['flat', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'fake-hospital-number': () => `${them(L.caller, { face: ['smile', 'sly', 'sad'], arm: [0, 80, 0] })}
${at('0', 246, 184, `${phone(`${[-32, -6, 20].map((y, i) => `<path d="M-22 ${y - 6}v12M-28 ${y}h12" stroke="${C.red}" stroke-width="4"/><path d="M-10 ${y}h${i === 1 ? 36 : 28}" stroke="#bdb8cc" stroke-width="4"/>`).join('')}`, 84, 120)}${k(26, 30, lens(18))}`)}${at('0', 336, 184, `${paper(66, 78, num(0, 12, '.apk', 20, C.red))}`)}
${at('1', 306, 146, `${phone(k(0, -2, paper(58, 66, num(0, 9, '.apk', 18, C.red)), [0, 0, 0.95]), 84, 138)}${k(40, -62, cross(15))}`)}${at('1', 194, 118, cash('₹', 58))}${at('1', 194, 176, cash('₹', 58))}${at('1', 246, 146, `<g transform="rotate(180)">${go(28, C.red)}</g>`)}
${at('2', 218, 188, clinic())}${at('2', 322, 184, `${phone(`${k(0, -8, ring())}${line3(28)}`, 72, 118)}${k(34, -52, tick(14))}`)}
${you(L.woman, { face: ['smile', 'wow', 'talk'], arm: [0, 0, 60] })}`,

  'fake-policy': () => `${at('0', 100, 194, phone(`${k(0, -22, cover(), [0, 0, 0.8])}${k(4, 22, flag(YEAR, C.sun, 74, 18))}`, 92, 126))}${at('0', 262, 188, `<g transform="scale(1.35)">${cover()}</g>`)}
${them(L.office, { face: ['sly', 'sly', 'sad'], arm: [0, 0, 0], at: [0, 1, 1] })}
${at('1', 262, 82, `<g opacity=".35">${tower()}</g><rect x="-34" y="-52" width="68" height="104" fill="none" stroke-dasharray="8 7" stroke="${C.red}"/>${k(0, 0, cross(18))}`)}${at('1', 262, 212, bed(true, 'sad'))}
${at('2', 228, 186, `${list(112, 118, ['tick', 'tick', 'tick'], -26, 28)}${num(0, -40, 'IRDAI', 16, C.blue)}${k(34, 26, lens(18))}`)}${at('2', 334, 186, `${cover()}${k(34, -22, cross(14))}`)}
${you(L.young, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60] })}`,
};
