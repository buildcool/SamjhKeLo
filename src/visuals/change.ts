import type { T4 } from '../data/schema';
import { addOns, checkUps, freeLook, grace, maternity, rs, waitLeft, yearlyCover } from '../lib/engine';
import { big, cases, cross, t, tick } from './choose';
import { C, hospital, label, move, office, person, same, show, text, wrap, type Visual } from './kit';

/* Level 2 pictures: family, city, add-ons, and changing a policy. */

/* Maternity */
const PLANS: { wait: number | null; t: T4 }[] = [
  { wait: 9, t: t('Paper A, big plan', 'दस्तावेज़ A, बड़ा प्लान', 'पेपर A, बड़ा प्लान', 'Paper A, bada plan') },
  { wait: 48, t: t('Paper A, small plan', 'दस्तावेज़ A, छोटा प्लान', 'पेपर A, छोटा प्लान', 'Paper A, chhota plan') },
  { wait: 24, t: t('Paper C, with add-on', 'दस्तावेज़ C, ऐड-ऑन सहित', 'पेपर C, ऐड-ऑन के साथ', 'Paper C, add-on ke saath') },
  { wait: null, t: t('Paper B', 'दस्तावेज़ B', 'पेपर B', 'Paper B') },
];
const mx = (m: number) => 60 + m * 6.8;
export const maternityV: Visual = {
  alt: t('A road of months. A gate shows when maternity cover starts. The mother and baby are before or after the gate.', 'महीनों की सड़क। एक फाटक बताता है कि प्रसूति कवर कब शुरू होता है। माँ और शिशु फाटक से पहले या बाद में हैं।', 'महीनों की एक सड़क। गेट बताता है कि डिलीवरी का कवर कब से चालू है। माँ और बच्चा गेट से पहले हैं या बाद में।', 'Mahino ki ek sadak. Gate batata hai ki delivery ka cover kab se chaalu hai. Maa aur baccha gate se pehle hain ya baad mein.'),
  state: { k: 0, m: 12 },
  controls: [
    { kind: 'choice', key: 'k', label: t('Policy', 'पॉलिसी', 'पॉलिसी', 'Policy'), options: PLANS.map((p, v) => ({ v, t: p.t })) },
    { kind: 'slider', key: 'm', label: t('Baby is born this many months after buying', 'पॉलिसी लेने के कितने महीने बाद शिशु का जन्म हुआ', 'पॉलिसी लेने के कितने महीने बाद बच्चा हुआ', 'Policy lene ke kitne mahine baad baccha hua'), min: 3, max: 60, step: 3, show: (v) => t(`${v} months`, `${v} महीने`, `${v} महीने`, `${v} mahine`) },
  ],
  scene: wrap(`<path d="M40 214h440" stroke="${C.ink}" stroke-width="9"/>${[0, 12, 24, 36, 48, 60].map((m) => `<path d="M${mx(m)} 214v14"/><text x="${mx(m)}" y="252" ${big(20)}>${m}</text>`).join('')}
<rect data-p="open" x="60" y="207" width="408" height="14" fill="${C.leaf}" style="transition:none"/><g data-p="gate"><path d="M0 214V96" stroke="${C.red}" stroke-width="8"/><rect x="-32" y="62" width="64" height="38" rx="6" fill="${C.red}"/><text data-p="gt" y="89" ${big(24)} style="fill:#fff"></text></g>
<g data-p="mom">${person(0, 212, { top: '#e8488b', long: true, s: 0.95 })}<g transform="translate(16 158)"><rect x="-13" y="-8" width="26" height="30" rx="12" fill="${C.sun}"/><circle cy="-10" r="11" fill="${C.skin}"/></g></g>`),
  paint: (p, s) => {
    const w = PLANS[s.k!]!.wait; show(p('gate'), w !== null); show(p('open'), w !== null);
    if (w !== null) { move(p('gate'), mx(w), 0); text(p('gt'), String(w)); p('open').setAttribute('x', String(mx(w))); p('open').setAttribute('width', String(mx(60) - mx(w))); }
    move(p('mom'), mx(s.m!), 0);
  },
  out: (s) => {
    const w = PLANS[s.k!]!.wait; const m = maternity(80000, 50000, w, s.m!);
    const say = w === null
      ? t('Paper B does not cover a normal or caesarean birth at all, however long you wait.', 'दस्तावेज़ B सामान्य या सिज़ेरियन प्रसव को बिल्कुल शामिल नहीं करता, चाहे कितनी भी प्रतीक्षा करें।', 'पेपर B में नॉर्मल या ऑपरेशन वाली डिलीवरी कवर ही नहीं है, चाहे जितना रुक लो।', 'Paper B mein normal ya operation wali delivery cover hi nahi hai, chahe jitna ruk lo.')
      : m.company
        ? t(`The wait of ${w} months is over. In this example the bill is ₹80,000 and the birth limit is ₹50,000.`, `${w} महीनों की प्रतीक्षा पूरी हुई। इस उदाहरण में बिल ₹80,000 और प्रसव की सीमा ₹50,000 है।`, `${w} महीने की वेटिंग पूरी हो गई। इस उदाहरण में बिल ₹80,000 का है और डिलीवरी की लिमिट ₹50,000।`, `${w} mahine ki waiting poori ho gayi. Is example mein bill ₹80,000 ka hai aur delivery ki limit ₹50,000.`)
        : t(`Birth cover starts after ${w} months. The baby came earlier, so this bill is yours.`, `प्रसव का कवर ${w} महीने बाद शुरू होता है। शिशु पहले आया, इसलिए यह बिल आप देंगे।`, `डिलीवरी का कवर ${w} महीने बाद चालू होता है। बच्चा पहले आ गया, तो ये बिल आपका।`, `Delivery ka cover ${w} mahine baad chaalu hota hai. Baccha pehle aa gaya, toh ye bill aapka.`);
    return { money: m, bad: !m.company, say };
  },
  demo: [{ k: 0, m: 6 }, { k: 0, m: 12 }, { k: 2, m: 12 }, { k: 3, m: 36 }],
};

