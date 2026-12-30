import { BACK, earlyMax, earlyPart, instalment, paidBy, PRICE, risingCover, smartExit, twoLives, worthLater, type PayWay } from '../lib/life';
import { rs } from '../lib/engine';
import { cases, t } from './choose';
import { bag, fade, home, kid, maa, papa, paper, umbrella } from './life';
import { C, label, move, office, person, same, show, text, words, wrap, type Visual } from './kit';

/* Pictures for the level "choose" of term life insurance. */
const CR = 10000000, LAKH = 100000;
export const bar = (x: number, w: number, p: string, fill: string, h = 170) => `<clipPath id="k${p}"><rect x="${x}" y="${222 - h}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#k${p})"><g data-p="${p}"><rect x="${x + 1.5}" y="${222 - h + 1.5}" width="${w - 3}" height="${h + 10}" rx="5" fill="${fill}"/></g></g>`;
/** big enough to read on a phone */
export const big = words.replace('font-size="15"', 'font-size="20"');
export const lift = (e: SVGElement, part: number, h = 170) => move(e, 0, h * (1 - Math.max(0, Math.min(1, part))));
export const num = (x: number, y: number, p: string, size = 22) => `<text x="${x}" y="${y}" ${words} data-p="${p}" style="font-size:${size}px"></text>`;
/** 20 or 40 boxes, one for each year */
export const boxes = (n: number, cols: number, x: number, y: number, w: number, h: number, size = 15) => Array.from({ length: n }, (_, i) => {
  const a = x + (i % cols) * (w + 6), b = y + Math.floor(i / cols) * (h + 7);
  return `<g><rect x="${a}" y="${b}" width="${w}" height="${h}" rx="5" fill="#fff"/><rect data-p="y${i}" x="${a}" y="${b}" width="${w}" height="${h}" rx="5" fill="${C.sun}"/><text x="${a + w / 2}" y="${b + h / 2 + 5}" ${words} style="font-size:${size}px">${i + 1}</text></g>`;
}).join('');
export const fill = (e: SVGElement, c: string) => { e.style.fill = c; };

/** 1. Money back: same notes, less strength */
const back: Visual = {
  alt: t('Two towers. All premiums paid, and what that money can still buy at the end.', 'दो मीनारें। दिए गए सभी प्रीमियम, और अंत में उस पैसे से कितना ख़रीदा जा सकता है।', 'दो टावर। भरे हुए सारे प्रीमियम, और आखिर में उस पैसे में कितना आएगा।', 'Do tower. Bhare hue saare premium, aur aakhir mein us paise mein kitna aayega.'),
  state: { r: 6 },
  controls: [{ kind: 'slider', key: 'r', label: t('Prices rise each year by', 'महँगाई प्रति वर्ष', 'महंगाई हर साल', 'Mehngaai har saal'), min: 0, max: 8, step: 1, show: (v) => same(`${v}%`) }],
  scene: wrap(`${person(66, 254, { top: '#8a8fa3', hair: '#cfcfd6', s: 1.05 })}${bar(160, 110, 'a', C.sun)}${bar(350, 110, 'b', C.leaf)}${num(215, 40, 'na')}<g data-p="lb">${num(405, 210, 'nb')}</g>${label(215, 246, t('comes back', 'वापस मिला', 'वापस मिला', 'wapas mila'), big)}${label(405, 246, t('its worth today', 'आज का मूल्य', 'आज की कीमत', 'aaj ki keemat'), big)}`),
  paint: (p, s) => { const w = worthLater(BACK.total, BACK.years, s.r); lift(p('a'), 1); lift(p('b'), w / BACK.total); text(p('na'), rs(BACK.total)); text(p('nb'), rs(w)); move(p('lb'), 0, -170 * (w / BACK.total)); },
  out: (s) => { const w = worthLater(BACK.total, BACK.years, s.r), y = rs(BACK.yearly), n = BACK.years; return { bad: s.r! > 0, big: same(rs(w)), say: s.r
    ? t(`${y} a year for ${n} years. ${rs(BACK.total)} comes back, but it buys only what ${rs(w)} buys today.`, `${n} वर्ष तक ${y} प्रति वर्ष। ${rs(BACK.total)} वापस मिलते हैं, पर उनसे उतना ही आता है जितना आज ${rs(w)} से।`, `${n} साल तक ${y} साल के। ${rs(BACK.total)} वापस मिलते हैं, पर उनमें उतना ही आता है जितना आज ${rs(w)} में।`, `${n} saal tak ${y} saal ke. ${rs(BACK.total)} wapas milte hain, par unme utna hi aata hai jitna aaj ${rs(w)} mein.`)
    : t('If prices never rose, the money would keep its strength. In real life they rise. Move the slider.', 'यदि महँगाई न बढ़े, तो पैसे की ताक़त बनी रहती। वास्तव में वह बढ़ती है। स्लाइडर चलाइए।', 'महंगाई कभी न बढ़े, तो पैसे की ताकत बनी रहे। असल में वो बढ़ती है। स्लाइडर चलाओ।', 'Mehngaai kabhi na badhe, toh paise ki taakat bani rahe. Asal mein wo badhti hai. Slider chalao.') }; },
  demo: [{ r: 0 }, { r: 3 }, { r: 6 }, { r: 8 }],
};

