import type { T4 } from '../data/schema';
import { bonus, capped, refill, rs, yearlyCover, type BonusRule } from '../lib/engine';
import { C, label, move, person, same, show, text, words, wrap, type Visual } from './kit';

/* Pictures for level 2, "choose better". */
export const t = (...x: [string, string, string, string]): T4 => x;
/** Picture words in another size. */
export const big = (n: number) => words.replace(/font-size="\d+"/, `font-size="${n}"`);
export const tick = (x: number, y: number, p: string) => `<g data-p="${p}"><circle cx="${x}" cy="${y}" r="32" fill="${C.leaf}"/><path d="M${x - 15} ${y + 1}l11 13 20-25" stroke="#fff" stroke-width="8" fill="none"/></g>`;
export const cross = (x: number, y: number, p: string) => `<g data-p="${p}"><circle cx="${x}" cy="${y}" r="32" fill="${C.red}"/><path d="M${x - 13} ${y - 13}l26 26M${x + 13} ${y - 13}l-26 26" stroke="#fff" stroke-width="8"/></g>`;

/** A picture with ready cases: pick one, see if it is paid. */
export interface Case { t: T4; ok: boolean; say: T4; icon: string }
export const cases = (alt: T4, ask: T4, list: readonly Case[], who = person(84, 254, { top: C.leaf, s: 1.1 })): Visual => ({
  alt, state: { i: 0 },
  controls: [{ kind: 'choice', key: 'i', label: ask, options: list.map((c, v) => ({ v, t: c.t })) }],
  scene: wrap(`${who}<rect x="164" y="50" width="196" height="172" rx="10" fill="#fff"/>${list.map((c, i) => `<g data-p="c${i}">${c.icon}</g>`).join('')}${tick(434, 130, 'yes')}${cross(434, 130, 'no')}`),
  paint: (p, s) => { list.forEach((_, i) => show(p('c' + i), i === s.i)); const ok = list[s.i!]!.ok; show(p('yes'), ok); show(p('no'), !ok); },
  out: (s) => ({ bad: !list[s.i!]!.ok, say: list[s.i!]!.say }),
  demo: list.map((_, i) => ({ i })),
});

