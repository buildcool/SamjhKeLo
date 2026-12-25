import type { T4 } from '../../data/schema';
import { C } from '../kit';
import { L, at, bed, bill, cash, cross, go, govcard, k, lens, names, num, paper, phone, rows, seal, tank, them, tick, word, you } from './parts';
const t = (...x: [string, string, string, string]): T4 => x;
const WHY = t('Why?', 'क्यों?', 'क्यों?', 'Kyun?');
const help = (): string => phone(`${num(0, -2, '14555', 21, C.blue)}<path d="M-20 18h40" stroke="#bdb8cc" stroke-width="4"/>`, 84, 118);

export const CARD: Record<string, () => string> = {
  'pay-extra-card': () => `${them(L.desk, { face: ['smile', 'sly', 'flat'], arm: [70, 80, 0] })}
${at('0', 238, 186, `<g transform="scale(1.2)">${govcard()}</g>${k(46, -30, tick(14))}`)}
${at('1', 300, 74, `<g transform="scale(1.15)">${govcard()}</g>`)}${at('1', 204, 96, cash('₹', 58))}${at('1', 208, 140, `<g transform="rotate(120)">${go(30, C.blue)}</g>`)}
${k(334, 194, cash('₹10,000', 86), 1, [-158, 8], 0)}${at('1', 282, 202, `<g transform="rotate(180)">${go(60, C.red)}</g>`)}
${at('2', 224, 186, `${paper(92, 112, `${word(0, -20, WHY, 21, C.red)}${rows(58, 2, 16)}`)}${k(20, 36, seal(), [0, 0, 0.9])}`)}${at('2', 326, 184, help())}
${you(L.mother, { face: ['smile', 'sad', 'talk'], arm: [70, 0, 60] })}`,

  'false-names': () => `${them(L.helper, { face: ['smile', 'sly', 'sad'], arm: [80, 80, 0] })}
${at('0', 224, 186, `<g transform="scale(1.15)">${govcard()}</g>`)}${k(336, 192, cash('₹2,000', 80), 1, [-152, 10], 0)}
${at('1', 308, 100, `<g transform="scale(1.12)">${names(true)}</g>${k(62, -62, cross(15))}`)}
${at('2', 228, 184, `${names(false)}${k(26, 34, lens(20))}`)}${at('2', 332, 184, help())}
${you(L.man, { face: ['smile', 'sad', 'talk'], arm: [70, 0, 60] })}`,

  'paper-treatment': () => `${at('0', 100, 194, phone(`${num(0, -14, '-₹50,000', 17, C.red)}<path d="M-26 6h52M-26 20h34" stroke="#bdb8cc" stroke-width="4"/>`, 92, 126))}${at('0', 262, 188, `<g transform="scale(1.35)">${govcard()}</g>`)}
${them(L.office, { face: ['sly', 'sly', 'flat'], arm: [0, 60, 0], at: [0, 1, 1] })}
${at('1', 222, 92, `${bill(96, 128, [['₹50,000', 'big']])}${k(24, 40, seal(), [0, 0, 0.8])}`)}${at('1', 222, 214, bed(false))}
${tank(334, 176, [1, 0.4, 1], undefined, [0, 1, 1])}${at('2', 226, 184, help())}${at('2', 366, 142, tick(13))}
${you(L.granny, { face: ['wow', 'sad', 'talk'], arm: [0, 0, 60] })}`,
};
