import { LANGS, type T4 } from '../../data/schema';
import { C, LANG_CODE, label } from '../kit';
import { width, wrapText } from '../measure';

/*
 * Pictures in 3 steps: 0 = what they say, 1 = what really happens, 2 = what you do.
 * Everything is drawn while the site is built. In the browser only data-step changes, and CSS moves the parts.
 */
/** 0 = not there, 1 = at home, or moved: right, down, size, turn. */
export type Pose = 0 | 1 | readonly [number, number, number?, number?];
export type Poses = readonly [Pose, Pose?, Pose?];
let only: 0 | 1 | 2 | null = null;
let talk = true;
let ids = 0;
/** Draws one step without moving parts (small pictures, link pictures). */
export const still = (step: 0 | 1 | 2, draw: () => string, bubbles = true): string => { only = step; talk = bubbles; try { return draw(); } finally { only = null; talk = true; } };
export const uid = (): string => `s${++ids}`;

const full = (p: Poses): [Pose, Pose, Pose] => { const b = p[1] ?? p[0]; return [p[0], b, p[2] ?? b]; };
const css = (p: Pose): string => (p === 0 || p === 1 ? 'none' : `translate(${p[0]}px,${p[1]}px)${(p[2] ?? 1) !== 1 ? ` scale(${p[2]})` : ''}${p[3] ? ` rotate(${p[3]}deg)` : ''}`);
const attr = (p: Pose): string => (p === 0 || p === 1 ? '' : ` translate(${p[0]} ${p[1]}) scale(${p[2] ?? 1}) rotate(${p[3] ?? 0})`);
/** A part with a home (x, y) and one pose for each step. */
export const k = (x: number, y: number, body: string, ...poses: Poses | []): string => {
  const p = full(poses.length ? poses : [1]);
  if (only !== null) return p[only] === 0 ? '' : `<g transform="translate(${x} ${y})${attr(p[only])}">${body}</g>`;
  if (p.every((q) => q === 1)) return `<g transform="translate(${x} ${y})">${body}</g>`;
  // A hidden part waits where it will be seen, a little smaller.
  const at = p.map((q, i) => (q !== 0 ? css(q) : `${css([p[i + 1], p[i - 1], p[i + 2], p[i - 2]].find((n) => n !== undefined && n !== 0) ?? 1).replace('none', '')} scale(.6)`.trim()));
  return `<g transform="translate(${x} ${y})"><g class="k" style="--a:${at[0]};--b:${at[1]};--c:${at[2]};--x:${+(p[0] !== 0)};--y:${+(p[1] !== 0)};--z:${+(p[2] !== 0)}">${body}</g></g>`;
};
/** Shown only in these steps. */
export const at = (steps: string, x: number, y: number, body: string): string => k(x, y, body, ...([0, 1, 2].map((s) => (steps.includes(String(s)) ? 1 : 0)) as unknown as Poses));

