import { LANGS, type T4 } from '../data/schema';
import type { Split } from '../lib/engine';

export type State = Record<string, number>;
export type Control =
  | { kind: 'slider'; key: string; label: T4; min: number; max: number; step: number; show: (v: number) => T4 }
  | { kind: 'choice'; key: string; label: T4; options: readonly { v: number; t: T4 }[] }
  /** each option is one bit of the number */
  | { kind: 'many'; key: string; label: T4; options: readonly T4[] };
export interface Out { money?: Split; big?: T4; say: T4; bad?: boolean }
export interface Visual {
  alt: T4; state: State; controls: readonly Control[]; scene: string;
  /** names of the two money sides, if not "Company pays" and "You pay" */
  who?: readonly [T4, T4];
  /** Moves parts of the drawing. Runs only in the browser. */
  paint: (part: (name: string) => SVGElement, s: State) => void;
  out: (s: State) => Out;
  /** The steps of the Play button. The short videos use the same steps. */
  demo: readonly State[];
}

export const LANG_CODE = ['en-IN', 'hi', 'hi', 'hi-Latn'] as const;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
/** All 4 styles go in the page. CSS shows the chosen one, so switching is instant and works offline. */
export const spans = (t: T4): string => LANGS.map((l, i) => `<span class="l ${l}" lang="${LANG_CODE[i]}">${esc(t[i]!)}</span>`).join('');
export const same = (s: string): T4 => [s, s, s, s];
export const label = (x: number, y: number, t: T4, attr = ''): string =>
  LANGS.map((l, i) => `<text class="l ${l}" lang="${LANG_CODE[i]}" x="${x}" y="${y}" ${attr}>${esc(t[i]!)}</text>`).join('');

/* Drawing kit: flat colours and one dark outline, like an Indian school wall chart. */
export const C = { ink: '#1e1a33', blue: '#0a4fb5', red: '#d01f2e', sun: '#ffd02e', sky: '#8bd3f7', leaf: '#5bb043', orange: '#ff9d5c', skin: '#b9784a', paper: '#fff', cream: '#fdf3dc', teal: '#86c9b9' };
export const wrap = (body: string, back = `<rect width="520" height="270" fill="${C.cream}"/><rect y="222" width="520" height="48" fill="#e6cda8"/>`): string =>
  `${back}<g stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${body}</g>`;
export const words = 'stroke="none" fill="#1e1a33" font-size="15" font-weight="700" text-anchor="middle"';

interface Who { top?: string; low?: string; hair?: string; skin?: string; long?: boolean; s?: number; p?: string }
/** A standing person. x, y is the point between the feet. */
export const person = (x: number, y: number, o: Who = {}): string => {
  const { top = C.blue, low = '#3b3552', hair = '#241a2e', skin = C.skin, long = false, s = 1, p = '' } = o;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g ${p ? `data-p="${p}"` : ''}>
<path d="M-8-40v36M8-40v36" stroke="${low}" stroke-width="11"/><path d="M-13 0h9M4 0h9" stroke-width="6"/>
<path d="${long ? 'M-25-26c2-34 6-60 25-60s23 26 25 60z' : 'M-20-38c-2-36 2-48 20-48s22 12 20 48z'}" fill="${top}"/>
<path d="M-17-76c-9 9-11 20-9 32M17-76c9 9 11 20 9 32" stroke="${skin}" stroke-width="8" fill="none"/>
${long ? `<path d="M-17-108c-8 18-6 38-3 50" stroke="${hair}" stroke-width="9" fill="none"/>` : ''}
<circle cy="-104" r="19" fill="${skin}"/><path d="M-19-104c-4-30 42-30 38 0-8-13-29-13-38 0z" fill="${hair}"/>
<circle cx="-7" cy="-102" r="1.7" fill="${C.ink}"/><circle cx="7" cy="-102" r="1.7" fill="${C.ink}"/>
<path class="ok" d="M-6-94c4 5 8 5 12 0" fill="none"/><path class="bad" d="M-6-91c4-5 8-5 12 0" fill="none"/></g></g>`;
};
export const hospital = (x: number, y: number, s = 1): string => `<g transform="translate(${x} ${y}) scale(${s})">
<rect x="-45" y="-86" width="90" height="86" fill="#fff"/><rect x="-52" y="-94" width="104" height="10" fill="${C.sky}"/>
<rect x="-12" y="-28" width="24" height="28" fill="${C.sky}"/><path d="M-33-66h14v14h-14zM19-66h14v14H19zM-33-40h14v14h-14zM19-40h14v14H19z" fill="${C.sky}"/>
<path d="M0-72v22M-11-61h22" stroke="${C.red}" stroke-width="8"/></g>`;
export const office = (x: number, y: number, s = 1): string => `<g transform="translate(${x} ${y}) scale(${s})">
<rect x="-38" y="-104" width="76" height="104" fill="${C.blue}"/><path d="M-24-90h12v12h-12zM12-90h12v12H12zM-24-66h12v12h-12zM12-66h12v12H12zM-24-42h12v12h-12zM12-42h12v12H12z" fill="${C.sun}"/><rect x="-10" y="-22" width="20" height="22" fill="${C.cream}"/></g>`;
export const move = (e: SVGElement, x: number, y = 0, more = '') => { e.style.transform = `translate(${x}px,${y}px) ${more}`; };
export const show = (e: SVGElement, on: boolean) => { e.style.opacity = on ? '1' : '0'; };
export const text = (e: SVGElement, s: string) => { e.textContent = s; };
