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
  life2024: { label: ['Official IRDAI rules for life insurance, June 2024 (copy)', 'जीवन बीमा के लिए IRDAI के आधिकारिक नियम, जून 2024 (प्रति)', 'लाइफ इंश्योरेंस के लिए IRDAI के सरकारी नियम, जून 2024 (कॉपी)', 'Life insurance ke liye IRDAI ke official rules, June 2024 (copy)'], url: 'https://taxguru.in/wp-content/uploads/2024/06/Master-Circular-is-issued-under-the-provisions-Of-Section-34.pdf' },
  protect2024: { label: ['Official IRDAI rules to protect customers, September 2024 (copy)', 'ग्राहकों की सुरक्षा के लिए IRDAI के आधिकारिक नियम, सितंबर 2024 (प्रति)', 'ग्राहकों की सेफ्टी के लिए IRDAI के सरकारी नियम, सितंबर 2024 (कॉपी)', 'Customers ki safety ke liye IRDAI ke official rules, September 2024 (copy)'], url: 'https://elpee.co.in/irdai-master-circular-on-protection-of-policyholders-interest-2024/' },
  act: { label: ['Insurance Act, sections 38, 39 and 45, as printed in policy papers', 'बीमा अधिनियम, धारा 38, 39 और 45, जैसा पॉलिसी दस्तावेज़ों में छपा है', 'इंश्योरेंस एक्ट, धारा 38, 39 और 45, जैसा पॉलिसी के पेपर में छपा है', 'Insurance Act, section 38, 39 aur 45, jaisa policy ke paper mein chhapa hai'], url: '' },
  handbook: { label: ['Official IRDAI Handbook 2024-25, tables 14, 15 and 28', 'IRDAI की आधिकारिक हैंडबुक 2024-25, तालिका 14, 15 और 28', 'IRDAI की सरकारी हैंडबुक 2024-25, टेबल 14, 15 और 28', 'IRDAI ki official handbook 2024-25, table 14, 15 aur 28'], url: 'https://irdai.gov.in/handbook-of-indian-insurance' },
  mwp: { label: ['Married Women’s Property Act, 1874, section 6 (copy)', 'विवाहित महिला संपत्ति अधिनियम, 1874, धारा 6 (प्रति)', 'मैरिड विमेन्स प्रॉपर्टी एक्ट, 1874, धारा 6 (कॉपी)', 'Married Women’s Property Act, 1874, section 6 (copy)'], url: 'https://www.advocatekhoj.com/library/bareacts/marriedwomensproperty/6.php' },
  tax15: { label: ['Income-tax Act, 2025, Schedule XV (copy)', 'आयकर अधिनियम, 2025, अनुसूची XV (प्रति)', 'इनकम टैक्स एक्ट, 2025, शेड्यूल XV (कॉपी)', 'Income-tax Act, 2025, Schedule XV (copy)'], url: 'https://www.taxsutra.com/lsi/act/section/print/147480' },
  tax2: { label: ['Income-tax Act, 2025, Schedule II (copy)', 'आयकर अधिनियम, 2025, अनुसूची II (प्रति)', 'इनकम टैक्स एक्ट, 2025, शेड्यूल II (कॉपी)', 'Income-tax Act, 2025, Schedule II (copy)'], url: 'https://www.taxsutra.com/lsi/act/section/print/147392' },
  lifeA: { label: ['A real term plan paper (life paper A)', 'एक वास्तविक टर्म प्लान का दस्तावेज़ (जीवन दस्तावेज़ A)', 'एक असली टर्म प्लान का पेपर (लाइफ पेपर A)', 'Ek asli term plan ka paper (life paper A)'], url: '' },
  lifeB: { label: ['A real term plan paper (life paper B)', 'एक वास्तविक टर्म प्लान का दस्तावेज़ (जीवन दस्तावेज़ B)', 'एक असली टर्म प्लान का पेपर (लाइफ पेपर B)', 'Ek asli term plan ka paper (life paper B)'], url: '' },
  lifeC: { label: ['A real term plan paper (life paper C)', 'एक वास्तविक टर्म प्लान का दस्तावेज़ (जीवन दस्तावेज़ C)', 'एक असली टर्म प्लान का पेपर (लाइफ पेपर C)', 'Ek asli term plan ka paper (life paper C)'], url: '' },
  lifeD: { label: ['A real term plan paper (life paper D)', 'एक वास्तविक टर्म प्लान का दस्तावेज़ (जीवन दस्तावेज़ D)', 'एक असली टर्म प्लान का पेपर (लाइफ पेपर D)', 'Ek asli term plan ka paper (life paper D)'], url: '' },
  lifeE: { label: ['A real term plan paper (life paper E)', 'एक वास्तविक टर्म प्लान का दस्तावेज़ (जीवन दस्तावेज़ E)', 'एक असली टर्म प्लान का पेपर (लाइफ पेपर E)', 'Ek asli term plan ka paper (life paper E)'], url: '' },
  lifeF: { label: ['A real term plan paper (life paper F)', 'एक वास्तविक टर्म प्लान का दस्तावेज़ (जीवन दस्तावेज़ F)', 'एक असली टर्म प्लान का पेपर (लाइफ पेपर F)', 'Ek asli term plan ka paper (life paper F)'], url: '' },
  lifeG: { label: ['A real term plan paper (life paper G)', 'एक वास्तविक टर्म प्लान का दस्तावेज़ (जीवन दस्तावेज़ G)', 'एक असली टर्म प्लान का पेपर (लाइफ पेपर G)', 'Ek asli term plan ka paper (life paper G)'], url: '' },
} satisfies Record<string, { label: T4; url: string }>;
