import type { Lang } from '../data/schema';
/** Writes money the way people say it: ₹1,50,000 becomes "1 lakh 50 thousand rupees". */
export const speakable = (s: string, hindi: boolean): string => {
  const w = hindi ? ['करोड़', 'लाख', 'हज़ार', 'रुपये', 'परसेंट'] : ['crore', 'lakh', 'thousand', 'rupees', 'percent'];
  const say = (n: number) => { const out: string[] = []; for (const [size, name] of [[1e7, w[0]], [1e5, w[1]], [1e3, w[2]]] as const) if (n >= size) { out.push(`${Math.floor(n / size)} ${name}`); n %= size; } if (n || !out.length) out.push(String(n)); return out.join(' '); };
  return s.replace(/₹([\d,]*\d(?:\.\d+)?)( ?(?:lakh|crore|thousand|लाख|करोड़|हज़ार))?/g, (_m, n: string, unit?: string) => { const v = +n.replace(/,/g, ''); return `${unit || !Number.isInteger(v) ? n.replace(/,/g, '') : say(v)}${unit ?? ''} ${w[3]}`; })
    .replace(/(\d)\s?%/g, `$1 ${w[4]}`).replace(/(\d)x\b/g, hindi ? '$1 गुना' : '$1 times').replace(/\s+/g, ' ').trim();
};
/** Short pieces, because some phones stop in the middle of a long text. */
export const pieces = (s: string): string[] => s.split(/(?<=[।.?!])\s+/).map((x) => x.trim()).filter((x) => /[\p{L}\p{N}]/u.test(x));
/** Hinglish is written with English letters, so its everyday Hindi twin is read aloud. */
export const voiceText = (l: Lang): Lang => (l === 'hinglish' ? 'bolchaal' : l);
export const pickVoice = <V extends { lang: string; localService?: boolean }>(voices: readonly V[], hindi: boolean): V | undefined => {
  const is = (re: RegExp) => voices.filter((v) => re.test(v.lang.replace('_', '-'))); const list = hindi ? is(/^hi/i) : [...is(/^en-IN/i), ...is(/^en/i)];
  return list.find((v) => v.localService) ?? list[0];
};
