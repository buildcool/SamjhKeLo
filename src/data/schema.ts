/** One text in the 4 styles, always in this order: English, Hindi, everyday Hindi, Hinglish. */
export type T4 = readonly [string, string, string, string];
export const LANGS = ['en', 'hi', 'bolchaal', 'hinglish'] as const;
export type Lang = (typeof LANGS)[number];
export const li = (l: Lang) => LANGS.indexOf(l);

export interface Quiz { q: T4; a: readonly T4[]; right: number; why: T4 }
export interface Term {
  id: string; level: 1 | 2 | 3; order: number;
  /** key of the moving picture in src/lib/visuals.ts */
  visual: string;
  name: T4; line: T4; story: T4; number: T4;
  /** text: the exact English line. said: the same full line in Hindi, everyday Hindi and Hinglish (nothing left out). plain: what it means. */
  clause: { text: string; said: readonly [string, string, string]; source: keyof typeof SOURCES; plain: T4 };
  trap: T4; ask: T4; quiz: readonly Quiz[];
  /** other official places used for the facts in this lesson */
  sources?: readonly (keyof typeof SOURCES)[];
  /** the day a person or a script last compared the facts with the source */
  checked: string;
}

/** Who plays the trick. */
export const SIDES = ['hospital', 'company', 'agent', 'bank', 'online', 'card', 'stranger'] as const;
export type Side = (typeof SIDES)[number];
/**
 * How sure a case is. proved: a court, commission or authority decided. official: government check, audit or notice. police: arrest or charge, not decided yet.
 * claimed: somebody says so. study, rule, news: as the word says. closed: looked at, and nothing was proved.
 */
export const PROOFS = ['proved', 'official', 'police', 'claimed', 'study', 'rule', 'news', 'closed'] as const;
export type Proof = (typeof PROOFS)[number];
/** No names of companies, hospitals or people here. They are in the private repo under the same id. A link only for official papers, laws and studies. */
export interface Case { id: string; kind: Proof; /** yyyy, yyyy-mm or yyyy-mm-dd */ d: string; text: T4; src: string; url?: string }
export interface Trick {
  /** also the key of its picture in src/visuals/tricks */
  id: string; who: Side; name: T4;
  /** the two speech bubbles: they say it, you answer */
  hear: T4; tell: T4;
  /** 1 how it starts, 2 what really happens, 3 what you do */
  steps: readonly [T4, T4, T4];
  signs: readonly T4[]; safe: readonly T4[]; cases: readonly Case[];
  /** lessons that explain the words */
  learn: readonly string[]; checked: string;
  /** Whose help steps fit, if not those of `who`. */
  help?: Side;
}

/**
 * Real papers stay unnamed in public until a lawyer agrees (docs/DECISIONS.md, D4).
 * The names and policy codes are in the owner's private plan page.
 */
export const SOURCES = {
  irdai2024: { label: ['Official IRDAI rules for health insurance, May 2024', 'स्वास्थ्य बीमा के लिए IRDAI के आधिकारिक नियम, मई 2024', 'हेल्थ इंश्योरेंस के लिए IRDAI के सरकारी नियम, मई 2024', 'Health insurance ke liye IRDAI ke official rules, May 2024'], url: 'https://irdai.gov.in/document-detail?documentId=4942918' },
  paperA: { label: ['A real policy paper, 2025-26 (paper A)', 'एक वास्तविक पॉलिसी दस्तावेज़, 2025-26 (दस्तावेज़ A)', 'एक असली पॉलिसी का पेपर, 2025-26 (पेपर A)', 'Ek asli policy ka paper, 2025-26 (paper A)'], url: '' },
  paperB: { label: ['A real policy paper (paper B)', 'एक वास्तविक पॉलिसी दस्तावेज़ (दस्तावेज़ B)', 'एक असली पॉलिसी का पेपर (पेपर B)', 'Ek asli policy ka paper (paper B)'], url: '' },
  paperC: { label: ['A real policy paper, 2025 (paper C)', 'एक वास्तविक पॉलिसी दस्तावेज़, 2025 (दस्तावेज़ C)', 'एक असली पॉलिसी का पेपर, 2025 (पेपर C)', 'Ek asli policy ka paper, 2025 (paper C)'], url: '' },
  paperD: { label: ['A real top-up policy paper (paper D)', 'एक वास्तविक टॉप-अप पॉलिसी दस्तावेज़ (दस्तावेज़ D)', 'एक असली टॉप-अप पॉलिसी का पेपर (पेपर D)', 'Ek asli top-up policy ka paper (paper D)'], url: '' },
  paperE: { label: ['Another real top-up policy paper (paper E)', 'एक अन्य वास्तविक टॉप-अप पॉलिसी दस्तावेज़ (दस्तावेज़ E)', 'एक और असली टॉप-अप पॉलिसी का पेपर (पेपर E)', 'Ek aur asli top-up policy ka paper (paper E)'], url: '' },
  paperF: { label: ['Another real policy paper (paper F)', 'एक अन्य वास्तविक पॉलिसी दस्तावेज़ (दस्तावेज़ F)', 'एक और असली पॉलिसी का पेपर (पेपर F)', 'Ek aur asli policy ka paper (paper F)'], url: '' },
  ombudsman: { label: ['Insurance Ombudsman, official page', 'बीमा लोकपाल का आधिकारिक पृष्ठ', 'बीमा लोकपाल का सरकारी पेज', 'Bima Lokpal ka official page'], url: 'https://www.cioins.co.in/Procedure/' },
  gst2025: { label: ['Government answers on GST, September 2025', 'GST पर सरकार के उत्तर, सितंबर 2025', 'GST पर सरकार के जवाब, सितंबर 2025', 'GST par sarkar ke jawab, September 2025'], url: 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202593627501.pdf' },
  tax126: { label: ['Income Tax Department, section 126', 'आयकर विभाग, धारा 126', 'इनकम टैक्स विभाग, धारा 126', 'Income Tax Department, section 126'], url: 'https://www.incometaxindia.gov.in/w/section-126-92' },
} satisfies Record<string, { label: T4; url: string }>;