/* AYUSH */
const leaf = `<path d="M262 74c44 14 44 70 0 92-44-22-44-78 0-92z" fill="${C.leaf}"/><path d="M262 84v96M262 112l18-12M262 130l-18-12M262 146l16-11" fill="none"/>`;
export const ayush: Visual = cases(
  t('Four kinds of traditional treatment. A tick or cross shows if a policy usually pays.', 'पारंपरिक इलाज की चार स्थितियाँ। निशान बताता है कि पॉलिसी प्रायः भुगतान करती है या नहीं।', 'देसी इलाज के चार केस। निशान बताता है कि पॉलिसी में पैसा मिलेगा या नहीं।', 'Desi ilaaj ke chaar case. Nishaan batata hai ki policy mein paisa milega ya nahi.'),
  t('Where was the treatment?', 'इलाज कहाँ हुआ?', 'इलाज कहाँ हुआ?', 'Ilaaj kahan hua?'),
  [
    { t: t('5 days in an AYUSH hospital', 'AYUSH अस्पताल में 5 दिन', 'AYUSH हॉस्पिटल में 5 दिन', 'AYUSH hospital mein 5 din'), ok: true, icon: `${hospital(236, 208, 0.95)}<g transform="translate(204 100) scale(.44)">${leaf}</g>`, say: t('You were admitted in a real AYUSH hospital on a doctor\'s advice. Paper A needs at least 24 hours of stay.', 'आप डॉक्टर की सलाह पर असली AYUSH अस्पताल में भर्ती हुए। दस्तावेज़ A में कम से कम 24 घंटे की भर्ती चाहिए।', 'डॉक्टर के कहने पर असली AYUSH हॉस्पिटल में एडमिट हुए। पेपर A में कम से कम 24 घंटे एडमिट रहना ज़रूरी है।', 'Doctor ke kehne par asli AYUSH hospital mein admit hue. Paper A mein kam se kam 24 ghante admit rehna zaroori hai.') },
    { t: t('Massage at a resort', 'रिसॉर्ट में मालिश', 'रिसॉर्ट में मसाज', 'Resort mein massage'), ok: false, icon: `<path d="M196 206c30-20 100-20 132 0z" fill="${C.sun}"/><path d="M262 194V110M262 110c-40-20-56 0-60 14 24-8 44-8 60-14zM262 110c40-20 56 0 60 14-24-8-44-8-60-14zM262 110c-14-34-36-32-46-24 20 4 34 12 46 24zM262 110c14-34 36-32 46-24-20 4-34 12-46 24z" fill="${C.leaf}"/>`, say: t('A resort or spa is not an AYUSH hospital. Rest and wellness are not treatment.', 'रिसॉर्ट या स्पा AYUSH अस्पताल नहीं है। आराम और वेलनेस इलाज नहीं है।', 'रिसॉर्ट या स्पा AYUSH हॉस्पिटल नहीं है। आराम और वेलनेस इलाज में नहीं गिना जाता।', 'Resort ya spa AYUSH hospital nahi hai. Aaram aur wellness ilaaj mein nahi gina jaata.') },
    { t: t('Homeopathy clinic visit', 'होम्योपैथी क्लिनिक', 'होम्योपैथी क्लिनिक में दिखाया', 'Homeopathy clinic mein dikhaya'), ok: false, icon: `<rect x="232" y="96" width="60" height="96" rx="10" fill="#c98a4b"/><rect x="240" y="74" width="44" height="24" rx="5" fill="${C.ink}"/><rect x="232" y="122" width="60" height="40" fill="#fff"/><circle cx="262" cy="142" r="7" fill="${C.leaf}"/>`, say: t('You were not admitted, so this is OPD. It needs a separate OPD cover.', 'आप भर्ती नहीं हुए, इसलिए यह OPD है। इसके लिए अलग OPD कवर चाहिए।', 'एडमिट नहीं हुए, तो ये OPD है। इसके लिए अलग से OPD कवर चाहिए।', 'Admit nahi hue, toh ye OPD hai. Iske liye alag se OPD cover chahiye.') },
    { t: t('Ayurveda in another country', 'दूसरे देश में आयुर्वेद', 'दूसरे देश में आयुर्वेद', 'Doosre desh mein ayurveda'), ok: false, icon: `<circle cx="262" cy="136" r="58" fill="${C.sky}"/><path d="M226 104c22-14 40 6 28 22s-30 6-34 22M286 100c-14 16 6 26 26 22M270 168c14-14 34-4 36 6" fill="${C.leaf}"/>`, say: t('Paper A covers AYUSH treatment in India only.', 'दस्तावेज़ A में AYUSH इलाज केवल भारत में शामिल है।', 'पेपर A में AYUSH इलाज सिर्फ इंडिया में कवर है।', 'Paper A mein AYUSH ilaaj sirf India mein cover hai.') },
  ]);

