import { capped, claimRates, fixedPay, loaded, rs, safeAfter5, tax126, twoPolicies, waitLeft } from '../lib/engine';
import { big, cases, t, tick } from './choose';
import { C, hospital, label, move, office, person, same, show, text, words, wrap, type Visual } from './kit';

/* Pictures for level 3, "expert". */
const paper = (x: number, y: number, w = 84, h = 104) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff"/>`;

/* 1 Claims paid out of 100 */
export const claimRate: Visual = {
  alt: t('100 small claim papers. Blue ones were paid. Red ones were not.', '100 छोटे दावा पत्र। नीले का भुगतान हुआ, लाल का नहीं।', '100 छोटे क्लेम पेपर। नीले का पैसा मिला, लाल का नहीं।', '100 chhote claim paper. Neele ka paisa mila, laal ka nahi.'),
  state: { m: 0, b: 5 },
  controls: [
    { kind: 'choice', key: 'm', label: t('Count by', 'गिनती का आधार', 'कैसे गिनें', 'Kaise ginein'), options: [{ v: 0, t: t('Number of claims', 'दावों की संख्या', 'क्लेम की गिनती', 'Claim ki ginti') }, { v: 1, t: t('Money', 'राशि', 'पैसा', 'Paisa') }] },
    { kind: 'slider', key: 'b', label: t('Big claims paid, out of 10', '10 में से कितने बड़े दावे चुकाए', '10 में से कितने बड़े क्लेम पास हुए', '10 mein se kitne bade claim pass hue'), min: 0, max: 10, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${Array.from({ length: 100 }, (_, i) => { const x = 32 + (i % 20) * 23.4, y = 62 + Math.floor(i / 20) * 34; return `<rect data-p="d${i}" x="${x}" y="${y}" width="16" height="24" rx="2" fill="${C.blue}" stroke-width="1.5"/>`; }).join('')}`),
  paint: (p, s) => { const r = claimRates(s.b!); const n = Math.round(s.m ? r.money : r.count); for (let i = 0; i < 100; i++) p('d' + i).setAttribute('fill', i < n ? C.blue : C.red); },
  out: (s) => {
    const r = claimRates(s.b!); const v = Math.round(s.m ? r.money : r.count); const bad = v < 80;
    return { bad, big: same(`${v}%`), say: s.m
      ? t('Same company, same year, but counted in rupees. Big claims now matter as much as they should.', 'वही कंपनी, वही वर्ष, पर गिनती रुपयों में। अब बड़े दावों का पूरा महत्व दिखता है।', 'वही कंपनी, वही साल, पर रुपयों में गिना। अब बड़े क्लेम का असली असर दिखता है।', 'Wahi company, wahi saal, par rupayon mein gina. Ab bade claim ka asli asar dikhta hai.')
      : t('90 small claims were all paid, so the number looks good even when big claims are refused.', '90 छोटे दावे सब चुकाए गए, इसलिए बड़े दावे अस्वीकार होने पर भी संख्या अच्छी दिखती है।', '90 छोटे क्लेम सब पास हुए, इसलिए बड़े क्लेम रिजेक्ट होने पर भी नंबर बढ़िया दिखता है।', '90 chhote claim sab pass hue, isliye bade claim reject hone par bhi number badhiya dikhta hai.') };
  },
  demo: [{ m: 0, b: 5 }, { m: 1, b: 5 }, { m: 0, b: 0 }, { m: 1, b: 0 }, { m: 1, b: 10 }],
};

/* 2 Money paid out of money collected */
export const moneyRate: Visual = {
  alt: t('A jar of 100 rupees collected from customers. The blue part goes back as claims.', 'ग्राहकों से मिले 100 रुपयों का मर्तबान। नीला भाग दावों में लौटता है।', 'लोगों से लिए 100 रुपयों का जार। नीला हिस्सा क्लेम में वापस जाता है।', 'Logon se liye 100 rupayon ka jar. Neela hissa claim mein wapas jaata hai.'),
  state: { r: 70 },
  controls: [{ kind: 'slider', key: 'r', label: t('Paid as claims from every ₹100', 'हर ₹100 में से दावों पर ख़र्च', 'हर ₹100 में से क्लेम में दिया', 'Har ₹100 mein se claim mein diya'), min: 30, max: 120, step: 5, show: (v) => same(`₹${v}`) }],
  scene: wrap(`${office(80, 222, 1.1)}<rect x="196" y="52" width="128" height="170" rx="16" fill="#fff"/><clipPath id="mrj"><rect x="198" y="54" width="124" height="166" rx="14"/></clipPath><g clip-path="url(#mrj)"><rect x="198" y="54" width="124" height="166" fill="${C.sun}" stroke="none"/><g data-p="fill"><rect x="196" y="54" width="128" height="180" fill="${C.blue}"/></g></g><rect x="196" y="52" width="128" height="170" rx="16" fill="none"/><path d="M204 52h112" stroke-width="9"/>
<text x="260" y="204" ${big(25)} data-p="c" style="fill:#fff"></text><text x="260" y="88" ${big(22)} data-p="k"></text>${person(430, 254, { top: C.leaf, s: 1.1 })}`),
  paint: (p, s) => { const v = Math.min(100, s.r!); move(p('fill'), 0, 166 * (1 - v / 100)); text(p('c'), `₹${s.r}`); text(p('k'), s.r! <= 80 ? `₹${100 - s.r!}` : ''); },
  out: (s) => ({ bad: s.r! < 50 || s.r! > 100, big: same(`${s.r}%`), say: s.r! > 100
    ? t('It pays out more than it collects. Good for claims today, but the price may go up.', 'जितना लेती है, उससे अधिक देती है। आज दावों के लिए अच्छा, पर मूल्य बढ़ सकता है।', 'जितना लेती है, उससे ज़्यादा दे रही है। आज क्लेम के लिए अच्छा, पर दाम बढ़ सकता है।', 'Jitna leti hai, usse zyada de rahi hai. Aaj claim ke liye achha, par daam badh sakta hai.')
    : s.r! < 50 ? t('Less than half goes back to sick people. Ask why.', 'आधे से कम बीमार लोगों तक लौटता है। कारण पूछिए।', 'आधे से कम बीमार लोगों के पास वापस जाता है। पूछो क्यों।', 'Aadhe se kam bimar logon ke paas wapas jaata hai. Poochho kyun.')
      : t('Most of the money goes back as claims. The rest runs the company.', 'अधिकांश राशि दावों में लौटती है। शेष से कंपनी चलती है।', 'ज़्यादातर पैसा क्लेम में वापस जाता है। बाकी से कंपनी चलती है।', 'Zyadatar paisa claim mein wapas jaata hai. Baaki se company chalti hai.') }),
  demo: [{ r: 70 }, { r: 40 }, { r: 115 }, { r: 85 }],
};

/* 3 TPA: the helper between hospital and company */
const TP = [
  t('You show the card at the hospital desk. The hospital sends your papers.', 'आप अस्पताल के काउंटर पर कार्ड दिखाते हैं। अस्पताल आपके काग़ज़ भेजता है।', 'आप हॉस्पिटल के काउंटर पर कार्ड दिखाते हो। हॉस्पिटल आपके पेपर भेजता है।', 'Aap hospital ke counter par card dikhate ho. Hospital aapke paper bhejta hai.'),
  t('The TPA collects and checks the papers. It works for the company, for a fee.', 'TPA काग़ज़ इकट्ठे करके जाँचता है। वह शुल्क लेकर कंपनी के लिए काम करता है।', 'TPA पेपर जमा करके चेक करता है। वो फीस लेकर कंपनी का काम करता है।', 'TPA paper jama karke check karta hai. Woh fees lekar company ka kaam karta hai.'),
  t('The company decides. A refusal needs approval from a committee in the company.', 'निर्णय कंपनी का होता है। अस्वीकार करने के लिए कंपनी की समिति की मंज़ूरी चाहिए।', 'फैसला कंपनी का होता है। रिजेक्ट करने के लिए कंपनी की कमेटी की मंज़ूरी चाहिए।', 'Faisla company ka hota hai. Reject karne ke liye company ki committee ki manzoori chahiye.'),
];
export const tpa: Visual = {
  alt: t('A helper on a scooter carries papers from the hospital to the insurance company.', 'स्कूटर पर एक सहायक अस्पताल से बीमा कंपनी तक काग़ज़ ले जाता है।', 'स्कूटर पर एक हेल्पर हॉस्पिटल से कंपनी तक पेपर ले जाता है।', 'Scooter par ek helper hospital se company tak paper le jaata hai.'),
  state: { s: 1 },
  controls: [{ kind: 'choice', key: 's', label: t('Step', 'चरण', 'स्टेप', 'Step'), options: [{ v: 0, t: t('Hospital', 'अस्पताल', 'हॉस्पिटल', 'Hospital') }, { v: 1, t: same('TPA') }, { v: 2, t: t('Company', 'कंपनी', 'कंपनी', 'Company') }] }],
  scene: wrap(`${hospital(76, 222, 1.05)}${office(444, 222, 1.15)}<g data-p="go"><circle cx="-34" cy="214" r="14" fill="#fff"/><circle cx="34" cy="214" r="14" fill="#fff"/><path d="M-34 206q0-22 24-22h18l8 18h16l-6-44" fill="none" stroke="${C.red}" stroke-width="8"/><g transform="translate(-4 194) scale(.8)">${person(0, 0, { top: C.orange })}</g><rect x="-58" y="156" width="32" height="28" rx="4" fill="${C.sun}"/><path d="M-50 164h16M-50 172h10" stroke-width="3"/></g>${tick(444, 62, 'ok')}`),
  paint: (p, s) => { move(p('go'), [186, 262, 344][s.s!]!); show(p('ok'), s.s === 2); },
  out: (s) => ({ say: TP[s.s!]! }),
  demo: [{ s: 0 }, { s: 1 }, { s: 2 }],
};

/* 4 Five year rule */
export const fiveYear: Visual = {
  alt: t('A road of years. After year 5 a shield protects the person.', 'वर्षों की सड़क। 5वें वर्ष के बाद एक ढाल व्यक्ति की रक्षा करती है।', 'सालों की सड़क। 5 साल के बाद एक ढाल बंदे को बचाती है।', 'Saalon ki sadak. 5 saal ke baad ek dhaal bande ko bachati hai.'),
  state: { y: 3, f: 0 },
  controls: [
    { kind: 'slider', key: 'y', label: t('Years without a break', 'बिना रुकावट के वर्ष', 'बिना गैप के साल', 'Bina gap ke saal'), min: 0, max: 8, step: 1, show: (v) => same(String(v)) },
    { kind: 'choice', key: 'f', label: t('What was wrong in the form?', 'फ़ॉर्म में क्या ग़लत था?', 'फॉर्म में क्या गलत था?', 'Form mein kya galat tha?'), options: [{ v: 0, t: t('Forgot to tell', 'बताना भूल गए', 'बताना भूल गए', 'Batana bhool gaye') }, { v: 1, t: t('Proven fraud', 'सिद्ध धोखाधड़ी', 'साबित हुआ धोखा', 'Saabit hua dhokha') }] },
  ],
  scene: wrap(`<path d="M40 236h440" stroke="#fff" stroke-width="12"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((y) => `<circle cx="${50 + y * 52}" cy="236" r="${y === 5 ? 15 : 11}" fill="${y >= 5 ? C.leaf : '#fff'}"/><text x="${50 + y * 52}" y="242" ${big(15)} style="${y >= 5 ? 'fill:#fff' : ''}">${y}</text>`).join('')}
<g data-p="me">${person(0, 214, { top: C.orange, long: true })}<g data-p="sh"><path d="M22 118c16 0 28-6 36-13 8 7 20 13 36 13 0 38-10 62-36 76-26-14-36-38-36-76z" fill="${C.blue}"/><path d="M44 152l10 12 20-24" stroke="#fff" stroke-width="7" fill="none"/></g></g>`),
  paint: (p, s) => { move(p('me'), Math.min(400, 50 + s.y! * 52)); show(p('sh'), safeAfter5(s.y!, !!s.f)); },
  out: (s) => { const ok = safeAfter5(s.y!, !!s.f); return { bad: !ok, say: ok
    ? t('5 years are complete. The company cannot refuse because of an old detail missed in the form.', '5 वर्ष पूरे हुए। फ़ॉर्म में छूटी पुरानी बात के कारण कंपनी मना नहीं कर सकती।', '5 साल पूरे हो गए। फॉर्म में छूटी पुरानी बात पर कंपनी अब मना नहीं कर सकती।', '5 saal poore ho gaye. Form mein chhooti purani baat par company ab mana nahi kar sakti.')
    : s.f ? t('Fraud is never protected, not even after 5 years.', 'धोखाधड़ी को कभी सुरक्षा नहीं मिलती, 5 वर्ष के बाद भी नहीं।', 'धोखा किया हो, तो 5 साल बाद भी नहीं बचोगे।', 'Dhokha kiya ho, toh 5 saal baad bhi nahi bachoge.')
      : t('Before 5 years the company can still question what you wrote in the form.', '5 वर्ष से पहले कंपनी फ़ॉर्म में लिखी बातों पर प्रश्न उठा सकती है।', '5 साल से पहले कंपनी फॉर्म में लिखी बात पर सवाल उठा सकती है।', '5 saal se pehle company form mein likhi baat par sawaal utha sakti hai.') }; },
  demo: [{ y: 1, f: 0 }, { y: 4, f: 0 }, { y: 5, f: 0 }, { y: 7, f: 1 }],
};

/* 5 Extra premium */
export const loading: Visual = {
  alt: t('A price tag with an extra red part added on top.', 'एक मूल्य पर्ची जिस पर लाल अतिरिक्त भाग जुड़ा है।', 'दाम का टैग, जिसके ऊपर एक्स्ट्रा लाल हिस्सा जुड़ा है।', 'Daam ka tag, jiske upar extra laal hissa juda hai.'),
  state: { e: 25 },
  controls: [{ kind: 'slider', key: 'e', label: t('Extra asked', 'अतिरिक्त माँग', 'कितना एक्स्ट्रा मांगा', 'Kitna extra maanga'), min: 0, max: 100, step: 5, show: (v) => same(`${v}%`) }],
  scene: wrap(`${person(84, 254, { top: C.leaf, s: 1.15 })}<g data-p="ex"><rect x="196" y="120" width="130" height="102" fill="${C.red}"/></g><rect x="196" y="138" width="130" height="84" fill="${C.blue}"/><text x="261" y="188" ${big(23)} style="fill:#fff">₹15,000</text><text x="414" y="128" ${big(24)} data-p="x" style="fill:${C.red}"></text>`),
  paint: (p, s) => { move(p('ex'), 0, 18 - 84 * (s.e! / 100)); show(p('ex'), s.e! > 0); text(p('x'), s.e ? `+ ${rs(loaded(15000, s.e!).extra)}` : ''); },
  out: (s) => { const l = loaded(15000, s.e!); return { bad: s.e! > 0, big: t(`${rs(l.total)} a year`, `${rs(l.total)} प्रति वर्ष`, `${rs(l.total)} साल का`, `${rs(l.total)} saal ka`), say: !s.e
    ? t('Normal price. Nothing extra for health.', 'सामान्य मूल्य। स्वास्थ्य के कारण कुछ अतिरिक्त नहीं।', 'नॉर्मल दाम। सेहत की वजह से कुछ एक्स्ट्रा नहीं।', 'Normal daam. Sehat ki wajah se kuch extra nahi.')
    : t('The company asks this extra because of an illness. In paper B it stays at every renewal too.', 'बीमारी के कारण कंपनी यह अतिरिक्त राशि माँगती है। दस्तावेज़ B में यह हर नवीनीकरण पर भी रहती है।', 'बीमारी की वजह से कंपनी ये एक्स्ट्रा मांगती है। पेपर B में ये हर रिन्यूअल पर भी लगता है।', 'Bimari ki wajah se company ye extra maangti hai. Paper B mein ye har renewal par bhi lagta hai.') }; },
  demo: [{ e: 0 }, { e: 25 }, { e: 50 }, { e: 100 }],
};

/* 6 Underwriting: four answers to the form */
const FORM = `<rect x="206" y="64" width="112" height="144" rx="6" fill="${C.cream}"/><path d="M222 88h80M222 108h80M222 128h52" stroke="#8d87a8" stroke-width="4"/>`;
export const underwrite: Visual = cases(
  t('A health form. A mark shows what the company answered.', 'स्वास्थ्य फ़ॉर्म। निशान बताता है कि कंपनी ने क्या उत्तर दिया।', 'हेल्थ फॉर्म। निशान बताता है कि कंपनी ने क्या जवाब दिया।', 'Health form. Nishaan batata hai ki company ne kya jawab diya.'),
  t('The company\'s answer', 'कंपनी का उत्तर', 'कंपनी का जवाब', 'Company ka jawab'), [
    { t: t('Normal price', 'सामान्य मूल्य', 'नॉर्मल दाम', 'Normal daam'), ok: true, icon: `${FORM}<path d="M238 172l16 18 32-38" stroke="${C.leaf}" stroke-width="10" fill="none"/>`, say: t('Fit person, clean reports. The policy is given at the normal price.', 'स्वस्थ व्यक्ति, साफ़ रिपोर्ट। पॉलिसी सामान्य मूल्य पर मिली।', 'फिट बंदा, रिपोर्ट साफ। पॉलिसी नॉर्मल दाम पर मिल गई।', 'Fit banda, report saaf. Policy normal daam par mil gayi.') },
    { t: t('Extra price', 'अतिरिक्त मूल्य', 'एक्स्ट्रा दाम', 'Extra daam'), ok: true, icon: `${FORM}<circle cx="262" cy="172" r="26" fill="${C.sun}"/><path d="M262 158v28M248 172h28" stroke-width="6"/>`, say: t('High blood pressure. The policy is given, but it costs more.', 'उच्च रक्तचाप। पॉलिसी मिली, पर मूल्य अधिक है।', 'बीपी हाई है। पॉलिसी मिली, पर महंगी।', 'BP high hai. Policy mili, par mehngi.') },
    { t: t('Longer wait', 'लंबी प्रतीक्षा', 'लंबी वेटिंग', 'Lambi waiting'), ok: true, icon: `${FORM}<circle cx="262" cy="172" r="26" fill="#fff"/><path d="M262 156v17l12 8" stroke-width="5" fill="none"/>`, say: t('Old knee trouble. The policy is given, but the knee has to wait.', 'घुटने की पुरानी तकलीफ़। पॉलिसी मिली, पर घुटने के लिए प्रतीक्षा है।', 'घुटने की पुरानी दिक्कत। पॉलिसी मिली, पर घुटने के लिए वेटिंग है।', 'Ghutne ki purani dikkat. Policy mili, par ghutne ke liye waiting hai.') },
    { t: t('Refused', 'अस्वीकार', 'मना कर दिया', 'Mana kar diya'), ok: false, icon: `${FORM}<path d="M244 154l36 36M280 154l-36 36" stroke="${C.red}" stroke-width="10"/>`, say: t('This company said no. Another company can still say yes. Do not hide the refusal.', 'इस कंपनी ने मना किया। दूसरी कंपनी हाँ कह सकती है। अस्वीकृति छिपाइए नहीं।', 'इस कंपनी ने मना किया। दूसरी हाँ बोल सकती है। मना होने की बात छुपाना मत।', 'Is company ne mana kiya. Doosri haan bol sakti hai. Mana hone ki baat chhupana mat.') },
  ]);

/* 7 Fixed money or actual bill */
export const fixedBill: Visual = {
  alt: t('A hospital bill next to the money that comes from the policy.', 'अस्पताल का बिल और उसके पास पॉलिसी से मिलने वाली राशि।', 'हॉस्पिटल का बिल और उसके साथ में पॉलिसी से मिला पैसा।', 'Hospital ka bill aur uske saath mein policy se mila paisa.'),
  who: [t('You get', 'आपको मिलेगा', 'आपको मिलेगा', 'Aapko milega'), t('From your pocket', 'आपकी जेब से', 'आपकी जेब से', 'Aapki jeb se')],
  state: { k: 1, b: 200000 },
  controls: [
    { kind: 'choice', key: 'k', label: t('Type of policy', 'पॉलिसी का प्रकार', 'पॉलिसी कौन सी', 'Policy kaunsi'), options: [{ v: 0, t: t('Pays the bill', 'बिल चुकाती है', 'बिल भरती है', 'Bill bharti hai') }, { v: 1, t: t('Fixed ₹5,00,000', 'निश्चित ₹5,00,000', 'फिक्स ₹5,00,000', 'Fixed ₹5,00,000') }] },
    { kind: 'slider', key: 'b', label: t('Hospital bill', 'अस्पताल बिल', 'हॉस्पिटल बिल', 'Hospital bill'), min: 100000, max: 1000000, step: 100000, show: (v) => same(rs(v)) },
  ],
  scene: wrap(`${person(70, 254, { top: C.orange, long: true, s: 1.1 })}<path d="M150 222h330" />${`<rect x="190" y="42" width="100" height="180" fill="#fff"/><g data-p="bill"><rect x="190" y="42" width="100" height="180" fill="${C.red}"/></g>`}<rect x="350" y="42" width="100" height="180" fill="#fff"/><g data-p="pay"><rect x="350" y="42" width="100" height="180" fill="${C.blue}"/></g>${label(240, 246, t('Bill', 'बिल', 'बिल', 'Bill'), big(18))}${label(400, 246, t('You get', 'मिलेगा', 'मिलेगा', 'Milega'), big(18))}`),
  paint: (p, s) => { const f = fixedPay(s.b!, !!s.k); const h = (e: SVGElement, v: number) => { e.style.transformOrigin = '0 222px'; e.style.transform = `scaleY(${v / 1000000})`; }; h(p('bill'), s.b!); h(p('pay'), f.get); },
  out: (s) => { const f = fixedPay(s.b!, !!s.k); return { money: { total: f.get + f.pocket, company: f.get, you: f.pocket }, bad: f.pocket > 0, say: s.k
    ? (f.extra ? t('The illness is on the list, so ₹5,00,000 comes whatever the bill is. The rest can help while you cannot work.', 'बीमारी सूची में है, इसलिए बिल जो भी हो ₹5,00,000 मिलते हैं। शेष राशि काम न कर पाने के समय सहारा बनती है।', 'बीमारी लिस्ट में है, इसलिए बिल जो भी हो, ₹5,00,000 मिलेंगे। बाकी पैसा तब काम आएगा जब आप काम पर नहीं जा पाओगे।', 'Bimari list mein hai, isliye bill jo bhi ho, ₹5,00,000 milenge. Baaki paisa tab kaam aayega jab aap kaam par nahi ja paoge.')
      : t('Fixed means fixed. A bigger bill does not bring more money.', 'निश्चित का अर्थ निश्चित है। बड़ा बिल होने पर भी अधिक नहीं मिलता।', 'फिक्स मतलब फिक्स। बिल बड़ा हुआ, तो भी ज़्यादा नहीं मिलेगा।', 'Fixed matlab fixed. Bill bada hua, toh bhi zyada nahi milega.'))
    : t('This kind pays the real bill, up to the cover of ₹10,00,000. Nothing extra stays with you.', 'यह प्रकार वास्तविक बिल चुकाता है, ₹10,00,000 की बीमा राशि तक। आपके पास अतिरिक्त कुछ नहीं बचता।', 'ये वाली असली बिल भरती है, ₹10,00,000 के कवर तक। आपके हाथ में एक्स्ट्रा कुछ नहीं आता।', 'Ye wali asli bill bharti hai, ₹10,00,000 ke cover tak. Aapke haath mein extra kuch nahi aata.') }; },
  demo: [{ k: 0, b: 200000 }, { k: 1, b: 200000 }, { k: 1, b: 800000 }, { k: 0, b: 800000 }],
};

/* 8 Reasonable charges */
export const fairPrice: Visual = {
  alt: t('Three hospitals ask nearly the same price for one operation. Yours can ask more.', 'तीन अस्पताल एक ऑपरेशन का लगभग समान मूल्य लेते हैं। आपका अधिक ले सकता है।', 'तीन हॉस्पिटल एक ऑपरेशन का लगभग एक जैसा दाम लेते हैं। आपका ज़्यादा ले सकता है।', 'Teen hospital ek operation ka lagbhag ek jaisa daam lete hain. Aapka zyada le sakta hai.'),
  state: { b: 160000 },
  controls: [{ kind: 'slider', key: 'b', label: t('Your hospital asks', 'आपका अस्पताल माँगता है', 'आपका हॉस्पिटल मांगता है', 'Aapka hospital maangta hai'), min: 80000, max: 200000, step: 10000, show: (v) => same(rs(v)) }],
  scene: wrap(`${[80, 95, 100].map((v, i) => `<rect x="${36 + i * 94}" y="${222 - v * 0.85}" width="82" height="${v * 0.85}" fill="${C.sky}"/><text x="${77 + i * 94}" y="206" ${big(16)}>${rs(v * 1000)}</text>`).join('')}<rect x="356" y="52" width="86" height="170" fill="#fff"/><clipPath id="fpc"><rect x="357" y="52" width="84" height="170"/></clipPath><g clip-path="url(#fpc)"><g data-p="over"><rect x="356" y="52" width="86" height="180" fill="${C.red}"/></g><g data-p="fair"><rect x="356" y="52" width="86" height="180" fill="${C.blue}"/></g></g><rect x="356" y="52" width="86" height="170" fill="none"/><path d="M30 137h460" stroke="${C.ink}" stroke-dasharray="9 7"/>${label(399, 246, t('Yours', 'आपका', 'आपका', 'Aapka'), big(18))}`),
  paint: (p, s) => { move(p('over'), 0, 170 - s.b! * 0.00085); move(p('fair'), 0, 170 - Math.min(s.b!, 100000) * 0.00085); },
  out: (s) => { const m = capped(s.b!, 100000); return { money: m, bad: m.you > 0, say: m.you
    ? t('Other hospitals nearby charge up to ₹1,00,000. The company may call the rest "not reasonable" and leave it to you.', 'आस-पास के अस्पताल ₹1,00,000 तक लेते हैं। कंपनी शेष को "अनुचित" कहकर आप पर छोड़ सकती है।', 'आस-पास के हॉस्पिटल ₹1,00,000 तक लेते हैं। कंपनी बाकी को "ज़्यादा चार्ज" बोलकर आप पर डाल सकती है।', 'Aas-paas ke hospital ₹1,00,000 tak lete hain. Company baaki ko "zyada charge" bolkar aap par daal sakti hai.')
    : t('Your price is like the others in the area. No problem.', 'आपका मूल्य क्षेत्र के अन्य अस्पतालों जैसा है। कोई समस्या नहीं।', 'आपका दाम इलाके के बाकी हॉस्पिटल जैसा ही है। कोई दिक्कत नहीं।', 'Aapka daam ilaake ke baaki hospital jaisa hi hai. Koi dikkat nahi.') }; },
  demo: [{ b: 90000 }, { b: 130000 }, { b: 160000 }, { b: 200000 }],
};

/* 9 Medically necessary */
const BED = `<path d="M196 190v-54M196 172h132v18M196 156h132v16" fill="none" stroke-width="7"/><circle cx="222" cy="142" r="13" fill="${C.skin}"/><path d="M238 154q44-22 84 0z" fill="${C.sky}"/>`;
export const needed: Visual = cases(
  t('A hospital bed. A tick or cross shows if the stay was needed.', 'अस्पताल का बिस्तर। निशान बताता है कि भर्ती आवश्यक थी या नहीं।', 'हॉस्पिटल का बेड। निशान बताता है कि एडमिट होना ज़रूरी था या नहीं।', 'Hospital ka bed. Nishaan batata hai ki admit hona zaroori tha ya nahi.'),
  t('Why in hospital?', 'अस्पताल में क्यों?', 'हॉस्पिटल में क्यों?', 'Hospital mein kyun?'), [
    { t: t('Operation advised', 'ऑपरेशन की सलाह', 'डॉक्टर ने ऑपरेशन बोला', 'Doctor ne operation bola'), ok: true, icon: `${BED}<path d="M262 76v40M242 96h40" stroke="${C.red}" stroke-width="12"/>`, say: t('A doctor wrote why the operation is needed. This is the clear case.', 'डॉक्टर ने लिखा कि ऑपरेशन क्यों आवश्यक है। यह स्पष्ट स्थिति है।', 'डॉक्टर ने लिखा कि ऑपरेशन क्यों ज़रूरी है। ये एकदम साफ केस है।', 'Doctor ne likha ki operation kyun zaroori hai. Ye ekdum saaf case hai.') },
    { t: t('Only tests', 'केवल जाँच', 'सिर्फ टेस्ट', 'Sirf test'), ok: false, icon: `${BED}<path d="M246 68h30M252 68v34a9 9 0 0 0 18 0V68" fill="${C.sun}"/>`, say: t('Tests that can be done without a bed. The company may say no.', 'ऐसी जाँच जो बिना भर्ती हो सकती थी। कंपनी मना कर सकती है।', 'ऐसे टेस्ट जो बिना एडमिट हुए हो जाते। कंपनी मना कर सकती है।', 'Aise test jo bina admit hue ho jaate. Company mana kar sakti hai.') },
    { t: t('3 extra days to rest', 'आराम के 3 अतिरिक्त दिन', 'आराम के 3 दिन एक्स्ट्रा', 'Aaram ke 3 din extra'), ok: false, icon: `${BED}<text x="262" y="110" ${big(30)}>+3</text>`, say: t('The treatment was needed, but the extra days were not. Those days can be cut.', 'इलाज आवश्यक था, अतिरिक्त दिन नहीं। वे दिन काटे जा सकते हैं।', 'इलाज ज़रूरी था, एक्स्ट्रा दिन नहीं। वो दिन कट सकते हैं।', 'Ilaaj zaroori tha, extra din nahi. Woh din kat sakte hain.') },
  ]);

/* 10 New-type treatments */
const NT = [500000, 100000, 125000];
export const newTreat: Visual = {
  alt: t('A robot arm works over an operation table. The bar shows the limit for it.', 'रोबोट की भुजा ऑपरेशन मेज़ पर काम करती है। पट्टी उसकी सीमा दिखाती है।', 'रोबोट का हाथ ऑपरेशन टेबल पर काम कर रहा है। पट्टी उसकी लिमिट दिखाती है।', 'Robot ka haath operation table par kaam kar raha hai. Patti uski limit dikhati hai.'),
  state: { k: 1, b: 300000 },
  controls: [
    { kind: 'choice', key: 'k', label: t('Paper', 'दस्तावेज़', 'पेपर', 'Paper'), options: [{ v: 0, t: same('A') }, { v: 1, t: same('B') }, { v: 2, t: same('C') }] },
    { kind: 'slider', key: 'b', label: t('Robot operation bill', 'रोबोट ऑपरेशन का बिल', 'रोबोट ऑपरेशन का बिल', 'Robot operation ka bill'), min: 100000, max: 500000, step: 50000, show: (v) => same(rs(v)) },
  ],
  scene: wrap(`<path d="M60 206h210v-18H60zM84 206v24M246 206v24" fill="#c9cdd8"/><circle cx="92" cy="172" r="15" fill="${C.skin}"/><path d="M110 186q70-34 146 0z" fill="${C.sky}"/><path d="M300 230V74l-54-30-52 40v50" fill="none" stroke="#8d93a6" stroke-width="13"/><path d="M194 134l-8 22M194 134l8 22" stroke-width="5"/><circle cx="246" cy="44" r="10" fill="${C.sun}"/><circle cx="300" cy="74" r="10" fill="${C.sun}"/><circle cx="194" cy="84" r="10" fill="${C.sun}"/>
<rect x="380" y="42" width="84" height="180" fill="#fff"/><clipPath id="ntc"><rect x="381" y="42" width="82" height="180"/></clipPath><g clip-path="url(#ntc)"><g data-p="over"><rect x="380" y="42" width="84" height="190" fill="${C.red}"/></g><g data-p="paid"><rect x="380" y="42" width="84" height="190" fill="${C.blue}"/></g></g><rect x="380" y="42" width="84" height="180" fill="none"/><g data-p="cap"><path d="M364 42h116" stroke-width="5" stroke-dasharray="9 6"/></g>`),
  paint: (p, s) => { const m = capped(s.b!, NT[s.k!]!); move(p('over'), 0, 180 - s.b! * 0.00036); move(p('paid'), 0, 180 - m.company * 0.00036); move(p('cap'), 0, 180 - NT[s.k!]! * 0.00036); },
  out: (s) => { const m = capped(s.b!, NT[s.k!]!); return { money: m, bad: m.you > 0, say: [
    t('Paper A: these treatments are paid up to the base cover. Here that is ₹5,00,000.', 'दस्तावेज़ A: इन उपचारों का भुगतान मूल बीमा राशि तक है। यहाँ वह ₹5,00,000 है।', 'पेपर A: इन इलाज का पैसा बेस कवर तक मिलता है। यहाँ वो ₹5,00,000 है।', 'Paper A: in ilaaj ka paisa base cover tak milta hai. Yahan woh ₹5,00,000 hai.'),
    t('Paper B: most robot operations stop at ₹1,00,000. Cancer and heart ones are not under this limit.', 'दस्तावेज़ B: अधिकांश रोबोट ऑपरेशन ₹1,00,000 पर रुकते हैं। कैंसर और हृदय वाले इस सीमा में नहीं आते।', 'पेपर B: ज़्यादातर रोबोट ऑपरेशन ₹1,00,000 पर रुक जाते हैं। कैंसर और हार्ट वाले इस लिमिट में नहीं आते।', 'Paper B: zyadatar robot operation ₹1,00,000 par ruk jaate hain. Cancer aur heart wale is limit mein nahi aate.'),
    t('Paper C: a robot operation is paid up to 25% of the cover. For ₹5,00,000 that is ₹1,25,000.', 'दस्तावेज़ C: रोबोट ऑपरेशन बीमा राशि के 25% तक। ₹5,00,000 पर यह ₹1,25,000 है।', 'पेपर C: रोबोट ऑपरेशन का कवर के 25% तक मिलता है। ₹5,00,000 पर वो ₹1,25,000 हुआ।', 'Paper C: robot operation ka cover ke 25% tak milta hai. ₹5,00,000 par woh ₹1,25,000 hua.')][s.k!]! }; },
  demo: [{ k: 0, b: 300000 }, { k: 1, b: 300000 }, { k: 2, b: 300000 }, { k: 1, b: 100000 }],
};

/* 11 Two policies, one bill */
export const twoPol: Visual = {
  alt: t('One bill is filled first from the office policy, then from your own.', 'एक बिल पहले कार्यालय की पॉलिसी से, फिर आपकी अपनी पॉलिसी से भरता है।', 'एक बिल पहले ऑफिस की पॉलिसी से भरता है, फिर आपकी अपनी से।', 'Ek bill pehle office ki policy se bharta hai, phir aapki apni se.'),
  state: { b: 600000 },
  controls: [{ kind: 'slider', key: 'b', label: t('Hospital bill', 'अस्पताल बिल', 'हॉस्पिटल बिल', 'Hospital bill'), min: 100000, max: 1000000, step: 50000, show: (v) => same(rs(v)) }],
  scene: wrap(`${label(86, 60, t('Office', 'कार्यालय', 'ऑफिस', 'Office'), big(19))}<text x="86" y="84" ${big(18)}>₹3,00,000</text>${office(86, 222, 1.05)}<rect x="206" y="42" width="108" height="180" fill="#fff"/><clipPath id="tpc"><rect x="207" y="42" width="106" height="180"/></clipPath><g clip-path="url(#tpc)"><g data-p="you"><rect x="206" y="42" width="108" height="190" fill="${C.red}"/></g><g data-p="two"><rect x="206" y="42" width="108" height="190" fill="${C.leaf}"/></g><g data-p="one"><rect x="206" y="42" width="108" height="190" fill="${C.blue}"/></g></g><rect x="206" y="42" width="108" height="180" fill="none"/>
${label(436, 60, t('Your own', 'आपकी अपनी', 'आपकी अपनी', 'Aapki apni'), big(19))}<text x="436" y="84" ${big(18)}>₹5,00,000</text><path d="M392 152a44 44 0 0 1 88 0z" fill="${C.leaf}"/><path d="M436 152v56q0 13-13 13" fill="none" stroke-width="5"/>`),
  paint: (p, s) => { const m = twoPolicies(s.b!, 300000, 500000); const y = (v: number) => 180 - v * 0.00018; move(p('you'), 0, y(s.b!)); move(p('two'), 0, y(m.first + m.second)); move(p('one'), 0, y(m.first)); },
  out: (s) => { const m = twoPolicies(s.b!, 300000, 500000); return { money: { total: s.b!, company: m.first + m.second, you: m.you }, bad: m.you > 0, say: !m.second
    ? t('The office policy is enough. Your own policy is not touched, so its bonus is safe.', 'कार्यालय की पॉलिसी पर्याप्त है। आपकी अपनी पॉलिसी का उपयोग नहीं हुआ, उसका बोनस सुरक्षित है।', 'ऑफिस की पॉलिसी से काम हो गया। अपनी वाली को हाथ नहीं लगा, उसका बोनस सेफ है।', 'Office ki policy se kaam ho gaya. Apni wali ko haath nahi laga, uska bonus safe hai.')
    : m.you ? t('Both policies are used up. Only the last part is yours.', 'दोनों पॉलिसियाँ समाप्त हुईं। केवल अंतिम भाग आपका है।', 'दोनों पॉलिसी खत्म हो गईं। बस आखिरी हिस्सा आपका है।', 'Dono policy khatam ho gayin. Bas aakhri hissa aapka hai.')
      : t(`Blue ${rs(m.first)} from the office, green ${rs(m.second)} from your own policy.`, `नीला ${rs(m.first)} कार्यालय से, हरा ${rs(m.second)} आपकी पॉलिसी से।`, `नीला ${rs(m.first)} ऑफिस से, हरा ${rs(m.second)} अपनी पॉलिसी से।`, `Neela ${rs(m.first)} office se, hara ${rs(m.second)} apni policy se.`) }; },
  demo: [{ b: 250000 }, { b: 600000 }, { b: 800000 }, { b: 1000000 }],
};

/* 12 Changing plan in the same company */
export const changePlan: Visual = {
  alt: t('Two doors in one office. A bag of finished months goes through with you, or stays behind.', 'एक ही कार्यालय के दो दरवाज़े। पूरे हुए महीनों का थैला साथ जाता है या पीछे छूटता है।', 'एक ही ऑफिस के दो दरवाज़े। पूरे हुए महीनों का बैग साथ जाता है या पीछे छूट जाता है।', 'Ek hi office ke do darwaze. Poore hue mahino ka bag saath jaata hai ya peeche chhoot jaata hai.'),
  state: { k: 0, m: 24 },
  controls: [
    { kind: 'choice', key: 'k', label: t('How do you change?', 'कैसे बदलेंगे?', 'कैसे बदलोगे?', 'Kaise badloge?'), options: [{ v: 0, t: t('Ask to shift', 'बदलने का अनुरोध', 'शिफ्ट करने को बोलो', 'Shift karne ko bolo') }, { v: 1, t: t('Buy as new', 'नई ख़रीदें', 'नई ले लो', 'Nayi le lo') }] },
    { kind: 'slider', key: 'm', label: t('Months already covered', 'पूरे हुए महीने', 'कितने महीने हो गए', 'Kitne mahine ho gaye'), min: 0, max: 48, step: 6, show: (v) => same(String(v)) },
  ],
  scene: wrap(`<rect x="120" y="40" width="372" height="182" fill="#dfe8f7"/><rect x="164" y="82" width="86" height="140" fill="#c9cdd8"/><rect x="364" y="82" width="86" height="140" fill="${C.sky}"/><circle cx="236" cy="156" r="5" fill="${C.ink}"/><circle cx="436" cy="156" r="5" fill="${C.ink}"/>${label(207, 70, t('Old plan', 'पुरानी योजना', 'पुराना प्लान', 'Purana plan'), big(18))}${label(407, 70, t('New plan', 'नई योजना', 'नया प्लान', 'Naya plan'), big(18))}<g data-p="bag"><path d="M-24 172q0-28 24-28t24 28" fill="none" stroke-width="5"/><rect x="-36" y="170" width="72" height="56" rx="9" fill="${C.orange}"/><text x="0" y="207" ${big(24)} data-p="n"></text></g>${person(312, 254, { top: C.leaf, s: 1.05 })}`),
  paint: (p, s) => { text(p('n'), String(s.m)); move(p('bag'), s.k ? 207 : 407); },
  out: (s) => { const l = waitLeft(36, s.m!, !s.k); return { bad: l > 0 && !!s.k, big: t(`${l} months of waiting left`, `${l} महीने की प्रतीक्षा शेष`, `${l} महीने की वेटिंग बाकी`, `${l} mahine ki waiting baaki`), say: s.k
    ? t('As a new customer you start again from zero.', 'नए ग्राहक के रूप में आप फिर शून्य से शुरू करते हैं।', 'नए कस्टमर बनोगे, तो फिर ज़ीरो से शुरू।', 'Naye customer banoge, toh phir zero se shuru.')
    : s.m! < 36 ? t('Your finished months come along. Before 36 months the company may check your health again.', 'पूरे हुए महीने साथ आते हैं। 36 महीने से पहले कंपनी स्वास्थ्य की फिर जाँच कर सकती है।', 'पूरे हुए महीने साथ आते हैं। 36 महीने से पहले कंपनी सेहत दोबारा चेक कर सकती है।', 'Poore hue mahine saath aate hain. 36 mahine se pehle company sehat dobara check kar sakti hai.')
      : t('36 months are complete. All your finished waiting comes along.', '36 महीने पूरे। आपकी पूरी प्रतीक्षा साथ आती है।', '36 महीने पूरे। आपकी सारी वेटिंग साथ आती है।', '36 mahine poore. Aapki saari waiting saath aati hai.') }; },
  demo: [{ k: 0, m: 24 }, { k: 1, m: 24 }, { k: 0, m: 36 }],
};

/* 13 Where to complain */
const CP = [
  t('Write to the company\'s complaint officer first. Keep the date and the number.', 'पहले कंपनी के शिकायत अधिकारी को लिखिए। तारीख़ और संख्या सँभालिए।', 'पहले कंपनी के शिकायत वाले अफसर को लिखो। तारीख और नंबर संभालकर रखो।', 'Pehle company ke shikayat wale afsar ko likho. Taareekh aur number sambhalkar rakho.'),
  t('No answer in 30 days, or a bad answer? Now the next step opens.', '30 दिन में उत्तर नहीं, या उत्तर ठीक नहीं? अब अगला चरण खुलता है।', '30 दिन में जवाब नहीं, या जवाब ठीक नहीं? अब अगला स्टेप खुल गया।', '30 din mein jawab nahi, ya jawab theek nahi? Ab agla step khul gaya.'),
  t('The Insurance Ombudsman: free, no lawyer, claims up to ₹50 lakh. Go within 1 year.', 'बीमा लोकपाल: निःशुल्क, वकील नहीं, ₹50 लाख तक के दावे। 1 वर्ष के भीतर जाइए।', 'बीमा लोकपाल: फ्री, वकील नहीं चाहिए, ₹50 लाख तक के क्लेम। 1 साल के अंदर जाओ।', 'Bima Lokpal: free, vakeel nahi chahiye, ₹50 lakh tak ke claim. 1 saal ke andar jao.'),
  t('If the decision is in your favour, the company has 30 days to follow it.', 'निर्णय आपके पक्ष में हो, तो कंपनी को 30 दिन में पालन करना है।', 'फैसला आपके हक में आया, तो कंपनी को 30 दिन में मानना होगा।', 'Faisla aapke haq mein aaya, toh company ko 30 din mein maanna hoga.'),
];
export const complain: Visual = {
  alt: t('A person climbs 4 steps with a complaint letter.', 'एक व्यक्ति शिकायत पत्र लेकर 4 सीढ़ियाँ चढ़ता है।', 'एक बंदा शिकायत की चिट्ठी लेकर 4 सीढ़ी चढ़ता है।', 'Ek banda shikayat ki chitthi lekar 4 seedhi chadhta hai.'),
  state: { s: 0 },
  controls: [{ kind: 'slider', key: 's', label: t('Step', 'चरण', 'स्टेप', 'Step'), min: 0, max: 3, step: 1, show: (v) => same(String(v + 1)) }],
  scene: wrap(`${[0, 1, 2, 3].map((i) => `<rect x="${60 + i * 104}" y="${224 - i * 28}" width="${430 - i * 104}" height="${30 + i * 28}" fill="${['#c9cdd8', C.sky, C.teal, C.leaf][i]}"/><text x="${86 + i * 104 + 56}" y="${246 - i * 28}" ${big(20)}>${i + 1}</text>`).join('')}<g data-p="me">${person(0, 0, { top: C.orange, long: true, s: 0.92 })}<rect x="16" y="-64" width="32" height="24" fill="#fff"/><path d="M16-64l16 13 16-13" fill="none"/></g>`),
  paint: (p, s) => move(p('me'), 96 + s.s! * 104, 224 - s.s! * 28),
  out: (s) => ({ bad: s.s === 1, say: CP[s.s!]! }),
  demo: [{ s: 0 }, { s: 1 }, { s: 2 }, { s: 3 }],
};

/* 14 Summary sheet and code */
const SHEET = [
  { t: t('Name and code', 'नाम और कोड', 'नाम और कोड', 'Naam aur code'), say: t('Every policy has its own code, called UIN. Two policies with nearly the same name have different codes.', 'हर पॉलिसी का अपना कोड होता है, UIN। लगभग समान नाम वाली दो पॉलिसियों के कोड अलग होते हैं।', 'हर पॉलिसी का अपना कोड होता है, UIN। मिलते-जुलते नाम वाली दो पॉलिसी के कोड अलग होते हैं।', 'Har policy ka apna code hota hai, UIN. Milte-julte naam wali do policy ke code alag hote hain.') },
  { t: t('What is covered', 'क्या शामिल है', 'क्या-क्या कवर है', 'Kya-kya cover hai'), say: t('A short list of what is paid, with the page or clause number.', 'क्या-क्या चुकाया जाता है, उसकी छोटी सूची, धारा क्रमांक के साथ।', 'किस-किस का पैसा मिलेगा, उसकी छोटी लिस्ट, पेज या क्लॉज़ नंबर के साथ।', 'Kis-kis ka paisa milega, uski chhoti list, page ya clause number ke saath.') },
  { t: t('Limits', 'सीमाएँ', 'लिमिट', 'Limit'), say: t('Room, small limits, deductible and co-pay. Read this part twice.', 'कमरा, भीतरी सीमाएँ, कटौती राशि और को-पे। यह भाग दो बार पढ़िए।', 'रूम, छोटी लिमिट, डिडक्टिबल और को-पे। ये हिस्सा दो बार पढ़ो।', 'Room, chhoti limit, deductible aur co-pay. Ye hissa do baar padho.') },
  { t: t('Waiting', 'प्रतीक्षा', 'वेटिंग', 'Waiting'), say: t('How long each illness has to wait.', 'हर बीमारी के लिए कितनी प्रतीक्षा है।', 'किस बीमारी की कितनी वेटिंग है।', 'Kis bimari ki kitni waiting hai.') },
  { t: t('Claim and complaint', 'दावा और शिकायत', 'क्लेम और शिकायत', 'Claim aur shikayat'), say: t('Phone numbers for a claim, and the address of the Ombudsman for your area.', 'दावे के फ़ोन नंबर, और आपके क्षेत्र के लोकपाल का पता।', 'क्लेम के फोन नंबर, और आपके इलाके के लोकपाल का पता।', 'Claim ke phone number, aur aapke ilaake ke Lokpal ka pata.') },
];
export const sheet: Visual = {
  alt: t('A one-look summary sheet with 5 parts. A yellow marker moves over the chosen part.', '5 भागों वाला सारांश पत्र। पीला मार्कर चुने हुए भाग पर जाता है।', '5 हिस्सों वाली समरी शीट। पीला मार्कर चुने हुए हिस्से पर जाता है।', '5 hisson wali summary sheet. Peela marker chune hue hisse par jaata hai.'),
  state: { i: 0 },
  controls: [{ kind: 'choice', key: 'i', label: t('Look at', 'देखिए', 'क्या देखें', 'Kya dekhein'), options: SHEET.map((x, v) => ({ v, t: x.t })) }],
  scene: wrap(`${person(74, 254, { top: C.leaf, s: 1.1 })}${paper(168, 16, 300, 238)}<g data-p="hi"><rect x="176" y="24" width="284" height="42" rx="4" fill="${C.sun}" stroke="none"/></g>${SHEET.map((x, i) => `<circle cx="198" cy="${45 + i * 45}" r="13" fill="${C.blue}"/><text x="198" y="${51 + i * 45}" ${big(16)} style="fill:#fff">${i + 1}</text>${label(222, 52 + i * 45, x.t, big(19).replace('middle', 'start'))}`).join('')}`),
  paint: (p, s) => move(p('hi'), 0, s.i! * 45),
  out: (s) => ({ say: SHEET[s.i!]!.say }),
  demo: SHEET.map((_, i) => ({ i })),
};

/* 15 Tax */
export const tax: Visual = {
  alt: t('Two jars: one for your family, one for your parents. Each has a line where the tax help stops.', 'दो मर्तबान: एक आपके परिवार का, एक माता-पिता का। हर एक पर कर छूट की सीमा रेखा है।', 'दो जार: एक आपकी फैमिली का, एक मम्मी-पापा का। दोनों पर एक लाइन है, जहाँ टैक्स की छूट रुक जाती है।', 'Do jar: ek aapki family ka, ek mummy-papa ka. Dono par ek line hai, jahan tax ki chhoot ruk jaati hai.'),
  state: { a: 20000, b: 40000, s: 1 },
  controls: [
    { kind: 'slider', key: 'a', label: t('Premium for you, spouse, children', 'आपका, जीवनसाथी और बच्चों का प्रीमियम', 'आपका, पति/पत्नी और बच्चों का प्रीमियम', 'Aapka, pati/patni aur bachchon ka premium'), min: 0, max: 60000, step: 5000, show: (v) => same(rs(v)) },
    { kind: 'slider', key: 'b', label: t('Premium for parents', 'माता-पिता का प्रीमियम', 'मम्मी-पापा का प्रीमियम', 'Mummy-papa ka premium'), min: 0, max: 60000, step: 5000, show: (v) => same(rs(v)) },
    { kind: 'choice', key: 's', label: t('Parents\' age', 'माता-पिता की आयु', 'मम्मी-पापा की उम्र', 'Mummy-papa ki umar'), options: [{ v: 0, t: t('Below 60', '60 से कम', '60 से कम', '60 se kam') }, { v: 1, t: t('60 or more', '60 या अधिक', '60 या ज़्यादा', '60 ya zyada') }] },
  ],
  scene: wrap([0, 1].map((i) => { const x = 110 + i * 190; return `<rect x="${x}" y="52" width="110" height="170" rx="12" fill="#fff"/><clipPath id="tx${i}"><rect x="${x + 1}" y="53" width="108" height="168" rx="11"/></clipPath><g clip-path="url(#tx${i})"><g data-p="o${i}"><rect x="${x}" y="52" width="110" height="180" fill="${C.red}"/></g><g data-p="f${i}"><rect x="${x}" y="52" width="110" height="180" fill="${C.leaf}"/></g></g><rect x="${x}" y="52" width="110" height="170" rx="12" fill="none"/><g data-p="l${i}"><path d="M${x - 14} 52h138" stroke-width="5" stroke-dasharray="9 6"/><text x="${x + 55}" y="42" ${big(17)} style="paint-order:stroke;stroke:#fff;stroke-width:5px" data-p="t${i}"></text></g>`; }).join('') + label(165, 246, t('You', 'आप', 'आप', 'Aap'), big(19)) + label(355, 246, t('Parents', 'माता-पिता', 'मम्मी-पापा', 'Mummy-papa'), big(19)) + person(50, 254, { top: C.blue }) + person(464, 254, { top: C.orange, long: true, hair: '#8b8b96' })),
  paint: (p, s) => { const m = tax126(s.a!, s.b!, false, !!s.s); const y = (v: number) => 170 - (v / 70000) * 170; [[s.a!, m.own, 25000], [s.b!, m.parents, m.parentCap]].forEach(([v, f, c], i) => { move(p('o' + i), 0, y(v!)); move(p('f' + i), 0, y(f!)); move(p('l' + i), 0, y(c!)); text(p('t' + i), rs(c!)); }); },
  out: (s) => { const m = tax126(s.a!, s.b!, false, !!s.s); const over = s.a! + s.b! > m.total; return { bad: over, big: t(`${rs(m.total)} off your income before tax`, `कर से पहले आय में ${rs(m.total)} की कमी`, `टैक्स लगने से पहले इनकम में ${rs(m.total)} कम`, `Tax lagne se pehle income mein ${rs(m.total)} kam`), say: over
    ? t('The part above the line is still your premium, but it gives no tax help.', 'रेखा के ऊपर का भाग भी आपका प्रीमियम है, पर उस पर कर छूट नहीं मिलती।', 'लाइन के ऊपर वाला हिस्सा भी आपने भरा है, पर उस पर टैक्स की छूट नहीं।', 'Line ke upar wala hissa bhi aapne bhara hai, par us par tax ki chhoot nahi.')
    : t('All of the premium is under the line. This works only if you file tax in the old system.', 'पूरा प्रीमियम रेखा के नीचे है। यह केवल पुरानी कर व्यवस्था में मिलता है।', 'पूरा प्रीमियम लाइन के नीचे है। ये सिर्फ पुराने टैक्स सिस्टम में मिलता है।', 'Poora premium line ke neeche hai. Ye sirf purane tax system mein milta hai.') }; },
  demo: [{ a: 20000, b: 20000, s: 0 }, { a: 20000, b: 40000, s: 0 }, { a: 20000, b: 40000, s: 1 }],
};

export const EXPERT = { claimRate, moneyRate, tpa, fiveYear, loading, underwrite, fixedBill, fairPrice, needed, newTreat, twoPol, changePlan, complain, sheet, tax };