/** 2. Four ways to pay, and what is already paid when it happens */
const WAYS: PayWay[] = ['yearly', 'stop5', 'stop10', 'once'], LEN = [20, 15, 10, 1];
const pay: Visual = {
  alt: t('20 boxes for 20 years. Yellow years are paid years.', '20 वर्षों के लिए 20 खाने। पीले वर्षों में भुगतान होता है।', '20 साल के 20 डिब्बे। पीले सालों में पैसे भरे।', '20 saal ke 20 dibbe. Peele saalon mein paise bhare.'),
  state: { w: 0, y: 20 },
  controls: [
    { kind: 'choice', key: 'w', label: t('How do you pay?', 'भुगतान कैसे?', 'पैसे कैसे भरोगे?', 'Paise kaise bharoge?'), options: [{ v: 0, t: t('All 20 years', 'पूरे 20 वर्ष', 'पूरे 20 साल', 'Poore 20 saal') }, { v: 1, t: t('15 years', '15 वर्ष', '15 साल', '15 saal') }, { v: 2, t: t('10 years', '10 वर्ष', '10 साल', '10 saal') }, { v: 3, t: t('Once', 'एक बार', 'एक ही बार', 'Ek hi baar') }] },
    { kind: 'slider', key: 'y', label: t('Papa lives until year', 'पापा किस वर्ष तक जीवित हैं', 'पापा किस साल तक रहे', 'Papa kis saal tak rahe'), min: 1, max: 20, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${papa(62, 252, 1.1, 'papa')}${boxes(20, 5, 146, 28, 62, 40, 21)}`),
  paint: (p, s) => { for (let i = 0; i < 20; i++) { fill(p('y' + i), i >= s.y! ? '#d5d3cc' : i < LEN[s.w!]! ? C.sun : C.sky); } fade(p('papa'), s.y === 20); },
  out: (s) => { const w = WAYS[s.w!]!, one = rs(PRICE[30][w]), all = rs(paidBy(w, s.y!)); return { big: same(all), say: s.y === 20
    ? t(`${one} each time, ${all} in all 20 years. Blue years: covered, but nothing to pay.`, `हर बार ${one}, 20 वर्षों में कुल ${all}। नीले वर्ष: बीमा चालू, भुगतान नहीं।`, `हर बार ${one}, 20 साल में कुल ${all}। नीले साल: कवर चालू, पर कुछ नहीं भरना।`, `Har baar ${one}, 20 saal mein kul ${all}. Neele saal: cover chaalu, par kuch nahi bharna.`)
    : t(`${all} was paid until then. The family gets ${rs(CR)} in every way to pay.`, `तब तक ${all} दिए गए। हर तरीक़े में परिवार को ${rs(CR)} मिलते हैं।`, `तब तक ${all} भरे। हर तरीके में घरवालों को ${rs(CR)} मिलते हैं।`, `Tab tak ${all} bhare. Har tareeke mein gharwalon ko ${rs(CR)} milte hain.`) }; },
  demo: [{ w: 0, y: 20 }, { w: 2, y: 20 }, { w: 3, y: 20 }, { w: 3, y: 2 }, { w: 0, y: 2 }],
};

/** 3. At once or in parts */
const outV: Visual = {
  alt: t('The family gets one big bag, or a smaller bag every year.', 'परिवार को एक बड़ी थैली मिलती है, या हर वर्ष छोटी थैली।', 'घरवालों को एक बड़ी थैली मिलती है, या हर साल एक छोटी थैली।', 'Gharwalon ko ek badi thaili milti hai, ya har saal ek chhoti thaili.'),
  state: { h: 1, y: 10 },
  controls: [
    { kind: 'choice', key: 'h', label: t('How does the money come?', 'पैसा कैसे आता है?', 'पैसा कैसे आए?', 'Paisa kaise aaye?'), options: [{ v: 0, t: t('All at once', 'एकमुश्त', 'सब एक साथ', 'Sab ek saath') }, { v: 1, t: t('Half and half', 'आधा-आधा', 'आधा-आधा', 'Aadha-aadha') }, { v: 2, t: t('All in parts', 'सब किस्तों में', 'सब किस्तों में', 'Sab kiston mein') }] },
    { kind: 'slider', key: 'y', label: t('Years of parts', 'किस्तों के वर्ष', 'कितने साल किस्तें', 'Kitne saal kistein'), min: 5, max: 15, step: 5, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${maa(48, 252)}${kid(100)}${bag(188, 220, 'big', 1.35)}${bag(188, 220, 'half', 0.95)}${Array.from({ length: 15 }, (_, i) => bag(290 + (i % 5) * 46, 86 + Math.floor(i / 5) * 64, 'b' + i, 0.46)).join('')}`),
  paint: (p, s) => { show(p('big'), s.h === 0); show(p('half'), s.h === 1); for (let i = 0; i < 15; i++) show(p('b' + i), s.h! > 0 && i < s.y!); },
  out: (s) => { const now = s.h === 0 ? CR : s.h === 1 ? CR / 2 : 0, part = instalment(CR - now, s.y!, 5), n = s.y!, a = rs(now), b = rs(part); return s.h === 0
    ? { big: same(rs(CR)), say: t('Good for a loan. Bad if many people ask for a share. Keep it in the bank for some months before deciding.', 'ऋण के लिए अच्छा। कठिन जब बहुत लोग हिस्सा माँगें। निर्णय से पहले कुछ महीने बैंक में रखिए।', 'लोन के लिए अच्छा। मुश्किल तब, जब बहुत लोग उधार माँगें। कुछ तय करने से पहले कुछ महीने बैंक में रखो।', 'Loan ke liye achha. Mushkil tab, jab bahut log udhaar maangein. Kuch tay karne se pehle kuch mahine bank mein rakho.') }
    : { big: s.h === 1 ? t(`${a} now, then ${b} a year`, `अभी ${a}, फिर ${b} प्रति वर्ष`, `अभी ${a}, फिर ${b} हर साल`, `Abhi ${a}, phir ${b} har saal`) : t(`${b} a year`, `${b} प्रति वर्ष`, `${b} हर साल`, `${b} har saal`), say: t(`For ${n} years. Example with 5% interest. Your paper has its own rate.`, `${n} वर्षों तक। 5% ब्याज का उदाहरण। आपके दस्तावेज़ की अपनी दर होगी।`, `${n} साल तक। 5% ब्याज का उदाहरण है। आपके पेपर का अपना रेट होगा।`, `${n} saal tak. 5% byaaj ka example hai. Aapke paper ka apna rate hoga.`) }; },
  demo: [{ h: 0, y: 10 }, { h: 1, y: 10 }, { h: 2, y: 5 }, { h: 2, y: 15 }],
};

/** 4. Growing cover */
const rise: Visual = {
  alt: t('Two covers side by side. One stays the same, one grows with the years.', 'साथ-साथ दो बीमा राशियाँ। एक समान रहती है, एक वर्षों के साथ बढ़ती है।', 'साथ-साथ दो कवर। एक वही रहता है, एक सालों के साथ बढ़ता है।', 'Saath-saath do cover. Ek wahi rehta hai, ek saalon ke saath badhta hai.'),
  state: { y: 10 },
  controls: [{ kind: 'slider', key: 'y', label: t('Policy year', 'पॉलिसी वर्ष', 'पॉलिसी का साल', 'Policy ka saal'), min: 1, max: 20, step: 1, show: (v) => same(String(v)) }],
  scene: wrap(`${papa(60, 252, 1.05)}${bar(150, 120, 'a', C.sky, 180)}${bar(340, 120, 'b', C.blue, 180)}<g data-p="la">${num(210, 212, 'na')}</g><g data-p="lb">${num(400, 212, 'nb')}</g>${label(210, 246, t('stays the same', 'समान', 'वही रहता है', 'wahi rehta hai'), big)}${label(400, 246, t('grows', 'बढ़ती है', 'बढ़ता है', 'badhta hai'), big)}`),
  paint: (p, s) => { const c = risingCover(CR, s.y!), top = 2.2 * CR; for (const [k, v] of [['a', CR], ['b', c]] as const) { lift(p(k), v / top, 180); move(p('l' + k), 0, (-180 * v) / top); text(p('n' + k), rs(v)); } },
  out: (s) => { const c = rs(risingCover(CR, s.y!)), a = rs(PRICE[30].yearly), b = rs(PRICE[30].rising); return { big: same(c), say: s.y! <= 5
    ? t(`Both pay the same in the first 5 years, but the growing one already costs ${b} instead of ${a}.`, `पहले 5 वर्ष दोनों में समान राशि है, पर बढ़ने वाली का मूल्य अभी से ${a} के बदले ${b} है।`, `पहले 5 साल दोनों में बराबर मिलता है, पर बढ़ने वाले का दाम अभी से ${a} की जगह ${b} है।`, `Pehle 5 saal dono mein barabar milta hai, par badhne wale ka daam abhi se ${a} ki jagah ${b} hai.`)
    : t(`If it happens in year ${s.y}, the growing cover pays ${c}. Yearly price: ${b} instead of ${a}.`, `यदि ${s.y}वें वर्ष में मृत्यु हो, तो बढ़ने वाली राशि ${c} देती है। वार्षिक मूल्य: ${a} के बदले ${b}।`, `${s.y}वें साल में कुछ हुआ, तो बढ़ने वाला कवर ${c} देता है। साल का दाम: ${a} की जगह ${b}।`, `${s.y}ve saal mein kuch hua, toh badhne wala cover ${c} deta hai. Saal ka daam: ${a} ki jagah ${b}.`) }; },
  demo: [{ y: 1 }, { y: 5 }, { y: 10 }, { y: 15 }],
};

/** 5. One more floor for each big day */
const EV = [{ t: t('Wedding', 'विवाह', 'शादी', 'Shaadi'), v: 50 }, { t: t('First child', 'पहला बच्चा', 'पहला बच्चा', 'Pehla bachcha'), v: 25 }, { t: t('Second child', 'दूसरा बच्चा', 'दूसरा बच्चा', 'Doosra bachcha'), v: 25 }, { t: t('Home loan', 'गृह ऋण', 'होम लोन', 'Home loan'), v: 50 }];
const stage: Visual = {
  alt: t('A house that gets one more floor for each big day in life.', 'एक घर जिसमें जीवन के हर बड़े अवसर पर एक मंज़िल जुड़ती है।', 'एक घर जिसमें हर बड़े मौके पर एक मंज़िल जुड़ती है।', 'Ek ghar jisme har bade mauke par ek manzil judti hai.'),
  state: { m: 1 },
  controls: [{ kind: 'many', key: 'm', label: t('What happened?', 'क्या हुआ?', 'क्या-क्या हुआ?', 'Kya kya hua?'), options: EV.map((e) => e.t) }],
  scene: wrap(`${papa(76, 252, 1.05)}<g data-p="m0">${maa(138, 252)}</g><g data-p="k1">${kid(188)}</g><g data-p="k2">${kid(226)}</g><rect x="286" y="180" width="160" height="42" fill="#fff"/><rect x="352" y="190" width="26" height="32" fill="${C.sky}"/>${text0(312, 208)}${EV.map((e, i) => `<g data-p="f${i}"><rect x="286" y="148" width="160" height="32" fill="${[C.orange, C.leaf, C.teal, C.sun][i]}"/><text x="366" y="171" ${big}>+${rs(e.v * LAKH)}</text></g>`).join('')}<g data-p="roof"><path d="M270 180l96-44 96 44z" fill="${C.red}"/></g>`),
  paint: (p, s) => { let n = 0; EV.forEach((_, i) => { const on = !!(s.m! & (1 << i)); show(p('f' + i), on); move(p('f' + i), 0, -32 * n); if (on) n++; }); move(p('roof'), 0, -32 * n); show(p('m0'), !!(s.m! & 1)); show(p('k1'), !!(s.m! & 2)); show(p('k2'), !!(s.m! & 4)); },
  out: (s) => { const more = EV.reduce((a, e, i) => a + (s.m! & (1 << i) ? e.v * LAKH : 0), 0); return { big: same(rs(CR + more)), say: more
    ? t('Allowed without a new health test, if you ask within 6 months of each day. The premium for the new part is extra.', 'बिना नई स्वास्थ्य जाँच के, यदि हर अवसर के 6 महीने के भीतर माँगें। नए भाग का प्रीमियम अलग से देना होता है।', 'नए हेल्थ टेस्ट के बिना, अगर हर मौके के 6 महीने के अंदर माँगो। नए हिस्से का प्रीमियम अलग से लगता है।', 'Naye health test ke bina, agar har mauke ke 6 mahine ke andar maango. Naye hisse ka premium alag se lagta hai.')
    : t('This is the cover from the first day. Tap an event.', 'यह पहले दिन की बीमा राशि है। कोई अवसर चुनिए।', 'ये पहले दिन वाला कवर है। कोई मौका चुनो।', 'Ye pehle din wala cover hai. Koi mauka chuno.') }; },
  demo: [{ m: 0 }, { m: 1 }, { m: 3 }, { m: 7 }, { m: 15 }],
};
function text0(x: number, y: number) { return `<rect x="${x - 14}" y="${y - 16}" width="18" height="18" fill="${C.sun}"/><rect x="${x + 88}" y="${y - 16}" width="18" height="18" fill="${C.sun}"/>`; }

/** 6. When the accident cover pays on top */
const car = (c: string) => `<path d="M186 168h26l20-36h62l22 36h22v26H186z" fill="${c}"/><path d="M240 140h22v26h-36zM270 140h20l16 26h-36z" fill="${C.sky}"/><circle cx="218" cy="196" r="16" fill="#3b3552"/><circle cx="306" cy="196" r="16" fill="#3b3552"/>`;
const acc = cases(
  t('Choose what happened and see if the accident cover pays on top.', 'चुनिए क्या हुआ और देखिए दुर्घटना कवर अतिरिक्त देता है या नहीं।', 'चुनो क्या हुआ, और देखो एक्सीडेंट कवर ऊपर से देता है या नहीं।', 'Chuno kya hua, aur dekho accident cover upar se deta hai ya nahi.'),
  t('Does the accident cover pay on top?', 'क्या दुर्घटना कवर अतिरिक्त देता है?', 'एक्सीडेंट कवर ऊपर से देता है?', 'Accident cover upar se deta hai?'),
  [
    { t: t('Bus accident, death after 10 days', 'बस दुर्घटना, 10 दिन बाद मृत्यु', 'बस हादसा, 10 दिन बाद मौत', 'Bus haadsa, 10 din baad maut'), ok: true, icon: `<rect x="186" y="104" width="150" height="84" rx="10" fill="${C.red}"/><path d="M198 118h28v28h-28zM236 118h28v28h-28zM274 118h28v28h-28z" fill="${C.sky}"/><circle cx="218" cy="192" r="15" fill="#3b3552"/><circle cx="306" cy="192" r="15" fill="#3b3552"/>`, say: t('Yes. The family gets the main cover and the accident cover.', 'हाँ। परिवार को मुख्य राशि और दुर्घटना कवर दोनों मिलते हैं।', 'हाँ। घरवालों को मेन कवर और एक्सीडेंट कवर दोनों मिलते हैं।', 'Haan. Gharwalon ko main cover aur accident cover dono milte hain.') },
    { t: t('Heart attack while driving', 'गाड़ी चलाते हुए दिल का दौरा', 'गाड़ी चलाते हुए हार्ट अटैक', 'Gaadi chalate hue heart attack'), ok: false, icon: `${car(C.blue)}<path d="M262 116c-24-16-32-26-29-38 4-11 19-12 29 0 10-12 25-11 29 0 3 12-5 22-29 38z" fill="${C.red}"/>`, say: t('Only the main cover. The cause was an illness.', 'केवल मुख्य राशि। कारण बीमारी थी।', 'सिर्फ़ मेन कवर। वजह बीमारी थी।', 'Sirf main cover. Wajah bimari thi.') },
    { t: t('Driver was drunk', 'चालक ने शराब पी थी', 'ड्राइवर ने शराब पी थी', 'Driver ne sharaab pi thi'), ok: false, icon: `<path d="M250 72h24v32q16 12 16 30v66h-56v-66q0-18 16-30z" fill="${C.leaf}"/><rect x="236" y="142" width="52" height="30" fill="#fff"/>`, say: t('Only the main cover. Alcohol is on the "not paid" list of the accident cover.', 'केवल मुख्य राशि। शराब दुर्घटना कवर की "भुगतान नहीं" सूची में है।', 'सिर्फ़ मेन कवर। शराब एक्सीडेंट कवर की "पैसा नहीं" वाली लिस्ट में है।', 'Sirf main cover. Sharaab accident cover ki "paisa nahi" wali list mein hai.') },
    { t: t('Fall in the mountains, climbing', 'पर्वतारोहण में गिरना', 'पहाड़ चढ़ते हुए गिरना', 'Pahaad chadhte hue girna'), ok: false, icon: `<path d="M172 214l62-116 34 56 24-34 60 94z" fill="${C.teal}"/><path d="M234 98l18 30-16 10-16-12z" fill="#fff"/>`, say: t('Only the main cover. Climbing, diving and racing are often left out.', 'केवल मुख्य राशि। पर्वतारोहण, गोताखोरी और रेसिंग प्रायः शामिल नहीं होते।', 'सिर्फ़ मेन कवर। पहाड़ चढ़ना, डाइविंग और रेसिंग अक्सर बाहर होते हैं।', 'Sirf main cover. Pahaad chadhna, diving aur racing aksar baahar hote hain.') },
    { t: t('Death 8 months after the accident', 'दुर्घटना के 8 महीने बाद मृत्यु', 'हादसे के 8 महीने बाद मौत', 'Haadse ke 8 mahine baad maut'), ok: false, icon: paper(204, 62, 116, 148, `<path d="M0 34h116" /><text x="58" y="104" ${words} style="font-size:42px">180</text><path d="M28 124h60" stroke-width="5"/>`), say: t('Only the main cover. In this paper the limit is 180 days.', 'केवल मुख्य राशि। इस दस्तावेज़ में सीमा 180 दिन है।', 'सिर्फ़ मेन कवर। इस पेपर में लिमिट 180 दिन है।', 'Sirf main cover. Is paper mein limit 180 din hai.') },
  ], `${maa(70, 252)}${kid(124)}`);

/** 7. Advance or extra */
const ill: Visual = {
  alt: t('Money after a serious illness. It is cut from the family’s bag, or it is a second bag.', 'गंभीर बीमारी पर पैसा। यह परिवार की थैली से कटता है, या दूसरी थैली है।', 'गंभीर बीमारी पर पैसा। ये घरवालों की थैली से कटता है, या दूसरी थैली है।', 'Gambhir bimari par paisa. Ye gharwalon ki thaili se katta hai, ya doosri thaili hai.'),
  state: { k: 0, d: 1 },
  controls: [
    { kind: 'choice', key: 'k', label: t('Which kind?', 'कौन सा प्रकार?', 'कौन सा वाला?', 'Kaun sa wala?'), options: [{ v: 0, t: t('Advance', 'अग्रिम', 'एडवांस', 'Advance') }, { v: 1, t: t('Extra', 'अतिरिक्त', 'एक्स्ट्रा', 'Extra') }] },
    { kind: 'choice', key: 'd', label: t('Is the illness found?', 'क्या बीमारी का पता चला?', 'बीमारी निकली?', 'Bimari nikli?'), options: [{ v: 0, t: t('No', 'नहीं', 'नहीं', 'Nahi') }, { v: 1, t: t('Yes', 'हाँ', 'हाँ', 'Haan') }] },
  ],
  scene: wrap(`<rect x="24" y="176" width="150" height="42" rx="6" fill="#fff"/><path d="M24 150v74M174 196v28" stroke-width="7"/><g data-p="bed"><circle cx="56" cy="160" r="17" fill="${C.skin}"/><path d="M39 156c2-22 32-22 34 0-8-9-26-9-34 0z" fill="#241a2e"/><path d="M76 176q48-26 96 0v14H76z" fill="${C.sky}"/></g>${bag(234, 214, 'now', 0.8)}<g data-p="n1">${num(234, 126, 'a')}</g>${maa(480, 252)}${bag(384, 214, 'fam', 1.2)}${num(384, 116, 'b')}${label(234, 246, t('now', 'अभी', 'अभी', 'abhi'), big)}${label(384, 246, t('for the family', 'परिवार के लिए', 'घरवालों के लिए', 'gharwalon ke liye'), big)}`),
  paint: (p, s) => { const e = earlyPart(CR, 25), left = s.d && !s.k ? e.later : CR; show(p('now'), !!s.d); show(p('n1'), !!s.d); show(p('bed'), !!s.d); text(p('a'), rs(e.now)); text(p('b'), rs(left)); p('fam').style.transformOrigin = '384px 214px'; p('fam').style.transform = `scale(${left === CR ? 1 : 0.82})`; },
  out: (s) => { const e = earlyPart(CR, 25); return !s.d
    ? { say: t('No illness: nothing changes. The family’s cover stays full.', 'बीमारी नहीं: कुछ नहीं बदलता। परिवार की राशि पूरी रहती है।', 'बीमारी नहीं: कुछ नहीं बदलता। घरवालों का कवर पूरा रहता है।', 'Bimari nahi: kuch nahi badalta. Gharwalon ka cover poora rehta hai.') }
    : s.k ? { say: t(`${rs(e.now)} now, and the family still has ${rs(CR)}. This kind costs more.`, `अभी ${rs(e.now)}, और परिवार के लिए फिर भी ${rs(CR)}। इस प्रकार का मूल्य अधिक है।`, `अभी ${rs(e.now)}, और घरवालों के लिए फिर भी ${rs(CR)}। ये वाला महंगा पड़ता है।`, `Abhi ${rs(e.now)}, aur gharwalon ke liye phir bhi ${rs(CR)}. Ye wala mehnga padta hai.`) }
      : { bad: true, say: t(`${rs(e.now)} now. For the family ${rs(e.later)} is left.`, `अभी ${rs(e.now)}। परिवार के लिए ${rs(e.later)} बचते हैं।`, `अभी ${rs(e.now)}। घरवालों के लिए ${rs(e.later)} बचते हैं।`, `Abhi ${rs(e.now)}. Gharwalon ke liye ${rs(e.later)} bachte hain.`) }; },
  demo: [{ k: 0, d: 0 }, { k: 0, d: 1 }, { k: 1, d: 1 }],
};

/** 8. Money before death */
const early: Visual = {
  alt: t('Grandfather gets part of the cover while he lives. The rest goes to the family later.', 'दादाजी को जीवित रहते बीमा राशि का भाग मिलता है। शेष बाद में परिवार को जाता है।', 'दादाजी को जीते जी कवर का हिस्सा मिलता है। बाकी बाद में घरवालों को जाता है।', 'Dadaji ko jeete ji cover ka hissa milta hai. Baaki baad mein gharwalon ko jaata hai.'),
  state: { c: 15000000 },
  controls: [{ kind: 'slider', key: 'c', label: t('Life cover', 'जीवन बीमा राशि', 'लाइफ कवर', 'Life cover'), min: 5000000, max: 30000000, step: 5000000, show: (v) => same(rs(v)) }],
  scene: wrap(`${person(66, 254, { top: '#8a8fa3', hair: '#cfcfd6', s: 1.08 })}${bag(176, 216, 'now', 1.15)}${num(176, 120, 'a')}<path d="M242 180h38M268 168l14 12-14 12" fill="none" stroke-width="6"/>${bag(346, 216, 'later', 1.15)}${num(346, 120, 'b')}${maa(436, 254)}${kid(488)}${label(176, 246, t('while he lives', 'जीवित रहते', 'जीते जी', 'jeete ji'), big)}${label(346, 246, t('later', 'बाद में', 'बाद में', 'baad mein'), big)}`),
  paint: (p, s) => { const e = earlyMax(s.c!); text(p('a'), rs(e.now)); text(p('b'), rs(e.later)); fade(p('later'), e.later > 0); },
  out: (s) => { const e = earlyMax(s.c!); return { say: e.later
    ? t(`${rs(e.now)} is the most this paper pays early. ${rs(e.later)} stays for the family.`, `यह दस्तावेज़ पहले अधिकतम ${rs(e.now)} देता है। ${rs(e.later)} परिवार के लिए रहते हैं।`, `ये पेपर पहले ज़्यादा से ज़्यादा ${rs(e.now)} देता है। ${rs(e.later)} घरवालों के लिए रहते हैं।`, `Ye paper pehle zyada se zyada ${rs(e.now)} deta hai. ${rs(e.later)} gharwalon ke liye rehte hain.`)
    : t('The whole cover is paid early. Then nothing more comes after the death. Tell the family.', 'पूरी राशि पहले मिल जाती है। मृत्यु के बाद और कुछ नहीं आता। परिवार को बताइए।', 'पूरा कवर पहले मिल जाता है। मौत के बाद और कुछ नहीं आता। घरवालों को बता दो।', 'Poora cover pehle mil jaata hai. Maut ke baad aur kuch nahi aata. Gharwalon ko bata do.') }; },
  demo: [{ c: 5000000 }, { c: 10000000 }, { c: 15000000 }, { c: 30000000 }],
};

/** 9. Premiums stop, cover goes on */
const waive: Visual = {
  alt: t('20 boxes for 20 premiums. After the accident the open ones are paid or missing.', '20 प्रीमियम के 20 खाने। दुर्घटना के बाद शेष माफ़ हैं या छूट जाते हैं।', '20 प्रीमियम के 20 डिब्बे। हादसे के बाद बाकी माफ़ हैं या छूट जाते हैं।', '20 premium ke 20 dibbe. Haadse ke baad baaki maaf hain ya chhoot jaate hain.'),
  state: { w: 1, y: 5 },
  controls: [
    { kind: 'choice', key: 'w', label: t('Waiver in the policy?', 'पॉलिसी में प्रीमियम माफ़ी?', 'पॉलिसी में वेवर है?', 'Policy mein waiver hai?'), options: [{ v: 0, t: t('No', 'नहीं', 'नहीं है', 'Nahi hai') }, { v: 1, t: t('Yes', 'हाँ', 'है', 'Hai') }] },
    { kind: 'slider', key: 'y', label: t('Year of the accident', 'दुर्घटना का वर्ष', 'हादसे का साल', 'Haadse ka saal'), min: 1, max: 19, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${papa(66, 196, 0.98)}<circle cx="58" cy="206" r="34" fill="none" stroke-width="6"/><circle cx="58" cy="206" r="5" fill="${C.ink}"/><path d="M96 232a10 10 0 1 0 .1 0M38 158v40h58l10 28" fill="none" stroke-width="6"/>${boxes(20, 5, 146, 28, 62, 40, 21)}`),
  paint: (p, s) => { for (let i = 0; i < 20; i++) fill(p('y' + i), i < s.y! ? C.sun : s.w ? C.sky : '#d5d3cc'); },
  out: (s) => { const n = 20 - s.y!, a = PRICE[30].yearly, m = rs(n * a); return s.w
    ? { big: same(m), say: t(`The company forgives ${n} premiums of ${rs(a)}. The cover of ${rs(CR)} goes on.`, `कंपनी ${rs(a)} के ${n} प्रीमियम माफ़ करती है। ${rs(CR)} का बीमा चलता रहता है।`, `कंपनी ${rs(a)} के ${n} प्रीमियम माफ़ करती है। ${rs(CR)} का कवर चलता रहता है।`, `Company ${rs(a)} ke ${n} premium maaf karti hai. ${rs(CR)} ka cover chalta rehta hai.`) }
    : { bad: true, big: same(m), say: t(`Still to pay without an income. If the family cannot pay, the cover of ${rs(CR)} stops.`, `यह राशि बिना आय के देनी है। न दे पाएँ, तो ${rs(CR)} का बीमा बंद हो जाता है।`, `बिना कमाई के इतना और भरना है। नहीं भर पाए, तो ${rs(CR)} का कवर बंद।`, `Bina kamaai ke itna aur bharna hai. Nahi bhar paaye, toh ${rs(CR)} ka cover band.`) }; },
  demo: [{ w: 1, y: 5 }, { w: 0, y: 5 }, { w: 1, y: 12 }],
};

/** 10. One umbrella or two */
const FIRST = ['him', 'her', 'both'] as const;
const two: Visual = {
  alt: t('Husband and wife under one umbrella, or each with an own one.', 'पति-पत्नी एक छाते के नीचे, या दोनों के अपने छाते।', 'पति-पत्नी एक छाते के नीचे, या दोनों के अपने छाते।', 'Pati-patni ek chhaate ke neeche, ya dono ke apne chhaate.'),
  state: { o: 0, f: 1 },
  controls: [
    { kind: 'choice', key: 'o', label: t('Which policy?', 'कौन सी पॉलिसी?', 'कौन सी पॉलिसी?', 'Kaun si policy?'), options: [{ v: 0, t: t('One, with spouse option', 'एक, जीवनसाथी विकल्प के साथ', 'एक, स्पाउस ऑप्शन वाली', 'Ek, spouse option wali') }, { v: 1, t: t('Two separate', 'दो अलग', 'दो अलग', 'Do alag') }] },
    { kind: 'choice', key: 'f', label: t('Who dies?', 'किसकी मृत्यु होती है?', 'किसकी मौत होती है?', 'Kiski maut hoti hai?'), options: [{ v: 0, t: t('Husband', 'पति', 'पति', 'Pati') }, { v: 1, t: t('Wife', 'पत्नी', 'पत्नी', 'Patni') }, { v: 2, t: t('Both, same accident', 'दोनों, एक ही दुर्घटना में', 'दोनों, एक ही हादसे में', 'Dono, ek hi haadse mein') }] },
  ],
  scene: wrap(`${umbrella(152, 104, 'u1', 1.05)}<g data-p="ua">${umbrella(96, 104, 'x1', 0.72)}</g><g data-p="ub">${umbrella(232, 104, 'x2', 0.72)}</g>${papa(110, 254, 1.02, 'h')}<g data-p="w">${maa(200, 254, 1.02)}</g>${kid(300)}${bag(410, 214, 'bg', 1.25)}<g data-p="cr"><path d="M380 150l60 60M440 150l-60 60" stroke="${C.red}" stroke-width="12"/></g>`),
  paint: (p, s) => { show(p('u1'), !s.o); show(p('ua'), !!s.o); show(p('ub'), !!s.o); fade(p('h'), s.f === 1); fade(p('w'), s.f === 0); const m = twoLives(FIRST[s.f!]!, !!s.o); show(p('bg'), m > 0); show(p('cr'), !m); },
  out: (s) => { const m = twoLives(FIRST[s.f!]!, !!s.o), a = rs(CR), b = rs(CR / 2); return { big: same(rs(m)), bad: !s.o && s.f! > 0, say: s.o
    ? [t(`His policy pays ${a}. Hers of ${b} goes on.`, `पति की पॉलिसी ${a} देती है। पत्नी की ${b} वाली चलती रहती है।`, `पति की पॉलिसी ${a} देती है। पत्नी की ${b} वाली चलती रहती है।`, `Pati ki policy ${a} deti hai. Patni ki ${b} wali chalti rehti hai.`),
      t(`Her own policy pays ${b}. His goes on.`, `पत्नी की अपनी पॉलिसी ${b} देती है। पति की चलती रहती है।`, `पत्नी की अपनी पॉलिसी ${b} देती है। पति की चलती रहती है।`, `Patni ki apni policy ${b} deti hai. Pati ki chalti rehti hai.`),
      t(`Both policies pay the children: ${a} and ${b}.`, `दोनों पॉलिसी बच्चों को देती हैं: ${a} और ${b}।`, `दोनों पॉलिसी बच्चों को देती हैं: ${a} और ${b}।`, `Dono policy bachchon ko deti hain: ${a} aur ${b}.`)][s.f!]!
    : [t(`${a} is paid. Only now her cover of ${b} starts, without more premiums.`, `${a} मिलते हैं। पत्नी का ${b} का बीमा अब शुरू होता है, बिना और प्रीमियम।`, `${a} मिलते हैं। पत्नी का ${b} का कवर अब जाकर शुरू होता है, और प्रीमियम नहीं लगता।`, `${a} milte hain. Patni ka ${b} ka cover ab jaakar shuru hota hai, aur premium nahi lagta.`),
      t('Nothing for her, and the spouse option ends. This surprises many families.', 'पत्नी के लिए कुछ नहीं, और विकल्प समाप्त। यह बात कई परिवारों को चौंकाती है।', 'पत्नी के लिए कुछ नहीं, और ऑप्शन खत्म। ये सुनकर कई घर चौंक जाते हैं।', 'Patni ke liye kuch nahi, aur option khatam. Ye sunkar kai ghar chaunk jaate hain.'),
      t(`Only ${a}. The spouse part is not paid when both die in the same event.`, `केवल ${a}। एक ही घटना में दोनों की मृत्यु पर जीवनसाथी वाला भाग नहीं मिलता।`, `सिर्फ़ ${a}। एक ही हादसे में दोनों चले गए, तो स्पाउस वाला हिस्सा नहीं मिलता।`, `Sirf ${a}. Ek hi haadse mein dono chale gaye, toh spouse wala hissa nahi milta.`)][s.f!]! }; },
  demo: [{ o: 0, f: 0 }, { o: 0, f: 1 }, { o: 1, f: 1 }, { o: 0, f: 2 }, { o: 1, f: 2 }],
};

/** 11. Office cover and own cover */
const officeLife: Visual = {
  alt: t('An office umbrella that ends with the job, and an own umbrella that stays.', 'कार्यालय का छाता जो नौकरी के साथ समाप्त होता है, और अपना छाता जो रहता है।', 'ऑफिस का छाता जो नौकरी के साथ चला जाता है, और अपना छाता जो रहता है।', 'Office ka chhaata jo naukri ke saath chala jaata hai, aur apna chhaata jo rehta hai.'),
  state: { j: 0, o: 0 },
  controls: [
    { kind: 'choice', key: 'j', label: t('The job', 'नौकरी', 'नौकरी', 'Naukri'), options: [{ v: 0, t: t('Running', 'चालू है', 'चल रही है', 'Chal rahi hai') }, { v: 1, t: t('Left or lost', 'छोड़ी या गई', 'छोड़ दी या चली गई', 'Chhod di ya chali gayi') }] },
    { kind: 'choice', key: 'o', label: t('Your own policy', 'अपनी पॉलिसी', 'अपनी पॉलिसी', 'Apni policy'), options: [{ v: 0, t: t('No', 'नहीं', 'नहीं है', 'Nahi hai') }, { v: 1, t: t('Yes', 'हाँ', 'है', 'Hai') }] },
  ],
  scene: wrap(`${office(66, 224, 1.35)}${umbrella(236, 96, 'job', 0.95)}<g data-p="own">${umbrella(372, 96, 'own1', 1.05)}</g>${papa(236, 254)}${maa(328, 254)}${kid(384)}${kid(428)}`),
  paint: (p, s) => { show(p('job'), !s.j); show(p('own'), !!s.o); },
  out: (s) => (s.o
    ? s.j ? { say: t('The office cover is gone. Your own policy still protects the family at the old price.', 'कार्यालय का बीमा गया। आपकी अपनी पॉलिसी पुराने मूल्य पर परिवार को सुरक्षित रखती है।', 'ऑफिस वाला कवर गया। अपनी पॉलिसी पुराने दाम पर अब भी घर को सेफ रखती है।', 'Office wala cover gaya. Apni policy purane daam par ab bhi ghar ko safe rakhti hai.') }
      : { say: t('Both pay. Tell the family about both, with papers and nominee.', 'दोनों भुगतान करते हैं। परिवार को दोनों के बारे में बताइए, काग़ज़ और नॉमिनी सहित।', 'दोनों से पैसा मिलेगा। घरवालों को दोनों के बारे में बता दो, पेपर और नॉमिनी के साथ।', 'Dono se paisa milega. Gharwalon ko dono ke baare mein bata do, paper aur nominee ke saath.') }
    : s.j ? { bad: true, say: t('No cover at all now. A new policy costs more at this age, and an illness can make it hard to get.', 'अब कोई बीमा नहीं। इस आयु में नई पॉलिसी महँगी है, और बीमारी में मिलना कठिन हो सकता है।', 'अब कोई कवर नहीं। इस उम्र में नई पॉलिसी महंगी है, और बीमारी हो तो मिलना मुश्किल।', 'Ab koi cover nahi. Is umar mein nayi policy mehngi hai, aur bimari ho toh milna mushkil.') }
      : { say: t('Covered today, but only while the job lasts. Check the amount: it is often small.', 'आज सुरक्षित हैं, पर केवल नौकरी रहने तक। राशि जाँचिए: प्रायः कम होती है।', 'आज कवर है, पर नौकरी रहने तक ही। रकम चेक करो: अक्सर कम होती है।', 'Aaj cover hai, par naukri rehne tak hi. Rakam check karo: aksar kam hoti hai.') }),
  demo: [{ j: 0, o: 0 }, { j: 1, o: 0 }, { j: 1, o: 1 }],
};

/** 12. The loan */
const loan: Visual = {
  alt: t('The bank gets the open loan. What is left goes to the family.', 'बैंक को शेष ऋण मिलता है। बाकी परिवार को जाता है।', 'बैंक को बाकी लोन मिलता है। बचा हुआ घरवालों को जाता है।', 'Bank ko baaki loan milta hai. Bacha hua gharwalon ko jaata hai.'),
  state: { o: 0, l: 1200000 },
  controls: [
    { kind: 'choice', key: 'o', label: t('Which cover?', 'कौन सा बीमा?', 'कौन सा कवर?', 'Kaun sa cover?'), options: [{ v: 0, t: t('Loan insurance', 'ऋण बीमा', 'लोन इंश्योरेंस', 'Loan insurance') }, { v: 1, t: t(`Own term plan ${rs(CR)}`, `अपना टर्म प्लान ${rs(CR)}`, `अपना टर्म प्लान ${rs(CR)}`, `Apna term plan ${rs(CR)}`) }] },
    { kind: 'slider', key: 'l', label: t('Loan still open', 'शेष ऋण', 'बाकी लोन', 'Baaki loan'), min: 0, max: 3000000, step: 300000, show: (v) => same(rs(v)) },
  ],
  scene: wrap(`<g transform="translate(78 222)"><path d="M-56-84L0-122l56 38z" fill="${C.sun}"/><rect x="-54" y="-84" width="108" height="12" fill="#fff"/><path d="M-40-72v60M-14-72v60M14-72v60M40-72v60" stroke-width="13" stroke="${C.sky}"/><rect x="-60" y="-12" width="120" height="12" fill="#fff"/></g>${bag(184, 218, 'bank', 0.85)}${num(202, 128, 'a')}${home(284, 222, 0.95)}${bag(382, 218, 'fam', 1.15)}${num(382, 118, 'b')}${maa(466, 254)}`),
  paint: (p, s) => { const f = s.o ? CR - s.l! : 0; text(p('a'), rs(s.l!)); text(p('b'), rs(f)); fade(p('bank'), s.l! > 0); fade(p('fam'), f > 0); },
  out: (s) => (s.o
    ? { say: t(`The loan is cleared and ${rs(CR - s.l!)} is left for school and daily life.`, `ऋण चुकता है और पढ़ाई व दैनिक ख़र्च के लिए ${rs(CR - s.l!)} बचते हैं।`, `लोन चुकता हुआ, और पढ़ाई और घर खर्च के लिए ${rs(CR - s.l!)} बचे।`, `Loan chukta hua, aur padhai aur ghar kharch ke liye ${rs(CR - s.l!)} bache.`) }
    : { bad: true, say: s.l ? t('The house is free of the loan. But there is no money for daily life. And this cover usually gets smaller every year.', 'घर ऋणमुक्त है। पर दैनिक जीवन के लिए पैसा नहीं है। और यह बीमा राशि प्रायः हर वर्ष घटती है।', 'घर लोन से आज़ाद है। पर घर खर्च के लिए पैसा नहीं है। और ये कवर ज़्यादातर हर साल घटता जाता है।', 'Ghar loan se aazaad hai. Par ghar kharch ke liye paisa nahi hai. Aur ye cover zyadatar har saal ghatta jaata hai.')
      : t('No loan left, so this kind of cover pays nothing.', 'ऋण शेष नहीं, इसलिए यह बीमा कुछ नहीं देता।', 'लोन बाकी नहीं, तो ये कवर कुछ नहीं देता।', 'Loan baaki nahi, toh ye cover kuch nahi deta.') }),
  demo: [{ o: 0, l: 3000000 }, { o: 0, l: 1200000 }, { o: 1, l: 1200000 }, { o: 1, l: 0 }],
};

/** 13. Who gets the lower price */
const smoke = cases(
  t('Choose a person and see which price list counts.', 'व्यक्ति चुनिए और देखिए कौन सी मूल्य सूची लागू है।', 'एक इंसान चुनो और देखो कौन सी प्राइस लिस्ट लगेगी।', 'Ek insaan chuno aur dekho kaun si price list lagegi.'),
  t('Do they get the lower price?', 'क्या कम मूल्य मिलेगा?', 'कम वाला दाम मिलेगा?', 'Kam wala daam milega?'),
  [
    { t: t('Never uses tobacco', 'तंबाकू कभी नहीं', 'तंबाकू कभी नहीं', 'Tambaaku kabhi nahi'), ok: true, icon: `<path d="M262 200c-50-20-70-60-60-116 46 2 76 30 72 90M262 200c4-40 24-62 62-70 2 40-18 64-62 70z" fill="${C.leaf}"/>`, say: t('Yes. A urine test usually confirms it.', 'हाँ। प्रायः मूत्र जाँच से इसकी पुष्टि होती है।', 'हाँ। ज़्यादातर यूरिन टेस्ट से पक्का किया जाता है।', 'Haan. Zyadatar urine test se pakka kiya jaata hai.') },
    { t: t('Smokes on weekends', 'केवल सप्ताहांत में सिगरेट', 'सिर्फ़ वीकेंड पर सिगरेट', 'Sirf weekend par cigarette'), ok: false, icon: `<rect x="190" y="146" width="98" height="24" fill="#fff"/><rect x="288" y="146" width="42" height="24" fill="${C.orange}"/><path d="M200 128q14-20 0-40M226 128q14-20 0-40" fill="none" stroke="#8a8fa3" stroke-width="6"/>`, say: t('No. Few cigarettes are still tobacco.', 'नहीं। कम सिगरेट भी तंबाकू ही है।', 'नहीं। कम सिगरेट भी तंबाकू ही है।', 'Nahi. Kam cigarette bhi tambaaku hi hai.') },
    { t: t('Chews gutkha or khaini', 'गुटखा या खैनी खाते हैं', 'गुटखा या खैनी खाते हैं', 'Gutkha ya khaini khaate hain'), ok: false, icon: `<path d="M212 84l8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8v116H212z" fill="${C.red}"/><circle cx="260" cy="146" r="26" fill="${C.sun}"/><path d="M246 150q14 12 28 0" fill="none" stroke-width="4"/>`, say: t('No. The test finds nicotine, not smoke.', 'नहीं। जाँच धुआँ नहीं, निकोटीन ढूँढती है।', 'नहीं। टेस्ट धुआँ नहीं, निकोटीन ढूँढता है।', 'Nahi. Test dhuaan nahi, nicotine dhoondhta hai.') },
    { t: t('Stopped 10 days ago', '10 दिन पहले छोड़ा', '10 दिन पहले छोड़ी', '10 din pehle chhodi'), ok: false, icon: paper(204, 62, 116, 148, `<path d="M0 34h116"/><text x="58" y="106" ${words} style="font-size:46px">10</text><path d="M28 124h60" stroke-width="5"/>`), say: t('Not yet. Companies ask for a longer time. Ask for the exact time.', 'अभी नहीं। कंपनियाँ अधिक समय माँगती हैं। ठीक समय पूछिए।', 'अभी नहीं। कंपनियाँ ज़्यादा टाइम माँगती हैं। सही टाइम पूछ लो।', 'Abhi nahi. Companiyan zyada time maangti hain. Sahi time poochh lo.') },
  ], person(84, 254, { top: C.orange, s: 1.1 }));

/** 14. The door that opens between two years */
const PREM = 12000;
const exit: Visual = {
  alt: t('40 years as boxes and a door. It is open only from year 25 to 36.', '40 वर्षों के खाने और एक दरवाज़ा। यह केवल 25वें से 36वें वर्ष तक खुला है।', '40 सालों के डिब्बे और एक दरवाज़ा। ये सिर्फ़ 25वें से 36वें साल तक खुला है।', '40 saalon ke dibbe aur ek darwaza. Ye sirf 25ve se 36ve saal tak khula hai.'),
  state: { y: 30 },
  controls: [{ kind: 'slider', key: 'y', label: t('You cancel in year', 'आप किस वर्ष में बंद करते हैं', 'किस साल में बंद करते हो', 'Kis saal mein band karte ho'), min: 1, max: 40, step: 1, show: (v) => same(String(v)) }],
  scene: wrap(`${boxes(40, 8, 20, 22, 34, 33, 17)}<rect x="384" y="62" width="108" height="164" fill="#3b3552"/><g data-p="light"><rect x="390" y="68" width="96" height="156" fill="${C.sun}"/>${bag(438, 214, 'bg', 0.8)}</g><g data-p="door"><rect x="388" y="66" width="100" height="158" fill="${C.orange}"/><circle cx="472" cy="148" r="6" fill="${C.sun}"/><path d="M402 82h72v48h-72zM402 160h72v50h-72z" fill="none"/></g>`),
  paint: (p, s) => { const on = smartExit(s.y!, PREM) > 0; p('door').style.transformOrigin = '388px 144px'; p('door').style.transform = `scaleX(${on ? 0.16 : 1})`; for (let i = 0; i < 40; i++) { const y = i + 1; fill(p('y' + i), y === s.y ? (on ? C.leaf : C.red) : y >= 25 && y <= 36 ? C.sun : '#e9e4d6'); } },
  out: (s) => { const m = smartExit(s.y!, PREM), a = rs(PREM); return m
    ? { big: same(rs(m)), say: t(`${s.y} premiums of ${a} come back. The life cover ends on that day.`, `${a} के ${s.y} प्रीमियम वापस मिलते हैं। जीवन बीमा उसी दिन समाप्त होता है।`, `${a} के ${s.y} प्रीमियम वापस। लाइफ कवर उसी दिन खत्म।`, `${a} ke ${s.y} premium wapas. Life cover usi din khatam.`) }
    : { bad: true, big: same(rs(0)), say: s.y! < 25 ? t('Too early. The door opens in year 25.', 'बहुत जल्दी। दरवाज़ा 25वें वर्ष में खुलता है।', 'बहुत जल्दी। दरवाज़ा 25वें साल में खुलता है।', 'Bahut jaldi. Darwaza 25ve saal mein khulta hai.') : t('Too late. The last 4 years are closed.', 'बहुत देर। अंतिम 4 वर्ष बंद हैं।', 'बहुत लेट। आखिरी 4 साल बंद हैं।', 'Bahut late. Aakhri 4 saal band hain.') }; },
  demo: [{ y: 10 }, { y: 25 }, { y: 30 }, { y: 36 }, { y: 38 }],
};

export const LIFE2_VISUALS: Record<string, Visual> = { lBack: back, lPay: pay, lOut: outV, lRise: rise, lStage: stage, lAcc: acc, lIll: ill, lEarly: early, lWaive: waive, lTwo: two, lOffice: officeLife, lLoan: loan, lSmoke: smoke, lExit: exit };