/* Add-ons */
const ADD: { n: T4; price: number; c: string }[] = [
  { n: t('Gloves and small items', 'दस्ताने और छोटी वस्तुएँ', 'दस्ताने और छोटा सामान', 'Dastane aur chhota saamaan'), price: 900, c: C.sky },
  { n: t('OPD, limit ₹5,000', 'OPD, सीमा ₹5,000', 'OPD, लिमिट ₹5,000', 'OPD, limit ₹5,000'), price: 5500, c: C.orange },
  { n: t('Accident money', 'दुर्घटना राशि', 'एक्सीडेंट का पैसा', 'Accident ka paisa'), price: 700, c: C.leaf },
  { n: t('Cash per hospital day', 'अस्पताल में प्रतिदिन नक़द', 'हॉस्पिटल में रोज़ का कैश', 'Hospital mein roz ka cash'), price: 2400, c: C.sun },
];
const BASE = 14000;
export const riders: Visual = {
  alt: t('A plate of food is the basic policy. Each add-on is one more bowl, and the total price goes up.', 'भोजन की थाली मूल पॉलिसी है। हर ऐड-ऑन एक और कटोरी है और कुल मूल्य बढ़ता है।', 'खाने की थाली बेसिक पॉलिसी है। हर ऐड-ऑन एक और कटोरी, और दाम बढ़ता जाता है।', 'Khaane ki thali basic policy hai. Har add-on ek aur katori, aur daam badhta jaata hai.'),
  state: { m: 1 },
  controls: [{ kind: 'many', key: 'm', label: t('Tap to add. Prices are examples.', 'जोड़ने के लिए चुनिए। मूल्य उदाहरण हैं।', 'जोड़ने के लिए टैप करो। दाम सिर्फ उदाहरण हैं।', 'Jodne ke liye tap karo. Daam sirf example hain.'), options: ADD.map((a) => a.n.map((x) => `${x}: ${rs(a.price)}`) as unknown as T4) }],
  scene: wrap(`<ellipse cx="200" cy="212" rx="176" ry="26" fill="#c9cdd8"/><ellipse cx="200" cy="204" rx="160" ry="20" fill="#e6e8ee"/><path d="M92 200c8-44 78-44 88 0z" fill="#fff"/>${label(136, 194, t('Basic', 'मूल', 'बेसिक', 'Basic'), big(20))}
${ADD.map((a, i) => `<g data-p="k${i}"><path d="M${200 + i * 42} 176h38c0 34-38 34-38 0z" fill="${a.c}"/><path d="M${198 + i * 42} 176h42" stroke-width="5"/></g>`).join('')}
<path d="M392 92h92l20 26-20 26h-92z" fill="${C.sun}"/><circle cx="486" cy="118" r="5" fill="#fff"/><text data-p="tot" x="434" y="126" ${big(23)}></text>`),
  paint: (p, s) => { ADD.forEach((_, i) => { const on = !!(s.m! & (1 << i)); show(p('k' + i), on); move(p('k' + i), 0, on ? 0 : -60); }); text(p('tot'), rs(addOns(BASE, ADD.map((a) => a.price), s.m!))); },
  out: (s) => {
    const all = rs(addOns(BASE, ADD.map((a) => a.price), s.m!)); const opdOn = !!(s.m! & 2);
    return { big: t(`${all} a year`, `${all} प्रति वर्ष`, `साल का ${all}`, `Saal ka ${all}`), bad: opdOn, say: opdOn
      ? t('Look at OPD. You pay ₹5,500 to get at most ₹5,000 back. Not every add-on is a good deal.', 'OPD देखिए। आप ₹5,500 देते हैं और अधिकतम ₹5,000 वापस पाते हैं। हर ऐड-ऑन लाभ का नहीं होता।', 'OPD को देखो। ₹5,500 भरकर ज़्यादा से ज़्यादा ₹5,000 वापस मिलेंगे। हर ऐड-ऑन फायदे का नहीं होता।', 'OPD ko dekho. ₹5,500 bharkar zyada se zyada ₹5,000 wapas milenge. Har add-on fayde ka nahi hota.')
      : s.m! & 1 ? t('Gloves, masks and syringes come in almost every hospital bill, so this small add-on is often useful.', 'दस्ताने, मास्क और सिरिंज लगभग हर अस्पताल के बिल में आते हैं, इसलिए यह छोटा ऐड-ऑन प्रायः उपयोगी है।', 'दस्ताने, मास्क, सिरिंज लगभग हर हॉस्पिटल बिल में आते हैं, तो ये छोटा ऐड-ऑन अक्सर काम का है।', 'Dastane, mask, syringe lagbhag har hospital bill mein aate hain, toh ye chhota add-on aksar kaam ka hai.')
        : t('First a good basic policy. Then add only what your family really needs.', 'पहले अच्छी मूल पॉलिसी। फिर केवल वही जोड़िए जिसकी परिवार को सचमुच ज़रूरत है।', 'पहले अच्छी बेसिक पॉलिसी। फिर बस वही जोड़ो जो घर वालों को सच में चाहिए।', 'Pehle achhi basic policy. Phir bas wahi jodo jo ghar walon ko sach mein chahiye.') };
  },
  demo: [{ m: 0 }, { m: 1 }, { m: 3 }],
};

