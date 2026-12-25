import { expect } from 'vitest';
import type { T4 } from '../src/data/schema';
export const deva = /[\u0900-\u097F]/;
/** All texts in 4 styles inside something, with the way to each one. */
export const texts = (v: unknown, path = ''): [string, T4][] => Array.isArray(v) && v.length === 4 && v.every((x) => typeof x === 'string') ? [[path, v as unknown as T4]] : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => k !== 'learn').flatMap(([k, x]) => texts(x, `${path}.${k}`)) : [];
export const nums = (s: string) => (s.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((x) => x.replace(/,/g, '')).sort().join(' ');
export const fine = (path: string, x: T4) => {
  expect(x.every((s) => s.trim().length > 0), path).toBe(true);
  expect(deva.test(x[0]) || deva.test(x[3]), `${path}: Hindi letters in English or Hinglish`).toBe(false);
  expect(new Set(x.map(nums)).size, `${path}: numbers differ: ${x.map(nums).join(' | ')}`).toBe(1);
  for (const s of x) expect(s, path).not.toMatch(/—|…| {2}|\bbest\b/i);
};
/** General brand words. The full list of names that must not be here is checked from outside this public repo. */
export const NAMES = /zuno|sompo|\bergo\b|niva|bupa|\bcare (classic|health|supreme)|star health|icici|tata aig|bajaj|acko|digit insurance|aditya|cholamandalam|manipal|fortis|\bmax\b|apollo|\bmr\.? [A-Z]|\bdr\.? [A-Z]/i;
