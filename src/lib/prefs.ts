import { LANGS } from '../data/schema';
import { LANG_CODE } from '../visuals/kit';

/** Every setting has a fixed list of values, so broken saved data can never break the page. */
export const PREFS = { lang: LANGS as readonly string[], view: ['motion', 'still', 'text'], speed: ['normal', 'slow'], size: ['normal', 'big'], layout: ['steps', 'all'] } as const;
export type Pref = keyof typeof PREFS;
export const KEY = 'skl-prefs';
export const getPref = (k: Pref): string => document.documentElement.dataset[k] ?? PREFS[k][0]!;
export const setPref = (k: Pref, v: string): void => {
  if (!(PREFS[k] as readonly string[]).includes(v)) return;
  const d = document.documentElement;
  d.dataset[k] = v;
  d.lang = LANG_CODE[LANGS.indexOf(getPref('lang') as (typeof LANGS)[number])] ?? 'en-IN';
  d.classList.toggle('stepped', getPref('layout') === 'steps' && !!document.querySelector('.lesson'));
  try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries((Object.keys(PREFS) as Pref[]).map((x) => [x, getPref(x)])))); } catch { /* private window */ }
  document.dispatchEvent(new CustomEvent('skl:pref', { detail: k }));
};

const MARKS = 'skl-marks';
export type Marks = Record<string, number>;
/** Marks are saved per question: 1 = right on the first try, 0 = not yet. */
export const getMarks = (): Marks => { try { const m = JSON.parse(localStorage.getItem(MARKS) ?? '{}'); return m && typeof m === 'object' && !Array.isArray(m) ? m : {}; } catch { return {}; } };
export const setMark = (id: string, v: number): void => { try { localStorage.setItem(MARKS, JSON.stringify({ ...getMarks(), [id]: v })); } catch { /* private window */ } };