/* City zone. Zones as printed in papers A (4 zones) and B (3 zones). */
export const CITIES: { n: T4; a: number; b: number }[] = [
  { n: t('Delhi', 'दिल्ली', 'दिल्ली', 'Delhi'), a: 1, b: 1 }, { n: t('Mumbai', 'मुंबई', 'मुंबई', 'Mumbai'), a: 2, b: 1 }, { n: t('Pune', 'पुणे', 'पुणे', 'Pune'), a: 4, b: 2 },
  { n: t('Jaipur', 'जयपुर', 'जयपुर', 'Jaipur'), a: 3, b: 2 }, { n: t('Kolkata', 'कोलकाता', 'कोलकाता', 'Kolkata'), a: 2, b: 2 }, { n: t('Bengaluru', 'बेंगलुरु', 'बेंगलुरु', 'Bengaluru'), a: 4, b: 3 },
];
const board = (x: number, p: string, n: T4, max: number) => `<path d="M${x} 222V150" stroke-width="8"/><rect x="${x - 74}" y="44" width="148" height="112" rx="10" fill="#fff"/>${label(x, 72, n, big(21))}<text x="${x}" y="122" ${big(46)} data-p="${p}"></text>${label(x, 146, t(`of ${max} zones`, `${max} ज़ोन में से`, `${max} ज़ोन में से`, `${max} zone mein se`), big(17))}`;
export const zone: Visual = {
  alt: t('Two road signs. Each shows the price zone of the same city in a different policy.', 'दो सड़क संकेत। हर एक अलग पॉलिसी में उसी शहर का मूल्य ज़ोन बताता है।', 'सड़क के दो बोर्ड। दोनों बताते हैं कि अलग-अलग पॉलिसी में वही शहर किस ज़ोन में है।', 'Sadak ke do board. Dono batate hain ki alag-alag policy mein wahi shehar kis zone mein hai.'),
  state: { i: 1 },
  controls: [{ kind: 'choice', key: 'i', label: t('Where do you live?', 'आप कहाँ रहते हैं?', 'आप कहाँ रहते हो?', 'Aap kahan rehte ho?'), options: CITIES.map((c, v) => ({ v, t: c.n })) }],
  scene: wrap(`${person(76, 254, { top: C.leaf, s: 1.05 })}${board(236, 'za', t('Paper A', 'दस्तावेज़ A', 'पेपर A', 'Paper A'), 4)}${board(412, 'zb', t('Paper B', 'दस्तावेज़ B', 'पेपर B', 'Paper B'), 3)}`),
  paint: (p, s) => { const c = CITIES[s.i!]!; text(p('za'), String(c.a)); text(p('zb'), String(c.b)); },
  out: (s) => { const c = CITIES[s.i!]!; const [e, h, b, g] = c.n; const twin = c.a !== c.b; return { say: twin
    ? t(`${e} is in zone ${c.a} in paper A and zone ${c.b} in paper B. Each company draws its own zones.`, `${h} दस्तावेज़ A में ज़ोन ${c.a} और दस्तावेज़ B में ज़ोन ${c.b} में है। हर कंपनी अपने ज़ोन स्वयं बनाती है।`, `${b} पेपर A में ज़ोन ${c.a} में है और पेपर B में ज़ोन ${c.b} में। हर कंपनी अपने ज़ोन खुद बनाती है।`, `${g} paper A mein zone ${c.a} mein hai aur paper B mein zone ${c.b} mein. Har company apne zone khud banati hai.`)
    : t(`${e} is in zone ${c.a} in both papers. Even so, the price can be different.`, `${h} दोनों दस्तावेज़ों में ज़ोन ${c.a} में है। फिर भी मूल्य अलग हो सकता है।`, `${b} दोनों पेपर में ज़ोन ${c.a} में है। फिर भी दाम अलग हो सकता है।`, `${g} dono paper mein zone ${c.a} mein hai. Phir bhi daam alag ho sakta hai.`) }; },
  demo: [{ i: 1 }, { i: 2 }, { i: 0 }],
};

