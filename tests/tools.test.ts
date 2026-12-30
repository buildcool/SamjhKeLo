import { describe, expect, it } from 'vitest';
import { LIFE } from '../src/data/life';
import { LIFE_SAMPLE, SAMPLE, XR_LIFE } from '../src/data/pages/xray';
import { TERMS } from '../src/data/terms';
import { pickVoice, pieces, speakable } from '../src/lib/speak';
import { around, isScanned, LIFE_RULES, RULES, scan } from '../src/lib/xray';

describe('policy X-ray', () => {
  const by = (pages: string[]) => Object.fromEntries(scan(pages).map((f) => [f.id, f]));
  it('finds the lines of the sample with the right page', () => {
    const f = by(SAMPLE); expect(f['room-rent']).toMatchObject({ page: 1 }); expect(f['co-pay']!.line).toMatch(/^Co-payment: A co-payment of 20%/); expect(f['old-illness']!.line).toContain('36 months'); expect(f['small-limits']!.line).toContain('40,000'); expect(f['before-after']!.page).toBe(3); expect(f.late!.page).toBe(4); expect(f.maternity).toBeUndefined();
  });
  it('reads a term plan with its own rules', () => {
    const f = Object.fromEntries(scan(LIFE_SAMPLE, LIFE_RULES).map((x) => [x.id, x])); expect(f['life-cover']!.line).toContain('105%'); expect(f['missed-payment']!.line).toMatch(/^Grace Period: 30 days/); expect(f.revival!.line).toContain('within 5 years'); expect(f['not-paid']).toMatchObject({ page: 3 }); expect(f['not-paid']!.line).toContain('12 months');
    expect(f['return-days']!.line).toContain('within 30 days'); expect(f['three-years']!.line).toContain('three years'); expect(f['stop-early']!.line).toContain('No surrender value'); expect(f['family-claim']!.page).toBe(4); expect(f['serious-illness']).toBeUndefined();
    expect(XR_LIFE[0]).toContain(`${LIFE_RULES.length} important`); expect(new Set(LIFE_RULES.map((r) => r.id)).size).toBe(LIFE_RULES.length); for (const r of LIFE_RULES) expect(LIFE.some((t) => t.id === r.id), r.id).toBe(true);
  });
  it('prefers the real condition over a definition and an index', () => {
    const f = by(['Contents: Co-payment ........ 14 Deductible ...... 15', 'Co-payment means a cost sharing requirement under a health insurance policy.', 'The insured shall bear a Co-payment of 20% per Claim.']); expect(f['co-pay']!.page).toBe(3);
  });
  it('does not take a notice period for bills before hospital', () => expect(by(['You can migrate the policy by applying at least 30 days before the policy renewal date.'])['before-after']).toBeUndefined());
  it('knows a photo file, empty pages and odd letters', () => { expect(isScanned(['', '  ', 'Page 1'])).toBe(true); expect(isScanned(SAMPLE)).toBe(false); expect(scan([])).toEqual([]); expect(scan(['\u0000\u0001 %%% '])).toEqual([]); });
  it('keeps a line short', () => { const t = 'word '.repeat(400); expect(around(t, 900, 4).length).toBeLessThan(360); });
  it('every rule has a lesson, or is the last-days rule', () => { for (const r of RULES) expect(r.id === 'late' || TERMS.some((t) => t.id === r.id), r.id).toBe(true); });
});
describe('reading aloud', () => {
  it('says money the Indian way', () => {
    expect(speakable('₹1,50,000 and 20%', false)).toBe('1 lakh 50 thousand rupees and 20 percent'); expect(speakable('₹1,00,00,000', true)).toBe('1 करोड़ रुपये'); expect(speakable('₹8,250', true)).toBe('8 हज़ार 250 रुपये'); expect(speakable('₹0', false)).toBe('0 rupees'); expect(speakable('₹50 लाख तक', true)).toBe('50 लाख रुपये तक');
  });
  it('cuts text into sentences', () => expect(pieces('एक बात। दूसरी बात? Third.  ! ')).toEqual(['एक बात।', 'दूसरी बात?', 'Third.']));
  it('picks a voice of the right language only', () => {
    const v = [{ lang: 'en-US', localService: true }, { lang: 'en_IN', localService: false }, { lang: 'hi-IN', localService: false }];
    expect(pickVoice(v, true)!.lang).toBe('hi-IN'); expect(pickVoice(v.slice(0, 2), true)).toBeUndefined(); expect(pickVoice([v[1]!], false)!.lang).toBe('en_IN');
  });
});