/* ---------- people ---------- */
export type Face = 'smile' | 'talk' | 'sad' | 'flat' | 'sly' | 'wow';
const FACE: Record<Face, string> = {
  smile: '<path d="M-3-94c4 5 9 5 13 0" fill="none"/>', talk: '<ellipse cx="4" cy="-91" rx="5" ry="5.500" fill="#7a1f2b"/>', sad: '<path d="M-3-89c4-5 9-5 13 0M-7-111l7-3M9-114l6 3" fill="none"/>',
  flat: '<path d="M-2-91h11" fill="none"/>', sly: '<path d="M-3-93c5 5 11 3 14-4M-6-112l7 3M8-109l7-3" fill="none"/>', wow: '<ellipse cx="4" cy="-90" rx="3.500" ry="4.500" fill="#7a1f2b"/><path d="M-7-113c2-2 5-2 7 0M8-113c2-2 5-2 7 0" fill="none"/>',
};
export interface Look { top: string; low?: string; hair?: string; skin?: string; long?: boolean; add?: string }
const three = <T,>(v: T | readonly [T, T?, T?]): [T, T, T] => { const a = (Array.isArray(v) ? v : [v]) as T[]; const b = a[1] ?? a[0]!; return [a[0]!, b, a[2] ?? b]; };
export interface Act { face?: Face | readonly [Face, Face?, Face?]; /** arm towards the middle, 0 = down, 90 = straight */ arm?: number | readonly [number, number?, number?]; at?: Poses; s?: number }
const actor = (x: number, y: number, l: Look, o: Act, left: boolean): string => {
  const { top, low = '#3b3552', hair = '#241a2e', skin = '#b9784a', long = false, add = '' } = l; const f = three<Face>(o.face ?? 'smile'); const arm = three<number>(o.arm ?? 0); const s = o.s ?? 1;
  const faces = [...new Set(f)].map((n) => k(0, 0, FACE[n], ...(f.map((m) => (m === n ? 1 : 0)) as unknown as Poses))).join('');
  return k(x, y, `<g transform="scale(${left ? s : -s} ${s})">
<path d="M-8-40v36M8-40v36" stroke="${low}" stroke-width="11"/><path d="M-9 0h9M8 0h9" stroke-width="6"/>
<path d="M-17-76c-9 9-11 20-9 32" stroke="${skin}" stroke-width="8" fill="none"/>
<path d="${long ? 'M-25-26c2-34 6-60 25-60s23 26 25 60z' : 'M-20-38c-2-36 2-48 20-48s22 12 20 48z'}" fill="${top}"/>
${long ? `<path d="M-17-108c-8 18-6 38-3 50" stroke="${hair}" stroke-width="9" fill="none"/>` : ''}
<circle cy="-104" r="19" fill="${skin}"/><path d="M-19-104c-4-30 42-30 38 0-8-13-29-13-38 0z" fill="${hair}"/>
<circle cx="-2" cy="-102" r="1.800" fill="${C.ink}"/><circle cx="11" cy="-102" r="1.800" fill="${C.ink}"/>${faces}${add}
${k(15, -74, `<path d="M0 0c6 9 8 20 6 32" stroke="${skin}" stroke-width="8" fill="none"/>`, ...(arm.map((a) => (a ? [0, 0, 1, -a] : 1)) as unknown as Poses))}</g>`, ...(o.at ?? [1]));
};
/** The other side stands on the left and speaks first. You stand on the right. */
export const them = (l: Look, o: Act = {}): string => actor(100, 258, l, o, true);
export const you = (l: Look, o: Act = {}): string => actor(420, 258, l, o, false);
export const third = (x: number, l: Look, o: Act = {}, left = true, y = 258): string => actor(x, y, l, o, left);

const coat = `<path d="M-7-85l7 14 7-14M0-71v32" fill="none"/><path d="M-10-82c-3 20 3 27 10 27s13-7 10-27" fill="none" stroke="${C.blue}"/><circle cy="-54" r="3.500" fill="#d9d6e2"/>`;
const tie = `<path d="M0-85l-5 7 5 32 5-32z" fill="${C.red}"/>`;
const specs = `<circle cx="-2" cy="-102" r="6" fill="none" stroke-width="2"/><circle cx="11" cy="-102" r="6" fill="none" stroke-width="2"/><path d="M4-102h1" stroke-width="2"/>`;
export const L = {
  doctor: { top: '#fff', low: '#3b5b7a', skin: '#a9693f', add: coat }, lady: { top: '#fff', low: '#3b5b7a', long: true, skin: '#d3a070', add: coat },
  desk: { top: C.teal, low: '#2f6f63', long: true, add: '<rect x="4" y="-68" width="12" height="15" rx="2" fill="#fff"/><path d="M7-58h6" stroke-width="2"/>' },
  guard: { top: '#6f7f5a', low: '#39422c', skin: '#8a5632', add: '<path d="M-20-110c0-19 40-19 40 0zM8-111h22" fill="#39422c"/><circle cx="2" cy="-118" r="3" fill="#ffd02e"/>' },
  office: { top: '#cfe0ff', low: '#2b3350', add: tie }, boss: { top: '#5b6b8c', low: '#2b3350', skin: '#d3a070', add: tie },
  agent: { top: '#ffd9a0', low: '#5a4632', skin: '#a9693f', add: '<path d="M-14-83L18-42" stroke="#7a4a21" stroke-width="4"/><rect x="8" y="-46" width="26" height="19" rx="3" fill="#a5652f"/><path d="M8-38h26" stroke-width="2"/>' },
  banker: { top: '#dcd3f5', low: '#4a3f73', long: true, skin: '#d3a070', add: '<path d="M-9-84L1-60 11-84" fill="none" stroke="#4a3f73" stroke-width="3"/><rect x="-5" y="-60" width="13" height="16" rx="2" fill="#fff"/><path d="M-2-49h7" stroke-width="2"/>' },
  caller: { top: '#6b5b95', low: '#2f2747', skin: '#d3a070', add: '<path d="M-20-106a20 20 0 0 1 40 0" fill="none" stroke-width="4"/><rect x="-25" y="-112" width="10" height="16" rx="4" fill="#1e1a33"/><path d="M-20-97c2 14 10 16 20 13" fill="none"/>' },
  camp: { top: C.orange, low: '#5a4632', add: '<path d="M0-76v20M-10-66h20" stroke="#fff" stroke-width="7"/>' },
  helper: { top: '#a7a1b8', low: '#4b4659', skin: '#8a5632', add: '<path d="M-20-107c0-20 40-20 40 0zM12-108h18" fill="#3f6fb5"/>' },
  police: { top: '#c8ae78', low: '#8a7446', skin: '#a9693f', add: '<path d="M-20-108c0-20 40-20 40 0zM8-109h22" fill="#8a7446"/><circle cx="2" cy="-116" r="3" fill="#ffd02e"/><path d="M-18-44h36" stroke="#5a3d1e" stroke-width="5"/>' },
  woman: { top: '#ff7a1a', long: true }, man: { top: C.leaf }, young: { top: '#ffd02e', low: '#3f6fb5', skin: '#a9693f' }, mother: { top: '#c05a9e', long: true, skin: '#a9693f' },
  granny: { top: '#9b7fd1', long: true, hair: '#dcd9e4', skin: '#d3a070', add: specs }, grandpa: { top: '#7fb7be', hair: '#dcd9e4', add: specs },
} satisfies Record<string, Look>;