/* Office cover or own cover */
const umb = (x: number, p: string, c: string, n: T4) => `<g data-p="${p}"><path d="M${x} 90V216q0 14 12 14t12-12" fill="none" stroke-width="7"/><path d="M${x - 80} 104q80-108 160 0-20-14-40 0-20-14-40 0-20-14-40 0-20-14-40 0z" fill="${c}"/>${label(x, 88, n, big(20))}</g>`;
export const officeOwn: Visual = {
  alt: t('Two umbrellas. The office umbrella goes away when the job ends. Your own umbrella stays.', 'दो छाते। नौकरी समाप्त होने पर कार्यालय का छाता चला जाता है। आपका अपना छाता रहता है।', 'दो छाते। नौकरी गई तो ऑफिस वाला छाता गया। अपना छाता रहता है।', 'Do chhaate. Naukri gayi toh office wala chhaata gaya. Apna chhaata rehta hai.'),
  state: { j: 1, o: 0 },
  controls: [
    { kind: 'choice', key: 'j', label: t('Your job', 'आपकी नौकरी', 'आपकी नौकरी', 'Aapki naukri'), options: [{ v: 1, t: t('Working', 'कार्यरत', 'चल रही है', 'Chal rahi hai') }, { v: 0, t: t('Left or retired', 'छोड़ी या सेवानिवृत्त', 'छोड़ दी या रिटायर', 'Chhod di ya retire') }] },
    { kind: 'choice', key: 'o', label: t('Your own policy of ₹5,00,000', '₹5,00,000 की अपनी पॉलिसी', '₹5,00,000 की अपनी पॉलिसी', '₹5,00,000 ki apni policy'), options: [{ v: 0, t: t('Not taken', 'नहीं ली', 'नहीं ली', 'Nahi li') }, { v: 1, t: t('Taken', 'ली है', 'ली है', 'Li hai') }] },
  ],
  scene: wrap(`${office(470, 222, 0.85)}${umb(130, 'uo', C.orange, t('Office', 'कार्यालय', 'ऑफिस', 'Office'))}${umb(316, 'uw', C.sky, t('Own', 'अपना', 'अपना', 'Apna'))}${person(222, 254, { top: C.leaf, s: 1.05 })}`),
  paint: (p, s) => { show(p('uo'), !!s.j); move(p('uo'), s.j ? 0 : -60, s.j ? 0 : -40); show(p('uw'), !!s.o); },
  out: (s) => { const m = yearlyCover((s.j ? 300000 : 0) + (s.o ? 500000 : 0), [600000]); return { money: m, bad: m.you > 0, say: s.j
    ? s.o ? t('Bill ₹6,00,000. The office gives ₹3,00,000 and your own policy gives the rest.', 'बिल ₹6,00,000। कार्यालय ₹3,00,000 देता है और शेष आपकी अपनी पॉलिसी।', 'बिल ₹6,00,000 का। ऑफिस ने ₹3,00,000 दिए, बाकी अपनी पॉलिसी ने।', 'Bill ₹6,00,000 ka. Office ne ₹3,00,000 diye, baaki apni policy ne.')
      : t('Bill ₹6,00,000. The office cover of ₹3,00,000 is free for you, but too small for a big illness.', 'बिल ₹6,00,000। कार्यालय का ₹3,00,000 का कवर मुफ़्त है, पर बड़ी बीमारी के लिए छोटा है।', 'बिल ₹6,00,000 का। ऑफिस का ₹3,00,000 का कवर फ्री है, पर बड़ी बीमारी के लिए छोटा है।', 'Bill ₹6,00,000 ka. Office ka ₹3,00,000 ka cover free hai, par badi bimari ke liye chhota hai.')
    : s.o ? t('The office cover is gone, but your own policy still works.', 'कार्यालय का कवर चला गया, पर आपकी अपनी पॉलिसी चल रही है।', 'ऑफिस वाला कवर गया, पर अपनी पॉलिसी चल रही है।', 'Office wala cover gaya, par apni policy chal rahi hai.')
      : t('The office cover ended with the job. The whole ₹6,00,000 is yours.', 'नौकरी के साथ कार्यालय का कवर समाप्त हो गया। पूरे ₹6,00,000 आप देंगे।', 'नौकरी के साथ ऑफिस का कवर भी गया। पूरे ₹6,00,000 आपकी जेब से।', 'Naukri ke saath office ka cover bhi gaya. Poore ₹6,00,000 aapki jeb se.') }; },
  demo: [{ j: 1, o: 0 }, { j: 0, o: 0 }, { j: 0, o: 1 }, { j: 1, o: 1 }],
};

/* Free look */
const day = (n: number) => t(`Day ${n}`, `दिन ${n}`, `दिन ${n}`, `Din ${n}`);
export const freeLookV: Visual = {
  alt: t('A calendar of 45 days. The first 30 days are green. In these days the policy can be returned.', '45 दिनों का कैलेंडर। पहले 30 दिन हरे हैं। इनमें पॉलिसी लौटाई जा सकती है।', '45 दिन का कैलेंडर। पहले 30 दिन हरे हैं। इनमें पॉलिसी वापस कर सकते हैं।', '45 din ka calendar. Pehle 30 din hare hain. Inme policy wapas kar sakte hain.'),
  state: { d: 10 },
  controls: [{ kind: 'slider', key: 'd', label: t('Days since you got the policy paper', 'पॉलिसी का काग़ज़ मिलने के बाद के दिन', 'पॉलिसी का पेपर मिले कितने दिन हुए', 'Policy ka paper mile kitne din hue'), min: 1, max: 45, step: 1, show: day }],
  who: [t('You get back', 'आपको वापस मिलेगा', 'आपको वापस मिलेगा', 'Aapko wapas milega'), t('Cut', 'कटेगा', 'कटेगा', 'Katega')],
  scene: wrap(`${person(70, 254, { top: '#ff7a1a', long: true, s: 1.05 })}<rect x="140" y="26" width="270" height="190" rx="10" fill="#fff"/><path d="M140 52h270" stroke-width="9" stroke="${C.red}"/>${Array.from({ length: 45 }, (_, i) => `<rect data-p="d${i}" x="${152 + (i % 9) * 28}" y="${66 + Math.floor(i / 9) * 29}" width="22" height="22" rx="4" fill="${i < 30 ? C.leaf : '#c9cdd8'}" stroke="none"/>`).join('')}<rect data-p="now" x="149" y="63" width="28" height="28" rx="6" fill="none" stroke-width="5"/>${tick(462, 122, 'yes')}${cross(462, 122, 'no')}`),
  paint: (p, s) => { const i = s.d! - 1; move(p('now'), (i % 9) * 28, Math.floor(i / 9) * 29); show(p('yes'), s.d! <= 30); show(p('no'), s.d! > 30); },
  out: (s) => { const m = freeLook(15000, s.d!, 500); const open = s.d! <= 30; return { ...(open ? { money: m } : { big: t('Free look is over', 'फ़्री लुक समाप्त', 'फ्री लुक ख़त्म', 'Free look khatam') }), bad: !open, say: open
    ? t('You can still return it. From ₹15,000, only the days used and a medical test of ₹500 are cut in this example.', 'आप अभी लौटा सकते हैं। इस उदाहरण में ₹15,000 में से केवल बीते दिन और ₹500 की मेडिकल जाँच कटती है।', 'अभी भी वापस कर सकते हो। इस उदाहरण में ₹15,000 में से बस बीते दिन और ₹500 का मेडिकल टेस्ट कटेगा।', 'Abhi bhi wapas kar sakte ho. Is example mein ₹15,000 mein se bas beete din aur ₹500 ka medical test katega.')
    : t('The 30 days are over. You can still cancel with 7 days\' notice, but that is a different rule and you may get less.', '30 दिन बीत गए। आप 7 दिन की सूचना देकर रद्द कर सकते हैं, पर वह अलग नियम है और राशि कम मिल सकती है।', '30 दिन निकल गए। 7 दिन का नोटिस देकर कैंसिल तो कर सकते हो, पर वो अलग नियम है और पैसा कम मिल सकता है।', '30 din nikal gaye. 7 din ka notice dekar cancel toh kar sakte ho, par woh alag niyam hai aur paisa kam mil sakta hai.') }; },
  demo: [{ d: 10 }, { d: 30 }, { d: 31 }],
};

