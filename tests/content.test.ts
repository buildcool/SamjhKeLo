import { describe, expect, it } from 'vitest';
import { TERMS } from '../src/data/terms';
import { LIFE } from '../src/data/life';
import { VISUALS } from '../src/visuals';
import * as LIFETRY from '../src/data/pages/life-try';
import * as LIFEPAGE from '../src/data/pages/life';
import * as LIFESAVE from '../src/data/pages/life-save';
import * as LIFESAFE from '../src/data/pages/life-safe';
import { SOURCES, type T4 } from '../src/data/schema';
import * as HUB from '../src/data/pages/hub';
import * as QUESTIONS from '../src/data/pages/questions';
import * as SAFE from '../src/data/pages/safe';
import * as XRAY from '../src/data/pages/xray';
import * as SAVE from '../src/data/pages/save';

const texts = (v: unknown, path = ''): [string, T4][] =>
  Array.isArray(v) && v.length === 4 && v.every((x) => typeof x === 'string') ? [[path, v as unknown as T4]]
    : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => texts(x, `${path}.${k}`)) : [];
const deva = /[\u0900-\u097F]/;

describe('every lesson', () => {
  it('level 1 has its 14 terms', () => expect(TERMS.filter((t) => t.level === 1)).toHaveLength(14));
  it('term life: 12 must-know lessons, ids differ from all health lessons, each has its picture', () => {
    expect(LIFE.filter((t) => t.level === 1)).toHaveLength(12);
    expect(new Set([...LIFE, ...TERMS].map((t) => t.id)).size).toBe(LIFE.length + TERMS.length);
    expect(new Set(LIFE.map((t) => `${t.level}-${t.order}`)).size).toBe(LIFE.length);
    for (const t of LIFE) expect(VISUALS[t.visual], t.visual).toBeTruthy();
  });
  it('ids and order are unique', () => {
    expect(new Set(TERMS.map((t) => t.id)).size).toBe(TERMS.length);
    expect(new Set(TERMS.map((t) => `${t.level}-${t.order}`)).size).toBe(TERMS.length);
  });
  it.each([...TERMS, ...LIFE].map((t) => [t.id, t] as const))('%s: 4 styles, right script, same numbers, source, date', (_id, t) => {
    const all = texts(t);
    expect(all.length).toBeGreaterThanOrEqual(8 + 2 * 4);
    for (const [path, x] of all) {
      expect(x.every((s) => s.trim().length > 0), path).toBe(true);
      expect(deva.test(x[0]) || deva.test(x[3]), `${path}: Hindi letters in English or Hinglish`).toBe(false);
      const nums = x.map((s) => (s.match(/₹[\d,]*\d/g) ?? []).sort().join(' '));
      expect(new Set(nums).size, `${path}: rupee amounts differ: ${nums.join(' | ')}`).toBe(1);
    }
    for (const k of ['line', 'story', 'number', 'trap', 'ask'] as const) expect(deva.test(t[k][1]) && deva.test(t[k][2]), k).toBe(true);
    expect(SOURCES[t.clause.source]).toBeTruthy();
    const digits = (s: string) => (s.match(/\d+/g) ?? []).sort().join(' ');
    const [hi, bol, hing] = t.clause.said;
    expect(deva.test(hi) && deva.test(bol) && !deva.test(hing), 'policy line: script').toBe(true);
    for (const s of t.clause.said) for (const n of digits(t.clause.text).split(' ').filter(Boolean)) expect(digits(s).split(' '), `policy line: ${n} is missing`).toContain(n);
    expect(t.checked).toMatch(/^20\d\d-\d\d-\d\d$/);
    expect(t.quiz.length).toBeGreaterThanOrEqual(2);
    for (const q of t.quiz) { expect(q.right).toBeGreaterThanOrEqual(0); expect(q.right).toBeLessThan(q.a.length); }
  });
  it('does not name a company in public (decision D4)', () => {
    const s = JSON.stringify([TERMS, LIFE, LIFEPAGE, LIFETRY, LIFESAVE, LIFESAFE, HUB, QUESTIONS, SAFE, SAVE, XRAY]);
    expect(s).not.toMatch(/zuno|sompo|\bergo\b|niva|bupa|\bcare (classic|health)|hdfc|star health|icici|tata aig|bajaj|acko|HLIP\d|\blic\b|axis max|sbi life|pnb|metlife|shriram|tata aia|pramerica|\d{3}N\d{3}V/i);
  });
});

it.each(Object.entries({ HUB, QUESTIONS, SAFE, SAVE, LIFEPAGE, LIFETRY, LIFESAVE, LIFESAFE, XRAY: { XR: XRAY.XR } }))('page texts %s: 4 styles, right script, same rupee amounts', (_n, m) => {
  const all = texts(m); expect(all.length).toBeGreaterThan(5);
  for (const [path, x] of all) {
    expect(x.every((s) => s.trim().length > 0), path).toBe(true);
    expect(deva.test(x[0]) || deva.test(x[3]), `${path}: Hindi letters in English or Hinglish`).toBe(false);
    expect(new Set(x.map((s) => (s.match(/₹[\d,]*\d/g) ?? []).sort().join(' '))).size, `${path}: rupee amounts differ`).toBe(1);
  }
});