/* ---------- speech ---------- */
const SIZE = 23;
/** One bubble for each language, each with its own size. Step 0: they speak. Step 2: you speak. */
export const bubble = (t: T4, mine: boolean): string => {
  if (!talk) return '';
  const body = LANGS.map((l, i) => {
    const lines = wrapText(t[i]!, SIZE, 316); const w = Math.max(96, ...lines.map((x) => width(x, SIZE))) + 34, h = lines.length * 28 + 18, y = 104 - h; const x = mine ? 510 - w : 10; const tail = mine ? 420 : 100; const a = Math.min(Math.max(tail - 12, x + 14), x + w - 38);
    return `<g class="l ${l}" lang="${LANG_CODE[i]}"><path d="M${x + 14} ${y}H${x + w - 14}q14 0 14 14V${y + h - 14}q0 14-14 14H${a + 24}L${tail + (mine ? 4 : -4)} 127 ${a} 104H${x + 14}q-14 0-14-14V${y + 14}q0-14 14-14z" fill="${mine ? '#fff0a8' : '#fff'}"/><text class="talk" x="${x + w / 2}" text-anchor="middle" stroke="none" fill="${C.ink}" font-size="${SIZE}" font-weight="700">${lines.map((s, n) => `<tspan x="${x + w / 2}" y="${y + 30 + n * 28}">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</tspan>`).join('')}</text></g>`;
  }).join('');
  return at(mine ? '2' : '0', 0, 0, body);
};

