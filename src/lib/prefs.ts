import { LANGS } from '../data/schema';
import { LANG_CODE } from '../visuals/kit';

/** Every setting has a fixed list of values, so broken saved data can never break the page. */
export const PREFS = { lang: LANGS as readonly string[], view: ['motion', 'still', 'text'], speed: ['normal', 'slow'], size: ['normal', 'big'], layout: ['steps', 'all'], /** light first, so it is what a new visitor sees */ theme: ['light', 'dark', 'device'] } as const;
export type Pref = keyof typeof PREFS;
export const KEY = 'skl-prefs';
export const getPref = (k: Pref): string => document.documentElement.dataset[k] ?? PREFS[k][0]!;
/** The colour of the phone's own bar follows the chosen theme. The page head does the same before the first drawing. */
const bar = (v: string): void => document.querySelectorAll<HTMLMetaElement>('meta[data-bar]').forEach((m) => { m.media = v === 'device' ? `(prefers-color-scheme: ${m.dataset.bar})` : v === m.dataset.bar ? 'all' : 'not all'; });
export const setPref = (k: Pref, v: string): void => {
  if (!(PREFS[k] as readonly string[]).includes(v)) return;
  const d = document.documentElement;
  d.dataset[k] = v;
  if (k === 'lang') delete d.dataset.ask;
  if (k === 'theme') bar(v);
  d.lang = LANG_CODE[LANGS.indexOf(getPref('lang') as (typeof LANGS)[number])] ?? 'en-IN';
  d.classList.toggle('stepped', getPref('layout') === 'steps' && !!document.querySelector('.lesson'));
  try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries((Object.keys(PREFS) as Pref[]).map((x) => [x, getPref(x)])))); } catch { /* private window */ }
  document.dispatchEvent(new CustomEvent('skl:pref', { detail: k }));
};

/** Lists of ticked boxes (trap finder, claim steps). Only on this device. */
export const getTicks = (page: string): string[] => { try { const m = JSON.parse(localStorage.getItem(`skl-${page}`) ?? '[]'); return Array.isArray(m) ? m.filter((x) => typeof x === 'string') : []; } catch { return []; } };
export const setTicks = (page: string, ids: string[]): void => { try { localStorage.setItem(`skl-${page}`, JSON.stringify(ids)); } catch { /* private window */ } };

const MARKS = 'skl-marks';
export type Marks = Record<string, number>;
/** Marks are saved per question: 1 = right on the first try, 0 = not yet. */
export const getMarks = (): Marks => { try { const m = JSON.parse(localStorage.getItem(MARKS) ?? '{}'); return m && typeof m === 'object' && !Array.isArray(m) ? m : {}; } catch { return {}; } };
export const setMark = (id: string, v: number): void => { try { localStorage.setItem(MARKS, JSON.stringify({ ...getMarks(), [id]: v })); } catch { /* private window */ } };
