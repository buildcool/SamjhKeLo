import type { T4 } from '../../data/schema';
import { C } from '../kit';
import { L, at, bed, bin, cash, cover, cross, flag, go, idcard, k, lock, mask, paper, rows, signed, them, third, tick, why, word, you } from './parts';
const t = (...x: [string, string, string, string]): T4 => x;
const FREE = t('FREE', 'मुफ़्त', 'फ्री', 'FREE'), JOB = t('Only for the job', 'केवल नौकरी हेतु', 'सिर्फ जॉब के लिए', 'Sirf job ke liye'), HALF = t('Half', 'आधा', 'आधा', 'Aadha');

export const STRANGER: Record<string, () => string> = {
  'free-policy': () => `${them(L.helper, { face: ['smile', 'sly', 'sad'], arm: [80, 80, 0] })}
${at('0', 220, 190, `${cover()}${k(14, -32, flag(FREE, C.sun, 78, 17), [0, 0, 1, -8])}`)}${k(332, 190, idcard(), 1, [-20, -104], [-70, -6, 1.25])}
${at('1', 222, 74, cover())}${at('1', 230, 98, cover())}${at('1', 238, 122, cover())}${at('1', 278, 186, cash('₹₹₹', 78))}${at('1', 204, 188, `<g transform="rotate(180)">${go(46, C.red)}</g>`)}
${at('2', 318, 194, `<g transform="scale(1.3)">${lock()}</g>`)}
${you(L.woman, { face: ['smile', 'sad', 'talk'], arm: [70, 0, 60] })}`,

  'share-money': () => `${them(L.helper, { face: ['smile', 'sad', 'sad'], arm: [80, 0, 0] })}
${at('0', 262, 160, paper(84, 66, k(0, -6, mask(), [0, 0, 0.62])))}${at('0', 212, 216, cash('₹', 56))}${at('0', 318, 216, cash('₹', 56))}${at('0', 265, 196, `<path d="M0 0v50" stroke-dasharray="7 7" stroke-width="4"/>`)}${at('0', 212, 246, word(0, 6, HALF, 15))}${at('0', 318, 246, word(0, 6, HALF, 15))}
${at('1', 226, 104, `${paper(104, 128, `${k(0, -26, mask(), [0, 0, 0.6])}${rows(72, 22)}${k(4, 44, signed())}`)}`)}${at('1', 310, 86, `${cover()}${k(32, -20, cross(15))}`)}${third(318, L.police, { at: [0, 1, 0], face: 'flat', arm: [0, 30, 0] }, true)}
${at('2', 212, 150, `<g transform="rotate(-12)">${paper(62, 70, k(0, -4, mask(), [0, 0, 0.55]))}</g>`)}${at('2', 214, 203, `<g transform="scale(1.4)">${bin()}</g>`)}${at('2', 322, 188, `<g transform="scale(1.15)">${cover()}</g>${k(42, -28, tick(14))}`)}
${you(L.young, { face: ['smile', 'sad', 'talk'], arm: [0, 0, 60] })}`,

  'boss-policy': () => `${them(L.boss, { face: ['smile', 'sly', 'flat'], arm: [80, 60, 0] })}
${at('0', 262, 186, `<g transform="scale(1.3)">${idcard()}</g>`)}
${at('1', 210, 88, `<g opacity=".55">${idcard()}</g>`)}${at('1', 268, 88, go(28, C.red))}${at('1', 336, 92, `${paper(88, 108, `${k(0, -16, cover(), [0, 0, 0.8])}${rows(58, 20, 34)}`)}${k(38, -46, cross(14))}`)}${at('1', 262, 212, `${bed(false)}${k(0, -36, why(15))}`)}
${at('2', 268, 184, `<g transform="scale(1.7)">${idcard()}</g><g transform="rotate(-12)"><path d="M-70-13h140v27h-140z" fill="#fff0a8" stroke="${C.red}"/>${word(0, 7, JOB, 17, C.red)}</g>${k(66, -44, tick(15))}`)}
${you(L.young, { face: ['smile', 'wow', 'talk'], arm: [0, 0, 60] })}`,
};