/* ---------- things. The middle of each thing is at 0, 0 ---------- */
export const num = (x: number, y: number, s: string, size = 18, fill: string = C.ink, more = ''): string => `<text x="${x}" y="${y}" text-anchor="middle" stroke="none" fill="${fill}" font-size="${size}" font-weight="800" ${more}>${s}</text>`;
export const word = (x: number, y: number, t: T4, size = 15, fill: string = C.ink): string => label(x, y, t, `text-anchor="middle" stroke="none" fill="${fill}" font-size="${size}" font-weight="700"`);
export const rows = (w: number, ...ys: number[]): string => `<path d="${ys.map((y, i) => `M${-w / 2} ${y}h${i % 3 === 2 ? w * 0.6 : w}`).join('')}" stroke="#bdb8cc" stroke-width="4"/>`;
export const paper = (w: number, h: number, inside = '', fill = '#fff'): string => `<path d="M${-w / 2} ${-h / 2}h${w - 14}l14 14v${h - 14}h${-w}z" fill="${fill}"/><path d="M${w / 2 - 14} ${-h / 2}v14h14" fill="none"/>${inside}`;
export const tick = (r = 18): string => `<circle r="${r}" fill="${C.leaf}"/><path d="M${-r * 0.45} ${r * 0.05}l${r * 0.33} ${r * 0.36} ${r * 0.6}-${r * 0.75}" stroke="#fff" stroke-width="${r * 0.28}" fill="none"/>`;
export const cross = (r = 18): string => `<circle r="${r}" fill="${C.red}"/><path d="M${-r * 0.4} ${-r * 0.4}l${r * 0.8} ${r * 0.8}m0-${r * 0.8}l-${r * 0.8} ${r * 0.8}" stroke="#fff" stroke-width="${r * 0.28}"/>`;
export const why = (r = 15): string => `<circle r="${r}" fill="${C.sun}"/>${num(0, r * 0.42, '?', r * 1.3)}`;
export const note = (s = '₹', w = 50): string => `<rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="3" fill="#a9dba0"/><circle r="9" fill="#e9f8e4" stroke-width="1.500"/>${num(0, 6, s, 15)}`;
export const cash = (s: string, w = 78): string => `<rect x="${-w / 2 + 6}" y="-20" width="${w}" height="30" rx="3" fill="#7fc077"/><rect x="${-w / 2}" y="-14" width="${w}" height="30" rx="3" fill="#a9dba0"/>${num(0, 8, s, 17)}`;
export const tag = (s: string, fill: string = C.sun, w = 78): string => `<path d="M${-w / 2}-15h${w - 14}l14 15-14 15h${-(w - 14)}z" fill="${fill}"/><circle cx="${w / 2 - 14}" r="3" fill="#fff" stroke-width="1.500"/>${num(-6, 6, s, 17, fill === C.red || fill === C.blue ? '#fff' : C.ink)}`;
/** A price tag with a word that changes with the language. */
export const flag = (t: T4, fill: string = C.sun, w = 90, size = 17): string => `<path d="M${-w / 2}-16h${w - 14}l14 16-14 16h${-(w - 14)}z" fill="${fill}"/><circle cx="${w / 2 - 13}" r="3" fill="#fff" stroke-width="1.500"/>${word(-6, 6, t, size, fill === C.red || fill === C.blue ? '#fff' : C.ink)}`;
const brolly = '<path d="M-13 1c2-17 24-17 26 0-4-4-9-4-13 0-4-4-9-4-13 0z" fill="#ffd02e" stroke-width="1.500"/><path d="M0-1v12q0 4-4 3" fill="none" stroke="#fff" stroke-width="2"/>';
export const cover = (): string => `<rect x="-38" y="-25" width="76" height="50" rx="6" fill="${C.blue}"/><g transform="translate(-19 0)">${brolly}</g><path d="M2-9h27M2 2h27M2 13h16" stroke="#fff" stroke-width="4"/>`;
export const idcard = (): string => `<rect x="-38" y="-25" width="76" height="50" rx="6" fill="#fff"/><path d="M-38-13v-6q0-6 6-6h64q6 0 6 6v6z" fill="${C.orange}"/><circle cx="-21" cy="1" r="7" fill="#b9784a" stroke-width="1.500"/><path d="M-32 20c0-15 22-15 22 0z" fill="${C.sky}" stroke-width="1.500"/><path d="M0-3h28M0 7h28M0 17h16" stroke="#8f8aa3" stroke-width="4"/>`;
export const govcard = (): string => `<rect x="-40" y="-27" width="80" height="54" rx="6" fill="#fff"/><path d="M-40-15v-6q0-6 6-6h68q6 0 6 6v6z" fill="#ff9933"/><path d="M-40 17v4q0 6 6 6h68q6 0 6-6v-4z" fill="#3a9a4a"/><path d="M-22 12c-16-11-9-22 0-15 9-7 16 4 0 15z" fill="${C.red}" stroke-width="1.500"/><path d="M0-4h30M0 7h22" stroke="#8f8aa3" stroke-width="4"/>`;
export const phone = (inside = '', w = 62, h = 108): string => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="9" fill="#2b2640"/><rect x="${-w / 2 + 5}" y="${-h / 2 + 9}" width="${w - 10}" height="${h - 20}" rx="3" fill="#eef4ff" stroke-width="1"/>${inside}`;
export const laptop = (inside = ''): string => `<rect x="-62" y="-48" width="124" height="80" rx="6" fill="#2b2640"/><rect x="-55" y="-41" width="110" height="66" fill="#eef4ff" stroke-width="1"/><path d="M-74 38l12-6h124l12 6z" fill="#8f8aa3"/>${inside}`;
export const day = (n: string, fill: string = C.red): string => `<rect x="-24" y="-24" width="48" height="52" rx="5" fill="#fff"/><path d="M-24-10v-9q0-5 5-5h38q5 0 5 5v9z" fill="${fill}"/>${num(0, 18, n, 25)}`;
export const clock = (h: number, m = 0, r = 27): string => { const p = (a: number, d: number) => `${(Math.sin(a) * d).toFixed(1)} ${(-Math.cos(a) * d).toFixed(1)}`; return `<circle r="${r}" fill="#fff"/><path d="M0-${r - 5}v3M0 ${r - 5}v-3M${r - 5} 0h-3M-${r - 5} 0h3" stroke-width="2"/><path d="M0 0L${p(((h % 12) + m / 60) * Math.PI / 6, r * 0.5)}" stroke-width="4"/><path d="M0 0L${p(m * Math.PI / 30, r * 0.72)}" stroke-width="3" stroke="${C.red}"/><circle r="2.500" fill="${C.ink}"/>`; };
export const sunny = (): string => `<circle r="13" fill="#ffd02e"/><path d="M0-19v-6M0 19v6M19 0h6M-19 0h-6M13-13l5-5M-13-13l-5-5M13 13l5 5M-13 13l-5 5" stroke-width="3"/>`;
export const moon = (): string => `<path d="M6-15a16 16 0 1 0 9 22 13 13 0 0 1-9-22z" fill="#ffe9a0"/>`;
export const bed = (who = true, face: 'smile' | 'sad' = 'sad'): string => `<path d="M-58-22v44M58-6v28M-58 10h116" stroke-width="5" fill="none"/><rect x="-56" y="-6" width="112" height="16" rx="4" fill="#fff"/>${who ? `<circle cx="-38" cy="-16" r="13" fill="#b9784a"/><path d="M-51-17c-1-17 25-17 25 0-6-8-19-8-25 0z" fill="#241a2e"/><path d="${face === 'smile' ? 'M-42-12c3 3 6 3 8 0' : 'M-42-9c3-3 6-3 8 0'}" fill="none" stroke-width="2"/><circle cx="-42" cy="-16" r="1" fill="#1e1a33" stroke-width="1"/><circle cx="-34" cy="-16" r="1" fill="#1e1a33" stroke-width="1"/><path d="M-22 6c0-22 76-22 78 0z" fill="${C.sky}"/>` : `<rect x="-52" y="-14" width="26" height="11" rx="4" fill="${C.sky}"/>`}`;
export const med = (fill = '#fff'): string => `<rect x="-24" y="-20" width="48" height="42" rx="4" fill="${fill}"/><path d="M-24-8h48" stroke-width="2"/><path d="M0-3v18M-9 6h18" stroke="${C.red}" stroke-width="6"/>`;
export const jab = (): string => `<g transform="rotate(35)"><rect x="-8" y="-24" width="16" height="36" rx="2" fill="#eef4ff"/><rect x="-6" y="-8" width="12" height="18" fill="${C.sky}" stroke="none"/><path d="M0 12v16M-10-24h20M0-24v-10M-7-34h14" /></g>`;
export const pen = (): string => `<g transform="rotate(38)"><rect x="-4" y="-30" width="8" height="42" rx="2" fill="${C.blue}"/><path d="M-4 12h8L0 24z" fill="#fff"/></g>`;
export const seal = (): string => `<g transform="rotate(-14)" stroke="#6a3fb0" fill="none"><circle r="21" stroke-width="3.500"/><circle r="15" stroke-width="2"/><path d="M-8 1l5 6 11-13" stroke-width="4"/></g>`;
export const signed = (): string => '<path d="M-20 0c5-14 10-14 8-2s4 8 8-2 6 4 9 1 5-6 8 0 5 1 8-1" fill="none" stroke="#0a4fb5" stroke-width="2.500"/>';
export const mask = (): string => `<path d="M-23-24h46c3 36-8 52-23 52S-26 12-23-24z" fill="#ffe9c9"/><path d="M-13-8c3-4 7-4 9 0M4-8c3-4 7-4 9 0M-10 9c6 8 14 8 20 0" fill="none"/><path d="M0 28v26" stroke-width="5"/>`;
export const tent = (): string => `<path d="M-74 44L0-34 74 44z" fill="#fff"/><path d="M-74 44L0-34-26 44zM74 44L0-34 26 44z" fill="${C.orange}"/><path d="M0-34v-14h16l-4 5 4 5H0" fill="${C.leaf}"/><path d="M0-6v22M-11 5h22" stroke="${C.red}" stroke-width="7"/>`;
export const bank = (): string => `<path d="M-48-14L0-44l48 30z" fill="#fff"/><path d="M-36-14v44M-13-14v44M13-14v44M36-14v44" stroke="${C.ink}" stroke-width="10"/><path d="M-36-14v44M-13-14v44M13-14v44M36-14v44" stroke="#e4def6" stroke-width="6"/><path d="M-50 34h100" stroke-width="8"/>${num(0, -19, '₹', 17)}`;
export const lab = (fill = '#fff', letter = ''): string => `<rect x="-34" y="-34" width="68" height="70" fill="${fill}"/><path d="M-40-34h80" stroke-width="8"/><path d="M-6-22h12M-3-22v12l-11 18q-2 6 4 6h20q6 0 4-6L3-10v-12" fill="${C.sky}"/>${letter ? num(0, 32, letter, 15) : ''}`;
export const tower = (): string => `<rect x="-26" y="-44" width="52" height="88" fill="${C.blue}"/><path d="M-16-34h9v9h-9zM7-34h9v9H7zM-16-16h9v9h-9zM7-16h9v9H7zM-16 2h9v9h-9zM7 2h9v9H7z" fill="${C.sun}" stroke-width="1.500"/><rect x="-7" y="26" width="14" height="18" fill="${C.cream}"/>`;
export const clinic = (): string => `<rect x="-38" y="-34" width="76" height="78" fill="#fff"/><path d="M-44-36h88" stroke="${C.ink}" stroke-width="12"/><path d="M-44-36h88" stroke="${C.sky}" stroke-width="7"/><path d="M0-22v24M-12-10h24" stroke="${C.red}" stroke-width="8"/><rect x="-9" y="18" width="18" height="26" fill="${C.sky}"/><path d="M-29 8h12v12h-12zM17 8h12v12H17z" fill="${C.sky}"/>`;
export const lock = (open = false): string => `<path d="M-10-4v-10a10 10 0 0 1 20 0${open ? 'v2' : 'v10'}" fill="none" stroke-width="5"/><rect x="-17" y="-5" width="34" height="27" rx="4" fill="${open ? C.leaf : C.sun}"/><path d="M0 5v7" stroke-width="4"/>`;
export const lens = (r = 24): string => `<circle r="${r}" fill="#dff1ff" fill-opacity=".45" stroke-width="5"/><path d="M${r * 0.72} ${r * 0.72}l${r * 0.75} ${r * 0.75}" stroke-width="9"/>`;
export const go = (w = 50, fill: string = C.ink): string => `<path d="M${-w / 2} 0h${w}M${w / 2 - 11}-9l11 9-11 9" fill="none" stroke="${fill}" stroke-width="5"/>`;
export const bag = (): string => `<rect x="-24" y="-16" width="48" height="36" rx="5" fill="#a5652f"/><path d="M-9-16v-8h18v8" fill="none" stroke-width="4"/><path d="M-24 0h48" stroke-width="2"/>`;
export const folder = (fill = '#f1c66b'): string => `<path d="M-40-26h26l8 9h46v50h-80z" fill="${fill}"/>`;
export const bin = (): string => `<path d="M-20-18h40l-5 44h-30z" fill="#a7a1b8"/><path d="M-25-18h50M-7-25h14" stroke-width="5"/><path d="M-7-8l2 26M7-8l-2 26" stroke-width="2"/>`;
export const gift = (): string => `<rect x="-32" y="-12" width="64" height="42" fill="${C.red}"/><rect x="-37" y="-24" width="74" height="14" fill="${C.red}"/><path d="M0-24v54" stroke="${C.sun}" stroke-width="9"/><path d="M0-24c-26-22-30 0 0 0 30 0 26-22 0 0z" fill="${C.sun}"/>`;
export const heart = (ok = true): string => `<path d="M0 26C-44-4-24-32 0-12 24-32 44-4 0 26z" fill="${ok ? '#ff8f8f' : C.red}"/><path d="M-26 2h13l6-12 9 22 6-10h16" stroke="#fff" stroke-width="3.500" fill="none"/>`;
export const house = (): string => `<path d="M-34 0h68v46h-68z" fill="#fff4dc"/><path d="M-46 4L0-38 46 4z" fill="${C.orange}"/><rect x="-10" y="16" width="20" height="30" fill="#a5652f"/><circle cx="5" cy="32" r="1.500" fill="${C.ink}"/>`;
export const scissors = (): string => `<path d="M-10 12L12-30M10 12L-12-30" stroke-width="6"/><circle cx="-13" cy="20" r="9" fill="none" stroke="${C.red}" stroke-width="6"/><circle cx="13" cy="20" r="9" fill="none" stroke="${C.red}" stroke-width="6"/>`;
export const drip = (): string => `<path d="M0 62V-52h24M-15 62h30" stroke-width="4" fill="none"/><path d="M24-20v22c0 16-10 20-26 24" fill="none" stroke="${C.blue}"/><path d="M13-46h22v22l-6 6H19l-6-6z" fill="${C.sky}"/>`;
/** Two sides that do not agree. */
export const snap = (): string => `<path d="M5-34L-9-6h14L-7 26" fill="none" stroke="${C.red}" stroke-width="7"/>`;
/** Finished years: full blocks with a number, or empty ones. */
export const years = (n: number, full = true): string => Array.from({ length: n }, (_, i) => `<g transform="translate(${(i - (n - 1) / 2) * 25} 0)"><rect x="-11" y="-11" width="22" height="22" rx="3" fill="${full ? C.leaf : '#fff'}"${full ? '' : ' stroke-dasharray="4 4"'}/>${full ? num(0, 6, String(i + 1), 16, '#fff') : num(0, 6, '0', 16, C.red)}</g>`).join('');
/** A rope around two things that are sold together. */
export const rope = (w = 190): string => `<path d="M${-w / 2} 0h${w}" stroke="${C.ink}" stroke-width="11"/><path d="M${-w / 2} 0h${w}" stroke="#c98a4b" stroke-width="6"/><path d="M0 0c-26-26-40 6 0 0 40 6 26-26 0 0M0 0l-13 22M0 0l13 22" fill="none" stroke="${C.ink}" stroke-width="9"/><path d="M0 0c-26-26-40 6 0 0 40 6 26-26 0 0M0 0l-13 22M0 0l13 22" fill="none" stroke="#c98a4b" stroke-width="4"/>`;
/** A phone call: green = it rings, red = you end it. */
export const ring = (fill: string = C.leaf, r = 19): string => `<circle r="${r}" fill="${fill}"/><path d="M-8-9c-5 3-4 9 2 14s11 7 14 2l-6-5-3 3c-3-1-6-4-7-7l3-2z" fill="#fff" stroke="none" transform="${fill === C.red ? 'rotate(135) ' : ''}scale(${r / 17})"/>`;
/** A fishing hook on a line. */
export const hook = (): string => `<path d="M0-44v50c0 20 30 20 30 0l-9 7" fill="none" stroke="${C.ink}" stroke-width="5"/>`;
/** The names on a family card. odd = one of them is a stranger. */
export const names = (odd: boolean): string => paper(118, 124, [0, 1, 2].map((i) => { const x = odd && i === 2; return `<g transform="translate(-36 ${-34 + i * 36})"><circle r="11" fill="${x ? '#ffd9d9' : '#d59a68'}"/>${x ? num(0, 6, '?', 17, C.red) : '<path d="M-10-3c2-11 18-11 20 0-6-5-14-5-20 0z" fill="#241a2e" stroke-width="1"/><path d="M-4 4c3 3 5 3 8 0" fill="none" stroke-width="1.800"/>'}</g><path d="M-14 ${-34 + i * 36}h${x ? 52 : 58 - i * 8}" stroke="${x ? C.red : '#bdb8cc'}" stroke-width="5"/>`; }).join(''));
/** The law: a pair of scales. */
export const scales = (): string => `<path d="M0-30v52M-16 22h32M-30-20h60" fill="none" stroke="${C.blue}" stroke-width="4"/><path d="M-42 2l12-22 12 22a12 9 0 0 1-24 0zM18 2l12-22 12 22a12 9 0 0 1-24 0z" fill="none" stroke="${C.blue}" stroke-width="3"/>`;
/** A box in a form, empty or ticked. */
export const box = (on: boolean, s = 22): string => `<rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="3" fill="#fff"/>${on ? `<path d="M${-s * 0.3} 0l${s * 0.22} ${s * 0.26} ${s * 0.42}-${s * 0.52}" fill="none" stroke="${C.red}" stroke-width="4"/>` : ''}`;
/** Prices of five years, one after the other. */
export const climb = (h: readonly number[], w = 24): string => `${h.map((v, i) => `<rect x="${i * (w + 5)}" y="${-v}" width="${w}" height="${v}" fill="${i === h.length - 1 ? C.red : C.sun}"/>`).join('')}<path d="M-6 0h${h.length * (w + 5) + 6}" stroke-width="4"/>`;
/** A paper with a list: a tick, a cross or a question mark in front of each line. */
export const list = (w: number, h: number, marks: readonly ('tick' | 'cross' | 'why')[], from = -h / 2 + 30, gap = 26): string => paper(w, h, marks.map((m, i) => `<g transform="translate(${-w / 2 + 22} ${from + i * gap})">${m === 'tick' ? tick(9) : m === 'cross' ? cross(9) : why(9)}</g><path d="M${-w / 2 + 38} ${from + i * gap}h${w - 54 - (i % 2 ? 14 : 0)}" stroke="#bdb8cc" stroke-width="4"/>`).join(''));
/** A paper bill. 'old' = crossed out, 'big' = the new sum. */
export const bill = (w: number, h: number, lines: readonly (readonly [string, 'old' | 'big'])[]): string => `<path d="M${-w / 2} ${-h / 2}h${w}v${h - 8}${Array.from({ length: 8 }, (_, i) => `l${-w / 16} ${i % 2 ? -8 : 8}l${-w / 16} 0`).join('')}z" fill="#fff"/><path d="M${-w / 2 + 14} ${-h / 2 + 22}h${w - 28}M${-w / 2 + 14} ${h / 2 - 60}h${w - 28}M${-w / 2 + 14} ${h / 2 - 44}h${w - 28}M${-w / 2 + 14} ${h / 2 - 28}h${w - 60}" stroke="#bdb8cc" stroke-width="4"/>${lines.map(([s, how], i) => (how === 'old' ? `${num(0, -h / 2 + 60 + i * 40, s, 18, '#6d6880')}<path d="M-40 ${-h / 2 + 54 + i * 40}h80" stroke="${C.red}" stroke-width="3"/>` : num(0, -h / 2 + 64 + i * 40, s, 23, C.red))).join('')}`;
/** Two gate leaves, closed. In step 2 they stand open. */
export const gate = (x: number, y: number): string => {
  const shut = (d: number) => `<path d="M0-46h${d * 38}v92h${-d * 38}z" fill="#c9c4d8"/><path d="M${d * 10}-46v92M${d * 20}-46v92M${d * 30}-46v92" stroke-width="3"/>`;
  const open = (d: number) => `<path d="M0-46L${d * 15}-58v116L0 46z" fill="#c9c4d8"/><path d="M${d * 5}-50v100M${d * 10}-54v108" stroke-width="2.500"/>`;
  return [-1, 1].map((d) => at('01', x + d * 40, y + 6, shut(-d)) + at('2', x + d * 40, y + 6, open(-d))).join('') + `<path d="M${x - 44} ${y - 50}v104M${x + 44} ${y - 50}v104" stroke-width="8"/>`;
};
/** A tank with your cover. h = how full it is in each step, from 0 to 1. */
export const tank = (x: number, y: number, h: readonly [number, number, number], name: T4 = ['Your cover', 'आपकी बीमा राशि', 'आपका कवर', 'Aapka cover'], when: Poses = [1]): string => { const id = uid(); return k(x, y, `<clipPath id="${id}"><path d="M-34-40h68v80h-68z"/></clipPath><path d="M-34-40h68v80h-68z" fill="#fff"/><g clip-path="url(#${id})" stroke="none">${k(0, 0, `<path d="M-40-40q10-5 20 0t20 0 20 0 20 0v90h-80z" fill="${C.sky}"/>`, ...(h.map((v) => [0, (1 - v) * 80] as const) as unknown as Poses))}</g><path d="M-34-40v80h68v-80" fill="none"/><path d="M-38-40h76" stroke-width="7"/>${word(0, 60, name, 14)}`, ...when); };

/* ---------- the room ---------- */
export const WALL = { hospital: ['#dcf0ea', '#a9d3c7'], company: ['#e2ebfb', '#b7c7e6'], agent: ['#fdf0d5', '#e2c69c'], bank: ['#eef3d6', '#c8d29a'], online: ['#ebe4fa', '#c5b6e8'], card: ['#ffe8d4', '#e6bb95'], stranger: ['#fbe3e6', '#deb0b7'] } as const;
export const room = (g: keyof typeof WALL, body: string, back = ''): string => `<rect width="520" height="270" fill="${WALL[g][0]}"/><rect y="230" width="520" height="40" fill="${WALL[g][1]}"/>${back}<g stroke="${C.ink}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;
/** The other person is far away, on the phone: the wall is cut in two. */
export const line = (): string => '<path d="M0 0h196l-14 34 26 40-30 44 26 46-24 48 14 58H0z" fill="#d2c5f0"/>';
/** Head and shoulders of one person, for a round picture. Middle at 0,0. */
export const portrait = (l: Look): string => still(0, () => `<g transform="translate(-140 -224) scale(1.4)">${them(l, { face: 'smile' })}</g>`);