/* Refill */
const RB = [400000, 400000, 800000];
export const refillV: Visual = {
  alt: t('A water tank that empties with every bill. A tanker comes and fills it again.', 'हर बिल से ख़ाली होती पानी की टंकी। एक टैंकर आकर उसे फिर भरता है।', 'हर बिल से ख़ाली होती पानी की टंकी। टैंकर आकर उसे फिर से भर देता है।', 'Har bill se khaali hoti paani ki tanki. Tanker aakar use phir se bhar deta hai.'),
  state: { r: 1, n: 2 },
  controls: [
    { kind: 'choice', key: 'r', label: t('Refill in the policy', 'पॉलिसी में पुनर्भरण', 'पॉलिसी में रीफिल', 'Policy mein refill'), options: [{ v: 0, t: t('No', 'नहीं', 'नहीं है', 'Nahi hai') }, { v: 1, t: t('Yes', 'हाँ', 'है', 'Hai') }] },
    { kind: 'slider', key: 'n', label: t('Bills this year', 'इस वर्ष के बिल', 'इस साल के बिल', 'Is saal ke bill'), min: 1, max: 3, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`<rect x="40" y="74" width="150" height="148" rx="8" fill="#fff"/><clipPath id="rfl"><rect x="42" y="76" width="146" height="144" rx="6"/></clipPath><g clip-path="url(#rfl)"><g data-p="water"><rect x="40" y="76" width="150" height="150" fill="${C.sky}"/></g></g><rect x="40" y="74" width="150" height="148" rx="8" fill="none"/><path d="M56 74q59-26 118 0" fill="#c9cdd8"/><text x="115" y="156" ${words} data-p="left" style="font-size:25px"></text>
<g data-p="truck"><rect x="216" y="152" width="118" height="54" rx="26" fill="${C.sky}"/><path d="M334 168h26l14 20v18h-40z" fill="${C.orange}"/><path d="M214 206h162"/><circle cx="244" cy="214" r="12" fill="#3b3552"/><circle cx="350" cy="214" r="12" fill="#3b3552"/><path d="M222 160q-20-40-26-74" fill="none" stroke="${C.blue}" stroke-width="7"/></g>
${RB.map((b, i) => `<g data-p="b${i}"><path d="M396 ${28 + i * 64}h108v50l-13-7-14 7-14-7-13 7-14-7-13 7-14-7-13 7z" fill="#fff"/><text x="450" y="${57 + i * 64}" ${words} style="font-size:20px">${rs(b)}</text></g>`).join('')}`),
  paint: (p, s) => { const m = refill(500000, RB.slice(0, s.n), !!s.r); move(p('water'), 0, 148 * (1 - m.left / 500000)); text(p('left'), rs(m.left)); show(p('truck'), !!s.r); move(p('truck'), s.r ? 0 : 140); RB.forEach((_, i) => show(p('b' + i), i < s.n!)); },
  out: (s) => {
    const m = refill(500000, RB.slice(0, s.n), !!s.r);
    const say = s.n === 1
      ? t('First bill ₹4,00,000. The cover of ₹5,00,000 is enough.', 'पहला बिल ₹4,00,000। ₹5,00,000 की बीमा राशि पर्याप्त है।', 'पहला बिल ₹4,00,000 का। ₹5,00,000 का कवर काफी है।', 'Pehla bill ₹4,00,000 ka. ₹5,00,000 ka cover kaafi hai.')
      : s.n === 2
        ? s.r ? t('Second bill ₹4,00,000. Only ₹1,00,000 was left, so the refill adds the other ₹3,00,000.', 'दूसरा बिल ₹4,00,000। केवल ₹1,00,000 बचे थे, इसलिए शेष ₹3,00,000 पुनर्भरण से मिले।', 'दूसरा बिल ₹4,00,000 का। बस ₹1,00,000 बचे थे, तो बाकी ₹3,00,000 रीफिल से आए।', 'Doosra bill ₹4,00,000 ka. Bas ₹1,00,000 bache the, toh baaki ₹3,00,000 refill se aaye.')
          : t('Second bill ₹4,00,000. Only ₹1,00,000 was left. The other ₹3,00,000 is yours.', 'दूसरा बिल ₹4,00,000। केवल ₹1,00,000 बचे थे। शेष ₹3,00,000 आप देंगे।', 'दूसरा बिल ₹4,00,000 का। बस ₹1,00,000 बचे थे। बाकी ₹3,00,000 आपकी जेब से।', 'Doosra bill ₹4,00,000 ka. Bas ₹1,00,000 bache the. Baaki ₹3,00,000 aapki jeb se.')
        : s.r ? t('Third bill ₹8,00,000. For one claim the refill gives at most ₹5,00,000. The other ₹3,00,000 is yours.', 'तीसरा बिल ₹8,00,000। एक दावे में पुनर्भरण अधिकतम ₹5,00,000 देता है। शेष ₹3,00,000 आप देंगे।', 'तीसरा बिल ₹8,00,000 का। एक क्लेम में रीफिल ज़्यादा से ज़्यादा ₹5,00,000 देता है। बाकी ₹3,00,000 आपकी जेब से।', 'Teesra bill ₹8,00,000 ka. Ek claim mein refill zyada se zyada ₹5,00,000 deta hai. Baaki ₹3,00,000 aapki jeb se.')
          : t('Third bill ₹8,00,000. The tank is empty, so all of this bill is yours.', 'तीसरा बिल ₹8,00,000। टंकी ख़ाली है, इसलिए यह पूरा बिल आप देंगे।', 'तीसरा बिल ₹8,00,000 का। टंकी ख़ाली है, तो ये पूरा बिल आपका।', 'Teesra bill ₹8,00,000 ka. Tanki khaali hai, toh ye poora bill aapka.');
    return { money: m, bad: m.you > 0, say };
  },
  demo: [{ r: 1, n: 1 }, { r: 0, n: 2 }, { r: 1, n: 2 }, { r: 1, n: 3 }],
};

/* Bonus */
const RULES: { rule: BonusRule; t: T4; say: T4 }[] = [
  { rule: { perYear: 100, max: 1000 }, t: t('Up to 10 times', '10 गुना तक', '10 गुना तक', '10 guna tak'), say: t('Paper A: cover you did not use moves to the next year. The top is 10 times, and it depends on your age and plan when you buy.', 'दस्तावेज़ A: बिना उपयोग हुई बीमा राशि अगले वर्ष में जुड़ती है। अधिकतम 10 गुना, जो ख़रीदते समय की आयु और प्लान पर निर्भर है।', 'पेपर A: जो कवर यूज़ नहीं हुआ, वो अगले साल में जुड़ जाता है। ज़्यादा से ज़्यादा 10 गुना, वो भी लेते टाइम की उम्र और प्लान के हिसाब से।', 'Paper A: jo cover use nahi hua, woh agle saal mein jud jaata hai. Zyada se zyada 10 guna, woh bhi lete time ki umar aur plan ke hisaab se.') },
  { rule: { perYear: 50, max: 100 }, t: t('50% a year, top 100%', 'प्रति वर्ष 50%, अधिकतम 100%', 'हर साल 50%, हद 100%', 'Har saal 50%, hadd 100%'), say: t('Paper B: 50% is added each year. It stops at 100%, so it is full after 2 years.', 'दस्तावेज़ B: हर वर्ष 50% जुड़ता है। 100% पर रुक जाता है, यानी 2 वर्ष में पूरा।', 'पेपर B: हर साल 50% जुड़ता है। 100% पर रुक जाता है, मतलब 2 साल में फुल।', 'Paper B: har saal 50% judta hai. 100% par ruk jaata hai, matlab 2 saal mein full.') },
  { rule: { perYear: 25, max: 150 }, t: t('25% a year, top 150%', 'प्रति वर्ष 25%, अधिकतम 150%', 'हर साल 25%, हद 150%', 'Har saal 25%, hadd 150%'), say: t('Paper C: 25% is added for each year without a claim, up to 150%. After a claim, the next year it goes down by the same step.', 'दस्तावेज़ C: बिना दावे वाले हर वर्ष 25% जुड़ता है, अधिकतम 150%। दावा होने पर अगले वर्ष उतना ही घटता है।', 'पेपर C: जिस साल क्लेम नहीं, उस साल 25% जुड़ता है, 150% तक। क्लेम हुआ, तो अगले साल उतना ही कम हो जाता है।', 'Paper C: jis saal claim nahi, us saal 25% judta hai, 150% tak. Claim hua, toh agle saal utna hi kam ho jaata hai.') },
];
const TEN = 1000000;
export const bonusV: Visual = {
  alt: t('A tower of cover. The dark part is the cover you pay for. The light part is the bonus that grows with years.', 'बीमा राशि की मीनार। गहरा भाग वह है जिसका आप भुगतान करते हैं। हल्का भाग वर्षों के साथ बढ़ता बोनस है।', 'कवर का एक टावर। गहरा हिस्सा वो जिसके आप पैसे भरते हैं। हल्का हिस्सा बोनस, जो सालों के साथ बढ़ता है।', 'Cover ka ek tower. Gehra hissa woh jiske aap paise bharte hain. Halka hissa bonus, jo saalon ke saath badhta hai.'),
  state: { k: 0, y: 3 },
  controls: [
    { kind: 'choice', key: 'k', label: t('Bonus rule in 3 real papers', '3 वास्तविक दस्तावेज़ों के बोनस नियम', '3 असली पेपर के बोनस रूल', '3 asli paper ke bonus rule'), options: RULES.map((r, v) => ({ v, t: r.t })) },
    { kind: 'slider', key: 'y', label: t('Years without a claim', 'बिना दावे के वर्ष', 'बिना क्लेम के साल', 'Bina claim ke saal'), min: 0, max: 10, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${person(80, 254, { top: '#ff7a1a', long: true, s: 1.05 })}<rect data-p="bon" x="190" width="130" height="10" fill="${C.sky}" class="grow"/><rect x="190" y="204" width="130" height="18" fill="${C.blue}"/><path d="M336 213h14"/><text x="356" y="222" ${words.replace('middle', 'start')} style="font-size:22px">${rs(TEN)}</text>
<g data-p="bl"><path d="M336 0h14"/><text x="356" y="7" ${words.replace('middle', 'start')} style="font-size:22px" data-p="bt"></text></g>${label(80, 44, t('Year', 'वर्ष', 'साल', 'Saal'), big(22))}<text x="80" y="84" ${big(42)} data-p="yr"></text><g data-p="cap"><path d="M176 0h158" stroke="${C.red}" stroke-width="4" stroke-dasharray="9 7"/></g>`),
  paint: (p, s) => {
    const r = RULES[s.k!]!.rule; const b = bonus(TEN, r, s.y!); const h = (n: number) => (n / TEN) * 17.4; text(p('yr'), String(s.y));
    const e = p('bon'); move(e, 0, 204 - h(b)); e.style.height = `${h(b)}px`; show(e, b > 0);
    move(p('bl'), 0, 204 - Math.max(12, h(b) / 2)); show(p('bl'), b > 0); text(p('bt'), '+ ' + rs(b)); move(p('cap'), 0, 204 - h((TEN * r.max) / 100));
  },
  out: (s) => { const r = RULES[s.k!]!; const all = rs(TEN + bonus(TEN, r.rule, s.y!)); return { big: t(`Total cover ${all}`, `कुल बीमा राशि ${all}`, `टोटल कवर ${all}`, `Total cover ${all}`), say: r.say }; },
  demo: [{ k: 0, y: 1 }, { k: 0, y: 10 }, { k: 1, y: 10 }, { k: 2, y: 10 }],
};

/* Small limit inside the cover */
const LIMITS = [
  { n: 40000, t: t('Cataract, one eye', 'मोतियाबिंद, एक आँख', 'मोतियाबिंद, एक आँख', 'Motiyabind, ek aankh') },
  { n: 65000, t: t('Hernia', 'हर्निया', 'हर्निया', 'Hernia') },
  { n: 100000, t: t('One knee', 'एक घुटना', 'एक घुटना', 'Ek ghutna') },
];
export const smallLimit: Visual = {
  alt: t('A tall blue frame is the full cover. Inside it, a low red ceiling is the limit for one treatment. The bill goes above the ceiling.', 'ऊँचा नीला ढाँचा पूरी बीमा राशि है। उसके भीतर नीची लाल छत एक इलाज की सीमा है। बिल छत से ऊपर जाता है।', 'ऊँचा नीला फ्रेम पूरा कवर है। अंदर नीची लाल छत एक इलाज की लिमिट है। बिल छत से ऊपर निकल जाता है।', 'Ooncha neela frame poora cover hai. Andar neechi laal chhat ek ilaaj ki limit hai. Bill chhat se upar nikal jaata hai.'),
  state: { k: 0, b: 70 },
  controls: [
    { kind: 'choice', key: 'k', label: t('Treatment (total cover ₹5,00,000)', 'इलाज (कुल बीमा राशि ₹5,00,000)', 'इलाज (टोटल कवर ₹5,00,000)', 'Ilaaj (total cover ₹5,00,000)'), options: LIMITS.map((l, v) => ({ v, t: l.t })) },
    { kind: 'slider', key: 'b', label: t('Bill', 'बिल', 'बिल', 'Bill'), min: 30, max: 150, step: 10, show: (v) => same(rs(v * 1000)) },
  ],
  scene: wrap(`${person(62, 254, { top: C.leaf, hair: '#9a96a6', s: 1.05 })}<path d="M150 222V14M390 222V14" stroke="${C.blue}" stroke-width="9"/><path d="M150 14h240" stroke="${C.blue}" stroke-width="9" stroke-dasharray="16 12"/>${label(292, 40, t('Cover ₹5,00,000', 'बीमा राशि ₹5,00,000', 'कवर ₹5,00,000', 'Cover ₹5,00,000'), big(20))}
<rect data-p="blue" x="200" width="96" height="10" fill="${C.blue}" class="grow"/><rect data-p="red" x="200" width="96" height="10" fill="${C.red}" class="grow"/><g data-p="top"><path d="M156 0h228" stroke="${C.red}" stroke-width="6"/><text x="352" y="22" ${big(17)} data-p="lt"></text>${label(352, -9, t('Limit', 'सीमा', 'लिमिट', 'Limit'), big(18))}</g>`),
  paint: (p, s) => {
    const l = LIMITS[s.k!]!.n; const m = capped(s.b! * 1000, l); const h = (n: number) => n / 900;
    const bar = (e: SVGElement, from: number, n: number) => { move(e, 0, 222 - h(from + n)); e.style.height = `${h(n)}px`; show(e, n > 0); };
    bar(p('blue'), 0, m.company); bar(p('red'), m.company, m.you); move(p('top'), 0, 222 - h(l)); text(p('lt'), rs(l));
  },
  out: (s) => { const l = LIMITS[s.k!]!.n; const m = capped(s.b! * 1000, l); return { money: m, bad: m.you > 0, say: m.you
    ? t(`The cover is ₹5,00,000, but this treatment stops at ${rs(l)}. ${rs(m.you)} is yours.`, `बीमा राशि ₹5,00,000 है, पर इस इलाज की सीमा ${rs(l)} है। ${rs(m.you)} आप देंगे।`, `कवर ₹5,00,000 का है, पर इस इलाज की लिमिट ${rs(l)} है। ${rs(m.you)} आपकी जेब से।`, `Cover ₹5,00,000 ka hai, par is ilaaj ki limit ${rs(l)} hai. ${rs(m.you)} aapki jeb se.`)
    : t(`This bill is inside the limit of ${rs(l)}.`, `यह बिल ${rs(l)} की सीमा के भीतर है।`, `ये बिल ${rs(l)} की लिमिट के अंदर है।`, `Ye bill ${rs(l)} ki limit ke andar hai.`) }; },
  demo: [{ k: 0, b: 40 }, { k: 0, b: 70 }, { k: 1, b: 90 }, { k: 2, b: 150 }],
};

/* Day care */
const hrs = (n: number) => t(`${n} hours`, `${n} घंटे`, `${n} घंटे`, `${n} ghante`);
const clock = (h: T4, hand: string) => `<circle cx="262" cy="118" r="46" fill="${C.cream}"/><path d="M262 118V84M262 118l${hand}" stroke-width="5"/>${label(262, 204, h, big(24))}`;
export const dayCare: Visual = cases(
  t('A clock shows how long the treatment takes. A tick or a cross shows if it counts.', 'घड़ी बताती है कि इलाज में कितना समय लगा। सही या ग़लत का निशान बताता है कि वह गिना जाएगा या नहीं।', 'घड़ी बताती है कि इलाज में कितना टाइम लगा। सही या गलत का निशान बताता है कि पैसा मिलेगा या नहीं।', 'Ghadi batati hai ki ilaaj mein kitna time laga. Sahi ya galat ka nishaan batata hai ki paisa milega ya nahi.'),
  t('What was done?', 'क्या हुआ?', 'क्या करवाया?', 'Kya karwaya?'),
  [
    { t: t('Cataract operation', 'मोतियाबिंद का ऑपरेशन', 'मोतियाबिंद का ऑपरेशन', 'Motiyabind ka operation'), ok: true, icon: clock(hrs(3), '30 18'), say: t('A real operation that once needed a night in hospital. It counts, after any waiting period and up to any limit.', 'असली ऑपरेशन, जिसमें पहले रात भर रुकना पड़ता था। यह गिना जाता है, प्रतीक्षा अवधि और सीमा के अनुसार।', 'असली ऑपरेशन है, पहले इसमें रात रुकना पड़ता था। ये कवर है, बस वेटिंग और लिमिट चेक कर लो।', 'Asli operation hai, pehle isme raat rukna padta tha. Ye cover hai, bas waiting aur limit check kar lo.') },
    { t: t('Dialysis', 'डायलिसिस', 'डायलिसिस', 'Dialysis'), ok: true, icon: clock(hrs(4), '34 0'), say: t('Paper B names dialysis and chemotherapy in its day care cover, even though you go home the same day.', 'दस्तावेज़ B अपने डे केयर में डायलिसिस और कीमोथेरेपी का नाम लिखता है, चाहे आप उसी दिन घर लौट जाएँ।', 'पेपर B के डे केयर में डायलिसिस और कीमो का नाम लिखा है, चाहे उसी दिन घर आ जाओ।', 'Paper B ke day care mein dialysis aur chemo ka naam likha hai, chahe usi din ghar aa jao.') },
    { t: t('Only a scan and tests', 'केवल स्कैन और जाँच', 'सिर्फ स्कैन और टेस्ट', 'Sirf scan aur test'), ok: false, icon: clock(hrs(24), '0 34'), say: t('Paper A does not pay if you were admitted only for tests and had no treatment, even for a full day.', 'केवल जाँच के लिए भर्ती हुए और कोई इलाज नहीं हुआ, तो दस्तावेज़ A भुगतान नहीं करता, चाहे पूरा दिन लगे।', 'सिर्फ टेस्ट के लिए एडमिट हुए और इलाज कुछ नहीं हुआ, तो पेपर A पैसा नहीं देता, चाहे पूरा दिन रुके हों।', 'Sirf test ke liye admit hue aur ilaaj kuch nahi hua, toh paper A paisa nahi deta, chahe poora din ruke hon.') },
    { t: t('Doctor visit', 'डॉक्टर से परामर्श', 'डॉक्टर को दिखाया', 'Doctor ko dikhaya'), ok: false, icon: clock(t('20 min', '20 मिनट', '20 मिनट', '20 minute'), '-26 22'), say: t('You were not admitted. This is OPD, and day care cover does not include it.', 'आप भर्ती नहीं हुए। यह OPD है और डे केयर में शामिल नहीं है।', 'आप एडमिट नहीं हुए। ये OPD है, डे केयर में नहीं आता।', 'Aap admit nahi hue. Ye OPD hai, day care mein nahi aata.') },
  ]);

/* Treatment at home */
const NEED: T4[] = [t('Doctor advised treatment at home', 'डॉक्टर ने घर पर इलाज की सलाह दी', 'डॉक्टर ने घर पर इलाज लिखा', 'Doctor ne ghar par ilaaj likha'), t('Doctor checks every day', 'डॉक्टर हर दिन जाँच करता है', 'डॉक्टर रोज़ चेक करता है', 'Doctor roz check karta hai'), t('Daily chart, signed', 'हस्ताक्षर वाला दैनिक चार्ट', 'रोज़ का चार्ट, साइन किया हुआ', 'Roz ka chart, sign kiya hua')];
export const homeCare: Visual = {
  alt: t('A house with a bed. Three papers must be on the wall before the company pays.', 'बिस्तर वाला एक घर। कंपनी के भुगतान से पहले दीवार पर तीन काग़ज़ चाहिए।', 'एक घर में बेड लगा है। कंपनी पैसा दे, इसके लिए दीवार पर तीन पेपर चाहिए।', 'Ek ghar mein bed laga hai. Company paisa de, iske liye deewar par teen paper chahiye.'),
  state: { m: 1 },
  controls: [{ kind: 'many', key: 'm', label: t('Tap what you have', 'जो आपके पास है उसे चुनिए', 'जो आपके पास है उस पर टैप करो', 'Jo aapke paas hai us par tap karo'), options: NEED }],
  scene: wrap(`<path d="M36 222V104L200 26l164 78v118z" fill="#fff"/><path d="M20 112L200 24l180 88" fill="none" stroke="${C.orange}" stroke-width="13"/><path d="M70 212v-44M70 192h150v20M220 212v-20" fill="none" stroke-width="7" stroke="#7c4a26"/><rect x="78" y="170" width="142" height="24" rx="10" fill="${C.sky}"/><circle cx="94" cy="160" r="15" fill="${C.skin}"/><path d="M79 158c0-22 30-22 30 0-8-9-22-9-30 0z" fill="#9a96a6"/>
${person(300, 222, { top: '#ffffff', s: 0.95 })}<path d="M290 164v14M310 164v14" stroke="${C.blue}" stroke-width="4"/>${[0, 1, 2].map((i) => `<g data-p="p${i}"><rect x="${126 + i * 48}" y="88" width="38" height="48" fill="${C.sun}"/><path d="M${133 + i * 48} 101h24M${133 + i * 48} 111h24M${133 + i * 48} 121h15"/></g>`).join('')}${tick(446, 130, 'yes')}${cross(446, 130, 'no')}`),
  paint: (p, s) => { [0, 1, 2].forEach((i) => { const on = !!(s.m! & (1 << i)); show(p('p' + i), on); move(p('p' + i), 0, on ? 0 : -40); }); show(p('yes'), s.m === 7); show(p('no'), s.m !== 7); },
  out: (s) => { const miss = NEED.filter((_, i) => !(s.m! & (1 << i))); const j = (k: number) => miss.map((x) => x[k]).join(', '); return { bad: miss.length > 0, say: miss.length
    ? t(`Still missing: ${j(0)}. Without all three, this can be refused.`, `अभी शेष: ${j(1)}। तीनों के बिना दावा अस्वीकार हो सकता है।`, `अभी बाकी: ${j(2)}। तीनों नहीं हुए, तो क्लेम रिजेक्ट हो सकता है।`, `Abhi baaki: ${j(3)}. Teeno nahi hue, toh claim reject ho sakta hai.`)
    : t('All three are there. Home treatment can be claimed. A BP or oxygen machine you buy is still not paid in paper A.', 'तीनों मौजूद हैं। घर के इलाज का दावा हो सकता है। ख़रीदी हुई BP या ऑक्सीजन मशीन का पैसा दस्तावेज़ A फिर भी नहीं देता।', 'तीनों हैं। घर के इलाज का क्लेम हो सकता है। पर खरीदी हुई बीपी या ऑक्सीजन मशीन का पैसा पेपर A फिर भी नहीं देता।', 'Teeno hain. Ghar ke ilaaj ka claim ho sakta hai. Par kharidi hui BP ya oxygen machine ka paisa paper A phir bhi nahi deta.') }; },
  demo: [{ m: 1 }, { m: 3 }, { m: 7 }],
};

/* OPD */
const slip = (i: number) => { const x = 166 + (i % 6) * 57; const y = i < 6 ? 60 : 142; return `<g data-p="v${i}"><rect x="${x}" y="${y}" width="46" height="62" rx="4" fill="${C.red}"/><rect data-p="w${i}" x="${x}" y="${y}" width="46" height="62" rx="4" fill="${C.blue}"/><path d="M${x + 23} ${y + 14}v18M${x + 14} ${y + 23}h18" stroke="#fff" stroke-width="5"/><path d="M${x + 10} ${y + 46}h26" stroke="#fff"/></g>`; };
export const opd: Visual = {
  alt: t('One slip for every doctor visit in a year. Blue slips are paid by the OPD cover. Red slips are paid by you.', 'वर्ष की हर डॉक्टर मुलाक़ात की एक पर्ची। नीली पर्चियाँ OPD कवर देता है। लाल आप देते हैं।', 'साल भर में डॉक्टर को जितनी बार दिखाया, उतनी पर्चियाँ। नीली OPD कवर से, लाल आपकी जेब से।', 'Saal bhar mein doctor ko jitni baar dikhaya, utni parchiyaan. Neeli OPD cover se, laal aapki jeb se.'),
  state: { o: 0, n: 6 },
  controls: [
    { kind: 'choice', key: 'o', label: t('OPD cover', 'OPD कवर', 'OPD कवर', 'OPD cover'), options: [{ v: 0, t: t('Not taken', 'नहीं लिया', 'नहीं लिया', 'Nahi liya') }, { v: 1, t: t('Taken, limit ₹5,000', 'लिया, सीमा ₹5,000', 'लिया, लिमिट ₹5,000', 'Liya, limit ₹5,000') }] },
    { kind: 'slider', key: 'n', label: t('Doctor visits in a year, ₹1,000 each', 'वर्ष में डॉक्टर से मुलाक़ातें, हर एक ₹1,000', 'साल में डॉक्टर को कितनी बार दिखाया, हर बार ₹1,000', 'Saal mein doctor ko kitni baar dikhaya, har baar ₹1,000'), min: 1, max: 12, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${person(82, 254, { top: '#ff7a1a', long: true, s: 1.1 })}${Array.from({ length: 12 }, (_, i) => slip(i)).join('')}`),
  paint: (p, s) => { for (let i = 0; i < 12; i++) { show(p('v' + i), i < s.n!); show(p('w' + i), !!s.o && i < 5); } },
  out: (s) => { const m = yearlyCover(s.o ? 5000 : 0, Array<number>(s.n!).fill(1000)); return { money: m, bad: m.you > 0, say: !s.o
    ? t('A normal health policy starts when you are admitted. Clinic visits come from your pocket.', 'सामान्य स्वास्थ्य पॉलिसी भर्ती होने पर शुरू होती है। क्लिनिक की फ़ीस आप देते हैं।', 'नॉर्मल हेल्थ पॉलिसी एडमिट होने पर काम आती है। क्लिनिक का खर्चा आपकी जेब से।', 'Normal health policy admit hone par kaam aati hai. Clinic ka kharcha aapki jeb se.')
    : m.you ? t('The OPD limit is used up. The visits after that are yours.', 'OPD की सीमा पूरी हो गई। उसके बाद की फ़ीस आप देंगे।', 'OPD की लिमिट ख़त्म हो गई। उसके बाद का खर्चा आपका।', 'OPD ki limit khatam ho gayi. Uske baad ka kharcha aapka.')
      : t('Inside the OPD limit. The add-on pays for these visits.', 'OPD की सीमा के भीतर। इन मुलाक़ातों का भुगतान ऐड-ऑन करता है।', 'OPD की लिमिट के अंदर है। इनका पैसा ऐड-ऑन देता है।', 'OPD ki limit ke andar hai. Inka paisa add-on deta hai.') }; },
  demo: [{ o: 0, n: 6 }, { o: 1, n: 4 }, { o: 1, n: 10 }],
};