/* Moving to another company */
export const portV: Visual = {
  alt: t('A person walks from one company to another with a bag. The bag holds the waiting years already completed.', 'एक व्यक्ति थैला लेकर एक कंपनी से दूसरी में जाता है। थैले में पूरे किए गए प्रतीक्षा के वर्ष हैं।', 'एक बंदा बैग लेकर एक कंपनी से दूसरी में जा रहा है। बैग में वो साल हैं जो वेटिंग में काट चुका है।', 'Ek banda bag lekar ek company se doosri mein ja raha hai. Bag mein woh saal hain jo waiting mein kaat chuka hai.'),
  state: { p: 1, y: 2 },
  controls: [
    { kind: 'choice', key: 'p', label: t('How do you change?', 'आप कैसे बदलते हैं?', 'कैसे बदल रहे हो?', 'Kaise badal rahe ho?'), options: [{ v: 1, t: t('Move (port)', 'पोर्ट करके', 'पोर्ट करके', 'Port karke') }, { v: 0, t: t('Stop old, buy new', 'पुरानी बंद, नई ख़रीदी', 'पुरानी बंद, नई ली', 'Purani band, nayi li') }] },
    { kind: 'slider', key: 'y', label: t('Years finished in the old policy', 'पुरानी पॉलिसी में पूरे वर्ष', 'पुरानी पॉलिसी में कितने साल हो गए', 'Purani policy mein kitne saal ho gaye'), min: 0, max: 4, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${office(76, 222, 1)}${office(446, 222, 1.05)}<path d="M150 236h220" stroke-dasharray="4 11" stroke-width="5"/>${person(252, 254, { top: '#ff7a1a', long: true, s: 1.05 })}<g data-p="bag"><path d="M296 168q0-18 20-18t20 18" fill="none" stroke-width="6"/><rect x="278" y="166" width="78" height="60" rx="8" fill="${C.sun}"/><text data-p="yr" x="317" y="208" ${big(34)}></text></g>`),
  paint: (p, s) => { show(p('bag'), !!s.p); text(p('yr'), String(s.y)); },
  out: (s) => { const w = waitLeft(3, s.y!, !!s.p); return { bad: w === 3 && s.y! > 0, big: w ? t(`${w} more years to wait`, `${w} वर्ष और प्रतीक्षा`, `अभी ${w} साल और रुकना है`, `Abhi ${w} saal aur rukna hai`) : t('No more waiting', 'अब प्रतीक्षा नहीं', 'अब और नहीं रुकना', 'Ab aur nahi rukna'), say: s.p
    ? t('When you port, the years you have finished go with you. Here the wait for old illnesses is 3 years.', 'पोर्ट करने पर पूरे किए गए वर्ष आपके साथ जाते हैं। यहाँ पुरानी बीमारियों की प्रतीक्षा 3 वर्ष है।', 'पोर्ट करो, तो काटे हुए साल आपके साथ जाते हैं। यहाँ पुरानी बीमारी की वेटिंग 3 साल है।', 'Port karo, toh kaate hue saal aapke saath jaate hain. Yahan purani bimari ki waiting 3 saal hai.')
    : t('You bought a new policy from zero. The waiting starts again, even if you waited for years before.', 'आपने नई पॉलिसी शून्य से ली। प्रतीक्षा फिर से शुरू होती है, चाहे पहले कितने भी वर्ष बीते हों।', 'नई पॉलिसी ज़ीरो से ली। वेटिंग फिर से शुरू, चाहे पहले कितने भी साल काटे हों।', 'Nayi policy zero se li. Waiting phir se shuru, chahe pehle kitne bhi saal kaate hon.') }; },
  demo: [{ p: 1, y: 2 }, { p: 0, y: 2 }, { p: 1, y: 3 }],
};

/* Grace period */
const MODES = [{ t: t('Every month', 'हर महीने', 'हर महीने', 'Har mahine'), k: 'monthly' }, { t: t('Every 3 or 6 months', 'हर 3 या 6 महीने', 'हर 3 या 6 महीने', 'Har 3 ya 6 mahine'), k: 'part' }, { t: t('Once a year', 'वर्ष में एक बार', 'साल में एक बार', 'Saal mein ek baar'), k: 'year' }] as const;
const lamp = (x: number, p: string, n: T4) => `<path d="M${x} 20v28" stroke-width="5"/><g data-p="${p}1"><circle cx="${x}" cy="86" r="50" fill="${C.sun}" stroke="none" opacity=".45"/><circle cx="${x}" cy="82" r="32" fill="${C.sun}"/></g><g data-p="${p}0"><circle cx="${x}" cy="82" r="32" fill="#8d8a99"/></g><rect x="${x - 13}" y="42" width="26" height="14" fill="#c9cdd8"/>${label(x, 162, n, big(20))}`;
export const graceV: Visual = {
  alt: t('Two lamps. One shows if your finished years are safe. The other shows if a hospital bill in these days is paid.', 'दो बत्तियाँ। एक बताती है कि पूरे हुए वर्ष सुरक्षित हैं या नहीं। दूसरी बताती है कि इन दिनों का अस्पताल बिल मिलेगा या नहीं।', 'दो बल्ब। एक बताता है कि आपके कटे हुए साल सेफ हैं या नहीं। दूसरा बताता है कि इन दिनों हॉस्पिटल का बिल मिलेगा या नहीं।', 'Do bulb. Ek batata hai ki aapke kate hue saal safe hain ya nahi. Doosra batata hai ki in dino hospital ka bill milega ya nahi.'),
  state: { m: 0, d: 10 },
  controls: [
    { kind: 'choice', key: 'm', label: t('You pay the premium', 'आप प्रीमियम देते हैं', 'प्रीमियम कैसे भरते हो', 'Premium kaise bharte ho'), options: MODES.map((m, v) => ({ v, t: m.t })) },
    { kind: 'slider', key: 'd', label: t('Days after the due date', 'अंतिम तारीख़ के बाद के दिन', 'आखिरी तारीख के कितने दिन बाद', 'Aakhri taareekh ke kitne din baad'), min: 1, max: 40, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${person(74, 254, { top: C.leaf, s: 1.05 })}${lamp(228, 'c', t('Old years safe', 'पुराने वर्ष सुरक्षित', 'पुराने साल सेफ', 'Purane saal safe'))}${lamp(414, 'v', t('Bill paid', 'बिल मिलेगा', 'बिल मिलेगा', 'Bill milega'))}`),
  paint: (p, s) => { const g = grace(MODES[s.m!]!.k, s.d!); show(p('c1'), g.years); show(p('c0'), !g.years); show(p('v1'), g.bill); show(p('v0'), !g.bill); },
  out: (s) => { const g = grace(MODES[s.m!]!.k, s.d!); return { bad: !g.years, say: !g.years
    ? t(`More than ${g.days} days have passed. The policy ends and the waiting starts again from zero.`, `${g.days} दिन से अधिक बीत गए। पॉलिसी समाप्त होती है और प्रतीक्षा फिर शून्य से शुरू होती है।`, `${g.days} दिन से ज़्यादा हो गए। पॉलिसी ख़त्म, और वेटिंग फिर ज़ीरो से।`, `${g.days} din se zyada ho gaye. Policy khatam, aur waiting phir zero se.`)
    : g.bill ? t(`Within ${g.days} days. You pay in parts, so the cover also stays on. Pay now.`, `${g.days} दिन के भीतर। आप किस्तों में देते हैं, इसलिए कवर भी चालू रहता है। अभी भुगतान कीजिए।`, `${g.days} दिन के अंदर हो। किस्तों में भरते हो, तो कवर भी चालू है। अभी भर दो।`, `${g.days} din ke andar ho. Kishton mein bharte ho, toh cover bhi chaalu hai. Abhi bhar do.`)
      : t(`Within ${g.days} days. Your old years are safe if you pay now. But a hospital bill in these days may not be paid.`, `${g.days} दिन के भीतर। अभी भुगतान करने पर पुराने वर्ष सुरक्षित हैं। पर इन दिनों का अस्पताल बिल शायद न मिले।`, `${g.days} दिन के अंदर हो। अभी भर दो, तो पुराने साल सेफ हैं। पर इन दिनों हॉस्पिटल का बिल शायद न मिले।`, `${g.days} din ke andar ho. Abhi bhar do, toh purane saal safe hain. Par in dino hospital ka bill shayad na mile.`) }; },
  demo: [{ m: 0, d: 10 }, { m: 0, d: 16 }, { m: 2, d: 16 }, { m: 2, d: 31 }],
};

/* Health check-up */
const TEST = 2500, YEARS = [0, 1, 2], px = (i: number) => 124 + i * 132;
const pulse = 'M22 99h14l6-12 9 25 8-19 5 6h26', ticket = 'M12 76h94v15a8 8 0 0 0 0 16v17H12v-17a8 8 0 0 0 0-16z';
const used = (m: number) => YEARS.filter((i) => m & (1 << i)).length;
const page = (i: number) => `<g transform="translate(${px(i)} 0)"><rect y="30" width="118" height="184" rx="8" fill="#fff"/><path d="M0 62V38q0-8 8-8h102q8 0 8 8v24z" fill="${C.blue}"/>${label(59, 53, t(`Year ${i + 1}`, `वर्ष ${i + 1}`, `साल ${i + 1}`, `Saal ${i + 1}`), `${big(19)} style="fill:#fff"`)}
<g data-p="g${i}"><path d="M12 76h40l-8 12 9 12-9 12 6 12H12v-17a8 8 0 0 0 0-16z" fill="#d9dce6" transform="rotate(-5 30 100)"/><path d="M106 76H66l-8 12 9 12-9 12 6 12h42v-17a8 8 0 0 1 0-16z" fill="#d9dce6" transform="rotate(6 86 100)"/></g>
<g data-p="y${i}"><path d="${ticket}" fill="${C.sun}"/><path d="${pulse}" stroke="${C.red}" stroke-width="4" fill="none"/><circle cx="102" cy="78" r="13" fill="${C.leaf}"/><path d="M96 78l5 6 8-11" stroke="#fff" stroke-width="4" fill="none"/></g>
<g data-p="r${i}"><path d="M36 134h36l12 12v36H36z" fill="#fff"/><path d="M44 148h22M44 158h32M44 168h26" stroke-width="4" stroke="${C.sky}"/></g>
<g data-p="c${i}"><rect x="14" y="180" width="90" height="26" rx="13" fill="${C.blue}"/><text x="59" y="199" ${big(18)} style="fill:#fff">${rs(TEST)}</text></g><g data-p="b${i}"><rect x="14" y="180" width="90" height="26" rx="13" fill="${C.red}"/><text x="59" y="199" ${big(18)} style="fill:#fff">${rs(TEST)}</text></g></g>`;
export const checkupV: Visual = {
  alt: t('Three pages, one for each policy year. Each has one check-up ticket. A blue price is paid by the company, a red price by you. A torn ticket is gone.', 'तीन पन्ने, हर पॉलिसी वर्ष का एक। हर पन्ने पर जाँच का एक टिकट। नीला मूल्य कंपनी देती है, लाल आप। फटा टिकट समाप्त हो गया।', 'तीन पन्ने, हर पॉलिसी साल का एक। हर पन्ने पर चेक-अप का एक टिकट। नीला पैसा कंपनी का, लाल आपका। फटा टिकट मतलब गया।', 'Teen panne, har policy saal ka ek. Har panne par check-up ka ek ticket. Neela paisa company ka, laal aapka. Phata ticket matlab gaya.'),
  state: { m: 5, h: 0 },
  controls: [
    { kind: 'choice', key: 'h', label: t('Where did you get the tests?', 'जाँच कहाँ करवाई?', 'टेस्ट कहाँ कराए?', 'Test kahan karaye?'), options: [{ v: 0, t: t('Booked in the company\'s app', 'कंपनी के ऐप से बुक की', 'कंपनी के ऐप से बुक किए', 'Company ke app se book kiye') }, { v: 1, t: t('My own lab, bill later', 'अपनी पसंद की लैब, बिल बाद में', 'अपनी लैब, बिल बाद में भेजा', 'Apni lab, bill baad mein bheja') }] },
    { kind: 'many', key: 'm', label: t('Years in which you went', 'किन वर्षों में गए', 'किस-किस साल गए', 'Kis-kis saal gaye'), options: YEARS.map((i) => t(`Year ${i + 1}`, `वर्ष ${i + 1}`, `साल ${i + 1}`, `Saal ${i + 1}`)) },
  ],
  scene: wrap(`${person(60, 252, { top: '#e8488b', long: true, s: 1.1 })}${YEARS.map(page).join('')}`),
  paint: (p, s) => YEARS.forEach((i) => { const on = !!(s.m! & (1 << i)), ok = on && !s.h; show(p('y' + i), ok); show(p('g' + i), !ok); show(p('r' + i), on); show(p('c' + i), ok); show(p('b' + i), on && !ok); }),
  out: (s) => {
    const n = used(s.m!), lost = YEARS.length - n;
    const say = !n
      ? t(`Nobody booked the tests. All ${lost} check-ups are gone.`, `किसी ने जाँच बुक नहीं की। सभी ${lost} जाँचें समाप्त हो गईं।`, `किसी ने टेस्ट बुक ही नहीं किए। सारे ${lost} चेक-अप गए।`, `Kisi ne test book hi nahi kiye. Saare ${lost} check-up gaye.`)
      : s.h
        ? t('This policy pays only for tests booked in its app. A bill from your own lab brings nothing back.', 'यह पॉलिसी केवल अपने ऐप से बुक की गई जाँचों का भुगतान करती है। आपकी लैब के बिल पर कुछ वापस नहीं मिलता।', 'ये पॉलिसी सिर्फ अपने ऐप से बुक किए टेस्ट का पैसा देती है। अपनी लैब का बिल भेजो, तो कुछ वापस नहीं आता।', 'Ye policy sirf apne app se book kiye test ka paisa deti hai. Apni lab ka bill bhejo, toh kuchh wapas nahi aata.')
        : lost
          ? t(`${n} used, ${lost} gone. A check-up you miss does not move to the next year.`, `${n} जाँच हुई, ${lost} समाप्त। छूटी हुई जाँच अगले वर्ष में नहीं जुड़ती।`, `${n} बार कराया, ${lost} बार का गया। छूटा हुआ चेक-अप अगले साल में नहीं जुड़ता।`, `${n} baar karaya, ${lost} baar ka gaya. Chhoota hua check-up agle saal mein nahi judta.`)
          : t('Booked in the app every year. The company paid the lab each time.', 'हर वर्ष ऐप से बुक किया। हर बार लैब का भुगतान कंपनी ने किया।', 'हर साल ऐप से बुक किया। हर बार लैब का पैसा कंपनी ने दिया।', 'Har saal app se book kiya. Har baar lab ka paisa company ne diya.');
    return { money: checkUps(n, TEST, !s.h), bad: !n || !!s.h, say };
  },
  demo: [{ m: 7, h: 0 }, { m: 5, h: 0 }, { m: 5, h: 1 }, { m: 0, h: 0 }],
};
