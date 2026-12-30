import { giveBack, grow, payState, PRICE, RECORD, recordShare, restartCost, splitCover, taxSaved } from '../lib/life';
import { rs } from '../lib/engine';
import { cases, t } from './choose';
import { bag, fade, home, kid, maa, papa, paper, umbrella } from './life';
import { bar, big, boxes, fill, lift, num } from './life2';
import { C, label, move, person, same, show, text, words, wrap, type Visual } from './kit';

/* Pictures for the expert level of term life insurance. */
const CR = 10000000, LAKH = 100000;
const lender = (x: number, y = 252) => person(x, y, { top: '#8a8fa3', low: '#1e1a33' });

/** 1. The box with the names of wife and children */
const wife: Visual = {
  alt: t('A bag of money in a box with the names of wife and children. The lender cannot reach it.', 'पत्नी और बच्चों के नाम की पेटी में पैसों की थैली। ऋणदाता उस तक नहीं पहुँचता।', 'पत्नी और बच्चों के नाम की पेटी में पैसों की थैली। लोन वाला उस तक नहीं पहुँचता।', 'Patni aur bachchon ke naam ki peti mein paison ki thaili. Loan wala us tak nahi pahunchta.'),
  state: { m: 1, l: 30 * LAKH },
  controls: [
    { kind: 'choice', key: 'm', label: t('Policy under the MWP Act?', 'पॉलिसी MWP अधिनियम के अंतर्गत?', 'पॉलिसी MWP एक्ट वाली है?', 'Policy MWP Act wali hai?'), options: [{ v: 0, t: t('No', 'नहीं', 'नहीं', 'Nahi') }, { v: 1, t: t('Yes', 'हाँ', 'हाँ', 'Haan') }] },
    { kind: 'slider', key: 'l', label: t('Business loan', 'व्यापारिक ऋण', 'बिज़नेस लोन', 'Business loan'), min: 0, max: 60 * LAKH, step: 10 * LAKH, show: (v) => same(rs(v)) },
  ],
  scene: wrap(`${maa(54, 252)}${kid(106)}${bag(226, 210, 'bg', 1.25)}<g data-p="box"><rect x="150" y="98" width="152" height="124" rx="8" fill="${C.sky}" fill-opacity=".35" stroke-width="5"/><rect x="194" y="82" width="64" height="30" rx="6" fill="${C.leaf}"/><path d="M212 97l10 9 18-18" fill="none" stroke="#fff" stroke-width="6"/></g><g data-p="cut">${bag(376, 210, 'cb', 0.75)}</g><g data-p="man">${lender(454)}</g>${num(226, 60, 'a')}<g data-p="ct">${num(376, 130, 'b')}</g>`),
  paint: (p, s) => { const cut = s.m ? 0 : s.l!; show(p('box'), !!s.m); show(p('cut'), cut > 0); show(p('ct'), cut > 0); fade(p('man'), s.l! > 0); text(p('a'), rs(CR - cut)); text(p('b'), rs(cut)); },
  out: (s) => (s.m
    ? { big: same(rs(CR)), say: t('The whole cover is for wife and children. It is not part of what Papa left behind.', 'पूरी राशि पत्नी और बच्चों की है। यह पापा की छोड़ी संपत्ति का भाग नहीं है।', 'पूरा कवर पत्नी और बच्चों का है। ये पापा की छोड़ी हुई जायदाद में नहीं गिना जाता।', 'Poora cover patni aur bachchon ka hai. Ye Papa ki chhodi hui jaaydaad mein nahi gina jaata.') }
    : s.l ? { bad: true, big: same(rs(CR - s.l!)), say: t(`Danger: the lender may ask a court for ${rs(s.l!)} from this money. It can also take years.`, `जोखिम: ऋणदाता इस पैसे में से ${rs(s.l!)} के लिए न्यायालय जा सकता है। इसमें वर्ष भी लग सकते हैं।`, `खतरा: लोन वाला इस पैसे में से ${rs(s.l!)} के लिए कोर्ट जा सकता है। इसमें कई साल भी लग सकते हैं।`, `Khatra: loan wala is paise mein se ${rs(s.l!)} ke liye court ja sakta hai. Isme kai saal bhi lag sakte hain.`) }
      : { big: same(rs(CR)), say: t('No loans, so nobody else asks for the money. The nominee is enough here in most families.', 'ऋण नहीं, इसलिए और कोई पैसा नहीं माँगता। अधिकांश परिवारों में यहाँ नॉमिनी पर्याप्त है।', 'लोन नहीं, तो और कोई पैसा नहीं माँगता। ज़्यादातर घरों में यहाँ नॉमिनी काफी है।', 'Loan nahi, toh aur koi paisa nahi maangta. Zyadatar gharon mein yahan nominee kaafi hai.') }),
  demo: [{ m: 0, l: 0 }, { m: 0, l: 30 * LAKH }, { m: 1, l: 30 * LAKH }],
};

/** 2. Who holds the paper */
const bank = `<path d="M196 118l66-46 66 46z" fill="${C.sun}"/><rect x="200" y="118" width="124" height="13" fill="#fff"/><path d="M216 131v66M247 131v66M278 131v66M308 131v66" stroke-width="13" stroke="${C.sky}"/><rect x="194" y="197" width="136" height="14" fill="#fff"/>`;
const assign = cases(
  t('Choose where the policy is and see if the family is safe.', 'चुनिए पॉलिसी कहाँ है और देखिए परिवार सुरक्षित है या नहीं।', 'चुनो पॉलिसी कहाँ है, और देखो घरवाले सेफ हैं या नहीं।', 'Chuno policy kahan hai, aur dekho gharwale safe hain ya nahi.'),
  t('Is the family safe?', 'क्या परिवार सुरक्षित है?', 'घरवाले सेफ हैं?', 'Gharwale safe hain?'),
  [
    { t: t('Loan running, policy with the bank for the open loan only', 'ऋण चालू, पॉलिसी केवल शेष ऋण के लिए बैंक के नाम', 'लोन चालू, पॉलिसी सिर्फ़ बाकी लोन के लिए बैंक के नाम', 'Loan chaalu, policy sirf baaki loan ke liye bank ke naam'), ok: true, icon: bank, say: t('Yes. The bank gets what is open, the family gets the rest.', 'हाँ। बैंक को शेष ऋण, परिवार को बाकी राशि।', 'हाँ। बैंक को बाकी लोन, घरवालों को बचा हुआ पैसा।', 'Haan. Bank ko baaki loan, gharwalon ko bacha hua paisa.') },
    { t: t('Loan paid, nobody asked for the policy', 'ऋण चुका, पॉलिसी किसी ने वापस नहीं माँगी', 'लोन चुक गया, पॉलिसी किसी ने वापस नहीं माँगी', 'Loan chuk gaya, policy kisi ne wapas nahi maangi'), ok: false, icon: `${bank}<path d="M206 84l112 112" stroke="${C.red}" stroke-width="9"/>`, say: t('Trouble. On paper the right still sits with the bank. The family has to run for letters.', 'समस्या। काग़ज़ पर अधिकार अब भी बैंक के पास है। परिवार को पत्रों के लिए भागना पड़ता है।', 'दिक्कत। पेपर पर हक अब भी बैंक के पास है। घरवालों को चिट्ठी के लिए भागना पड़ता है।', 'Dikkat. Paper par haq ab bhi bank ke paas hai. Gharwalon ko chitthi ke liye bhaagna padta hai.') },
    { t: t('Loan paid, policy back in your name', 'ऋण चुका, पॉलिसी फिर आपके नाम', 'लोन चुक गया, पॉलिसी वापस आपके नाम', 'Loan chuk gaya, policy wapas aapke naam'), ok: true, icon: `${home(262, 212, 1.35)}`, say: t('Yes. Now check that your nominee is written in it.', 'हाँ। अब जाँचिए कि उसमें नॉमिनी लिखा है।', 'हाँ। अब देख लो कि उसमें नॉमिनी लिखा है।', 'Haan. Ab dekh lo ki usme nominee likha hai.') },
    { t: t('Given away for good (absolute)', 'सदा के लिए दे दी (पूर्ण)', 'हमेशा के लिए दे दी (एब्सोल्यूट)', 'Hamesha ke liye de di (absolute)'), ok: false, icon: paper(204, 62, 116, 148, `<path d="M20 40h70M20 62h76M20 84h60" stroke-width="5"/><path d="M22 118q20-24 32 0t36-4" fill="none" stroke="${C.red}" stroke-width="5"/>`), say: t('No. The new owner receives everything, not your family.', 'नहीं। सब कुछ नए स्वामी को मिलता है, परिवार को नहीं।', 'नहीं। सब कुछ नए मालिक को मिलता है, घरवालों को नहीं।', 'Nahi. Sab kuch naye maalik ko milta hai, gharwalon ko nahi.') },
  ], `${maa(70, 252)}${kid(124)}`);

/** 3. 100 boxes: by number and by money */
const record: Visual = {
  alt: t('100 squares. Red ones were not paid. By money there are more red ones than by number.', '100 खाने। लाल का भुगतान नहीं हुआ। पैसे से देखें तो लाल अधिक हैं।', '100 डिब्बे। लाल वालों को पैसा नहीं मिला। पैसे के हिसाब से लाल ज़्यादा हैं।', '100 dibbe. Laal walon ko paisa nahi mila. Paise ke hisaab se laal zyada hain.'),
  state: { k: 0 },
  controls: [{ kind: 'choice', key: 'k', label: t('Count what?', 'क्या गिनें?', 'क्या गिनें?', 'Kya ginein?'), options: [{ v: 0, t: t('Claims', 'दावे', 'क्लेम', 'Claim') }, { v: 1, t: t('Money', 'पैसा', 'पैसा', 'Paisa') }, { v: 2, t: t('Average claim', 'औसत दावा', 'औसत क्लेम', 'Average claim') }] }],
  scene: wrap(`<g data-p="grid">${Array.from({ length: 100 }, (_, i) => `<rect data-p="q${i}" x="${40 + (i % 20) * 22.4}" y="${40 + Math.floor(i / 20) * 34}" width="17" height="27" rx="3" fill="${C.blue}" stroke-width="1.6"/>`).join('')}</g><g data-p="avg">${bag(170, 214, 'x1', 1.0)}${bag(350, 214, 'x2', 1.5)}${num(170, 118, 'a')}${num(350, 78, 'b')}${label(170, 246, t('paid', 'भुगतान हुआ', 'पैसा मिला', 'paisa mila'), big)}${label(350, 246, t('refused', 'अस्वीकृत', 'मना हुआ', 'mana hua'), big)}</g>`),
  paint: (p, s) => { const r = recordShare(), red = Math.round(100 - (s.k ? r.byAmount : r.byNumber)); show(p('grid'), s.k! < 2); show(p('avg'), s.k === 2); for (let i = 0; i < 100; i++) fill(p('q' + i), i >= 100 - red ? C.red : C.blue); text(p('a'), rs(r.paidEach)); text(p('b'), rs(r.refusedEach)); },
  out: (s) => { const r = recordShare(), n = RECORD.refused.toLocaleString('en-IN'); return s.k === 0
    ? { big: same(`${r.byNumber}%`), say: t(`Of all death claims in 2024-25, this many were paid. ${n} were refused.`, `2024-25 के सभी मृत्यु दावों में से इतने का भुगतान हुआ। ${n} अस्वीकृत हुए।`, `2024-25 के सारे डेथ क्लेम में से इतनों को पैसा मिला। ${n} मना हुए।`, `2024-25 ke saare death claim mein se itnon ko paisa mila. ${n} mana hue.`) }
    : s.k === 1 ? { big: same(`${r.byAmount}%`), say: t('Of all the money asked for, this much was paid. It is less, because the refused claims were bigger.', 'माँगे गए कुल पैसे में से इतना मिला। यह कम है, क्योंकि अस्वीकृत दावे बड़े थे।', 'जितना पैसा माँगा गया, उसमें से इतना मिला। ये कम है, क्योंकि मना हुए क्लेम बड़े थे।', 'Jitna paisa maanga gaya, usme se itna mila. Ye kam hai, kyunki mana hue claim bade the.') }
      : { say: t('The refused claims were bigger on average. So a big cover needs an extra honest form.', 'अस्वीकृत दावे औसतन बड़े थे। इसलिए बड़ी राशि में फ़ॉर्म और भी सच्चा होना चाहिए।', 'मना हुए क्लेम औसतन बड़े थे। तो बड़े कवर में फॉर्म और भी सच्चा होना चाहिए।', 'Mana hue claim average mein bade the. Toh bade cover mein form aur bhi sachcha hona chahiye.') }; },
  demo: [{ k: 0 }, { k: 1 }, { k: 2 }],
};

/** 4. 30 days to give it back */
const ret: Visual = {
  alt: t('A calendar with 30 days. A policy that goes back inside them brings most of the money back.', '30 दिनों का कैलेंडर। भीतर लौटाई पॉलिसी पर अधिकांश पैसा वापस मिलता है।', '30 दिन का कैलेंडर। इसके अंदर पॉलिसी वापस की, तो ज़्यादातर पैसा वापस।', '30 din ka calendar. Iske andar policy wapas ki, toh zyadatar paisa wapas.'),
  state: { d: 10 },
  controls: [{ kind: 'slider', key: 'd', label: t('Days since you received the policy', 'पॉलिसी मिलने के बाद के दिन', 'पॉलिसी मिले कितने दिन हुए', 'Policy mile kitne din hue'), min: 1, max: 40, step: 1, show: (v) => same(String(v)) }],
  scene: wrap(`${boxes(40, 10, 24, 30, 26, 34, 15)}<g data-p="pp">${paper(364, 40, 66, 84, `<path d="M12 30h36M12 46h42M12 62h30" stroke-width="4"/>`)}</g><g data-p="arr"><path d="M440 84h24q10 0 10 10v28M460 110l14 14 14-14" fill="none" stroke-width="6"/></g>${bag(464, 220, 'bg', 0.8)}<g data-p="no"><path d="M434 150l60 60M494 150l-60 60" stroke="${C.red}" stroke-width="9"/></g>`),
  paint: (p, s) => { const ok = s.d! <= 30; for (let i = 0; i < 40; i++) fill(p('y' + i), i + 1 === s.d ? (ok ? C.leaf : C.red) : i < 30 ? C.sun : '#e9e4d6'); show(p('bg'), ok); show(p('no'), !ok); },
  out: (s) => { const m = giveBack(PRICE[30].yearly, s.d!), a = rs(PRICE[30].yearly); return s.d! <= 30
    ? { big: same(rs(m)), say: t(`Comes back from ${a}. Minus the days used, an example of ₹2,000 stamp duty and ₹1,500 for the test.`, `${a} में से वापस। उपयोग किए दिन, उदाहरण के ₹2,000 स्टांप शुल्क और ₹1,500 जाँच के घटाकर।`, `${a} में से इतना वापस। इस्तेमाल हुए दिन, उदाहरण के ₹2,000 स्टांप ड्यूटी और ₹1,500 टेस्ट के काटकर।`, `${a} mein se itna wapas. Istemaal hue din, example ke ₹2,000 stamp duty aur ₹1,500 test ke kaatkar.`) }
    : { bad: true, big: same(rs(0)), say: t('The 30 days are over. Now you can only stop paying, and a yearly term plan returns nothing.', '30 दिन बीत गए। अब केवल भुगतान बंद कर सकते हैं, और वार्षिक टर्म प्लान कुछ नहीं लौटाता।', '30 दिन निकल गए। अब बस पैसे भरना बंद कर सकते हो, और साल-साल वाला टर्म प्लान कुछ वापस नहीं देता।', '30 din nikal gaye. Ab bas paise bharna band kar sakte ho, aur saal saal wala term plan kuch wapas nahi deta.') }; },
  demo: [{ d: 1 }, { d: 10 }, { d: 30 }, { d: 31 }],
};

/** 5. The small sweet and the big umbrella */
const tax: Visual = {
  alt: t('A big bag for the family without tax, and a small coin of tax saved each year.', 'परिवार की बड़ी करमुक्त थैली, और हर वर्ष बचे कर का छोटा सिक्का।', 'घरवालों की बड़ी टैक्स-फ्री थैली, और हर साल बचे टैक्स का छोटा सिक्का।', 'Gharwalon ki badi tax-free thaili, aur har saal bache tax ka chhota sikka.'),
  state: { r: 1, k: 30 },
  controls: [
    { kind: 'choice', key: 'r', label: t('Your tax system', 'आपकी कर व्यवस्था', 'आपका टैक्स सिस्टम', 'Aapka tax system'), options: [{ v: 0, t: t('New', 'नई', 'नया', 'Naya') }, { v: 1, t: t('Old', 'पुरानी', 'पुराना', 'Purana') }] },
    { kind: 'choice', key: 'k', label: t('Your tax rate', 'आपकी कर दर', 'आपका टैक्स रेट', 'Aapka tax rate'), options: [{ v: 5, t: same('5%') }, { v: 20, t: same('20%') }, { v: 30, t: same('30%') }] },
  ],
  scene: wrap(`${umbrella(98, 100, 'um', 0.72)}${maa(78, 252)}${kid(130)}${bag(270, 214, 'bg', 1.4)}${num(270, 84, 'a')}<g data-p="coin"><circle cx="428" cy="180" r="34" fill="${C.sun}"/><path d="M416 166h24M416 175h24M416 166c22 0 22 18 0 18l18 14" fill="none" stroke-width="4"/></g>${num(428, 132, 'b')}${label(270, 246, t('tax-free', 'करमुक्त', 'टैक्स-फ्री', 'tax-free'), big)}${label(428, 246, t('tax saved a year', 'वार्षिक कर बचत', 'साल का टैक्स बचा', 'saal ka tax bacha'), big)}`),
  paint: (p, s) => { const m = s.r ? taxSaved(PRICE[30].yearly, s.k!) : 0; text(p('a'), rs(CR)); text(p('b'), rs(m)); fade(p('coin'), m > 0); },
  out: (s) => { const a = rs(PRICE[30].yearly), m = rs(s.r ? taxSaved(PRICE[30].yearly, s.k!) : 0); return { big: same(m), say: s.r
    ? t(`Saved each year on a premium of ${a}, if your limit of ₹1,50,000 is not full yet.`, `${a} के प्रीमियम पर हर वर्ष की बचत, यदि आपकी ₹1,50,000 की सीमा अभी पूरी न हो।`, `${a} के प्रीमियम पर हर साल की बचत, अगर आपकी ₹1,50,000 की लिमिट अभी भरी न हो।`, `${a} ke premium par har saal ki bachat, agar aapki ₹1,50,000 ki limit abhi bhari na ho.`)
    : t('No tax help on the premium in the new system. The money for the family stays tax-free.', 'नई व्यवस्था में प्रीमियम पर कर लाभ नहीं। परिवार का पैसा करमुक्त रहता है।', 'नए सिस्टम में प्रीमियम पर टैक्स की छूट नहीं। घरवालों का पैसा टैक्स-फ्री ही रहता है।', 'Naye system mein premium par tax ki chhoot nahi. Gharwalon ka paisa tax-free hi rehta hai.') }; },
  demo: [{ r: 1, k: 30 }, { r: 1, k: 5 }, { r: 0, k: 30 }],
};

/** 6. The switch that goes back on, with conditions */
const revive: Visual = {
  alt: t('A road of 6 years after a missed premium. First 30 days of grace, then 5 years to restart, then nothing.', 'छूटे प्रीमियम के बाद 6 वर्ष की राह। पहले 30 दिन की छूट, फिर 5 वर्ष पुनर्जीवन, फिर कुछ नहीं।', 'छूटे प्रीमियम के बाद 6 साल का रास्ता। पहले 30 दिन की छूट, फिर 5 साल रिवाइवल, फिर कुछ नहीं।', 'Chhoote premium ke baad 6 saal ka raasta. Pehle 30 din ki chhoot, phir 5 saal revival, phir kuch nahi.'),
  state: { m: 18 },
  controls: [{ kind: 'slider', key: 'm', label: t('Months since the missed premium', 'छूटे प्रीमियम के बाद के महीने', 'प्रीमियम छूटे कितने महीने हुए', 'Premium chhoote kitne mahine hue'), min: 0, max: 72, step: 6, show: (v) => same(String(v)) }],
  scene: wrap(`<g data-p="lamp"><path d="M96 62a40 40 0 0 1 26 70v18H70v-18a40 40 0 0 1 26-70z" data-p="glow" fill="${C.sun}"/><path d="M74 158h44M80 168h32" stroke-width="6"/></g>${papa(196, 210, 0.9)}<rect x="40" y="216" width="440" height="26" rx="6" fill="#d5d3cc"/><rect x="40" y="216" width="367" height="26" rx="6" fill="${C.sun}"/><rect x="40" y="216" width="8" height="26" fill="${C.leaf}"/>${[0, 1, 2, 3, 4, 5, 6].map((y) => `<text x="${40 + y * 73.3}" y="264" ${big}>${y}</text>`).join('')}<g data-p="pin"><path d="M40 214l-11-20h22z" fill="${C.red}"/></g><g transform="translate(262 40)"><rect width="230" height="124" rx="10" fill="#fff"/><path d="M20 40h22M20 90h22" stroke-width="22" stroke="${C.teal}"/><text x="136" y="48" ${big} data-p="c1" style="font-size:24px"></text><g data-p="c2">${label(136, 96, t('new health proof', 'नया स्वास्थ्य प्रमाण', 'सेहत का नया सबूत', 'sehat ka naya saboot'), big)}</g></g>`),
  paint: (p, s) => { const st = payState(Math.round(s.m! * 30.4)); fade(p('c2'), st === 'revive'); fill(p('glow'), st === 'grace' ? C.sun : '#d5d3cc'); move(p('pin'), (s.m! / 72) * 440); text(p('c1'), st === 'gone' ? '✕' : rs(restartCost(PRICE[30].yearly, s.m!))); },
  out: (s) => { const st = payState(Math.round(s.m! * 30.4)), c = rs(restartCost(PRICE[30].yearly, s.m!)), n = Math.floor(s.m! / 12) + 1; return st === 'grace'
    ? { big: same(rs(PRICE[30].yearly)), say: t('Still in the 30 days. Pay and nothing has changed.', 'अभी 30 दिनों के भीतर हैं। भुगतान कीजिए, कुछ नहीं बदला।', 'अभी 30 दिन के अंदर हो। भर दो, कुछ नहीं बदला।', 'Abhi 30 din ke andar ho. Bhar do, kuch nahi badla.') }
    : st === 'revive' ? { bad: true, big: same(c), say: t(`Missed premiums: ${n}. With 9.5% interest you pay this, and the company looks at your health again. Until then: no cover.`, `छूटे प्रीमियम: ${n}। 9.5% ब्याज सहित इतना देना है, और कंपनी स्वास्थ्य फिर देखती है। तब तक बीमा नहीं।`, `छूटे प्रीमियम: ${n}। 9.5% ब्याज के साथ इतना भरना है, और कंपनी सेहत फिर से देखती है। तब तक कोई कवर नहीं।`, `Chhoote premium: ${n}. 9.5% byaaj ke saath itna bharna hai, aur company sehat phir se dekhti hai. Tab tak koi cover nahi.`) }
      : { bad: true, say: t('More than 5 years: this policy is gone. Only a new one is possible, at today’s age.', '5 वर्ष से अधिक: यह पॉलिसी समाप्त। अब केवल नई संभव है, आज की आयु पर।', '5 साल से ज़्यादा: ये पॉलिसी गई। अब सिर्फ़ नई मिल सकती है, आज की उम्र पर।', '5 saal se zyada: ye policy gayi. Ab sirf nayi mil sakti hai, aaj ki umar par.') }; },
  demo: [{ m: 0 }, { m: 6 }, { m: 18 }, { m: 48 }, { m: 72 }],
};

/** 7. One pot or two */
const split: Visual = {
  alt: t('One umbrella until 60, or two that close at 50 and 60.', '60 तक एक छाता, या दो जो 50 और 60 पर बंद होते हैं।', '60 तक एक छाता, या दो जो 50 और 60 पर बंद होते हैं।', '60 tak ek chhaata, ya do jo 50 aur 60 par band hote hain.'),
  state: { s: 1, a: 45 },
  controls: [
    { kind: 'choice', key: 's', label: t('How many policies?', 'कितनी पॉलिसियाँ?', 'कितनी पॉलिसी?', 'Kitni policy?'), options: [{ v: 0, t: t('One, until 60', 'एक, 60 तक', 'एक, 60 तक', 'Ek, 60 tak') }, { v: 1, t: t('Two, until 50 and 60', 'दो, 50 और 60 तक', 'दो, 50 और 60 तक', 'Do, 50 aur 60 tak') }] },
    { kind: 'slider', key: 'a', label: t('Your age', 'आपकी आयु', 'आपकी उम्र', 'Aapki umar'), min: 35, max: 65, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`<g data-p="one">${umbrella(190, 100, 'u0', 1.15)}</g><g data-p="u5">${umbrella(118, 100, 'u1', 0.72)}</g><g data-p="u6">${umbrella(276, 100, 'u2', 0.72)}</g>${papa(150, 252)}${maa(226, 252)}<g data-p="k">${kid(296)}</g><g data-p="loan">${home(424, 222, 1.1)}<rect x="388" y="82" width="72" height="30" rx="6" fill="${C.red}"/><path d="M412 97h24" stroke="#fff" stroke-width="5"/></g>`),
  paint: (p, s) => { show(p('one'), !s.s && s.a! <= 60); show(p('u5'), !!s.s && s.a! <= 50); show(p('u6'), !!s.s && s.a! <= 60); show(p('loan'), s.a! <= 50); show(p('k'), s.a! <= 55); },
  out: (s) => { const c = splitCover(s.a!, !!s.s), h = rs(CR / 2); return { big: same(rs(c)), say: s.a! > 60
    ? t('All policies have ended. By now savings should carry the family.', 'सभी पॉलिसियाँ समाप्त। अब बचत से परिवार चलना चाहिए।', 'सारी पॉलिसी खत्म। अब तक सेविंग से घर चलना चाहिए।', 'Saari policy khatam. Ab tak saving se ghar chalna chahiye.')
    : s.a! <= 50 ? t('Loan and children: the need is high. The cover is the same in both ways.', 'ऋण और बच्चे: आवश्यकता अधिक है। दोनों तरीक़ों में राशि समान है।', 'लोन और बच्चे: ज़रूरत ज़्यादा है। दोनों तरीकों में कवर बराबर है।', 'Loan aur bachche: zaroorat zyada hai. Dono tareekon mein cover barabar hai.')
      : s.s ? t(`The loan is gone, and so is one policy. You pay only for ${h} now.`, `ऋण गया और एक पॉलिसी भी। अब केवल ${h} का भुगतान करते हैं।`, `लोन गया और एक पॉलिसी भी। अब सिर्फ़ ${h} का प्रीमियम भरते हो।`, `Loan gaya aur ek policy bhi. Ab sirf ${h} ka premium bharte ho.`)
        : t('The loan is gone, but you still pay for the full cover.', 'ऋण गया, पर आप अब भी पूरी राशि का भुगतान करते हैं।', 'लोन गया, पर आप अब भी पूरे कवर का प्रीमियम भरते हो।', 'Loan gaya, par aap ab bhi poore cover ka premium bharte ho.') }; },
  demo: [{ s: 1, a: 40 }, { s: 1, a: 52 }, { s: 0, a: 52 }, { s: 1, a: 62 }],
};

/** 8. Stop, or make it smaller */
const stop: Visual = {
  alt: t('20 years as boxes. After stopping, the boxes and the umbrella are empty.', '20 वर्षों के खाने। बंद करने पर खाने और छाता ख़ाली।', '20 सालों के डिब्बे। बंद किया, तो डिब्बे और छाता ख़ाली।', '20 saalon ke dibbe. Band kiya, toh dibbe aur chhaata khaali.'),
  state: { y: 8, w: 0 },
  controls: [
    { kind: 'choice', key: 'w', label: t('Money is short. What now?', 'पैसे कम हैं। अब क्या?', 'पैसे कम हैं। अब क्या?', 'Paise kam hain. Ab kya?'), options: [{ v: 0, t: t('Stop the policy', 'पॉलिसी बंद', 'पॉलिसी बंद', 'Policy band') }, { v: 1, t: t('Half premium, if allowed', 'आधा प्रीमियम, यदि अनुमति हो', 'आधा प्रीमियम, अगर ऑप्शन हो', 'Aadha premium, agar option ho') }] },
    { kind: 'slider', key: 'y', label: t('After how many years?', 'कितने वर्ष बाद?', 'कितने साल बाद?', 'Kitne saal baad?'), min: 1, max: 19, step: 1, show: (v) => same(String(v)) },
  ],
  scene: wrap(`${umbrella(84, 96, 'um', 0.62)}${maa(66, 252)}${kid(118)}${boxes(20, 5, 176, 28, 58, 40, 21)}`),
  paint: (p, s) => { const half = s.w && s.y! >= 3; show(p('um'), !!half); for (let i = 0; i < 20; i++) fill(p('y' + i), i < s.y! ? C.sun : half ? C.sky : '#e9e4d6'); },
  out: (s) => { const a = PRICE[30].yearly, paid = rs(a * s.y!); return !s.w
    ? { bad: true, big: same(rs(0)), say: t(`Comes back from ${paid} paid. The cover ends too.`, `दिए गए ${paid} में से इतना वापस। बीमा भी समाप्त।`, `भरे हुए ${paid} में से इतना वापस। कवर भी खत्म।`, `Bhare hue ${paid} mein se itna wapas. Cover bhi khatam.`) }
    : s.y! < 3 ? { bad: true, say: t('Not yet. The rule allows it only after 3 full years.', 'अभी नहीं। नियम 3 पूरे वर्षों के बाद ही अनुमति देता है।', 'अभी नहीं। नियम 3 पूरे साल के बाद ही करने देता है।', 'Abhi nahi. Niyam 3 poore saal ke baad hi karne deta hai.') }
      : { big: same(rs(Math.round(a / 2))), say: t('A year instead of the full premium. The cover gets smaller, but the family is not left without it. You cannot raise it again later.', 'पूरे प्रीमियम के बदले प्रति वर्ष इतना। राशि घटती है, पर परिवार बिना बीमा नहीं रहता। बाद में फिर बढ़ा नहीं सकते।', 'पूरे प्रीमियम की जगह साल का इतना। कवर छोटा होता है, पर घरवाले बिना कवर के नहीं रहते। बाद में फिर बढ़ा नहीं सकते।', 'Poore premium ki jagah saal ka itna. Cover chhota hota hai, par gharwale bina cover ke nahi rehte. Baad mein phir badha nahi sakte.') }; },
  demo: [{ w: 0, y: 8 }, { w: 1, y: 2 }, { w: 1, y: 8 }],
};

/** 9. Income sets the top */
const limit: Visual = {
  alt: t('A ladder. The income decides how high the cover may go.', 'एक सीढ़ी। आय तय करती है कि राशि कितनी ऊँची जा सकती है।', 'एक सीढ़ी। कमाई तय करती है कि कवर कितना ऊपर जा सकता है।', 'Ek seedhi. Kamaai tay karti hai ki cover kitna upar ja sakta hai.'),
  state: { i: 6 * LAKH, x: 20 },
  controls: [
    { kind: 'slider', key: 'i', label: t('Yearly income', 'वार्षिक आय', 'साल की कमाई', 'Saal ki kamaai'), min: 2 * LAKH, max: 12 * LAKH, step: LAKH, show: (v) => same(rs(v)) },
    { kind: 'slider', key: 'x', label: t('The company allows (times income)', 'कंपनी की अनुमति (आय का गुना)', 'कंपनी कितने गुना देती है', 'Company kitne guna deti hai'), min: 5, max: 25, step: 5, show: (v) => same(`${v}×`) },
  ],
  scene: wrap(`${papa(66, 252, 1.05)}<g transform="translate(120 172)"><rect width="84" height="50" rx="6" fill="${C.leaf}"/><circle cx="42" cy="25" r="15" fill="#fff"/></g>${num(162, 160, 'a')}${bar(296, 120, 'b', C.blue, 188)}<path d="M282 222V34M430 222V34M282 60h148M282 98h148M282 136h148M282 174h148" stroke-width="3" opacity=".35"/><g data-p="lb"><rect x="286" y="189" width="140" height="30" rx="7" fill="#fff" stroke="none"/>${num(356, 212, 'c')}</g>`),
  paint: (p, s) => { const c = s.i! * s.x!, top = 32 * CR / 10 * 1.1; lift(p('b'), c / top, 188); move(p('lb'), 0, (-188 * c) / top); text(p('a'), rs(s.i!)); text(p('c'), rs(c)); },
  out: (s) => { const c = rs(s.i! * s.x!); return { big: same(c), say: t('The most you can have in all policies together with this company’s rule. Each company has its own number. Ask for it.', 'इस कंपनी के नियम से सभी पॉलिसियाँ मिलाकर अधिकतम राशि। हर कंपनी की अपनी संख्या है। पूछिए।', 'इस कंपनी के हिसाब से सारी पॉलिसी मिलाकर ज़्यादा से ज़्यादा इतना। हर कंपनी का अपना नंबर है। पूछ लो।', 'Is company ke hisaab se saari policy milakar zyada se zyada itna. Har company ka apna number hai. Poochh lo.') }; },
  demo: [{ i: 3 * LAKH, x: 20 }, { i: 6 * LAKH, x: 20 }, { i: 6 * LAKH, x: 10 }, { i: 12 * LAKH, x: 25 }],
};

/** 10. Mixed or separate */
const YEARLY = 50000, SAVE = YEARLY - PRICE[30].yearly;
const mix: Visual = {
  alt: t('The same yearly money: a mixed policy with a small cover, or a term plan with a big cover and savings beside it.', 'समान वार्षिक पैसा: छोटी राशि वाली मिली-जुली पॉलिसी, या बड़ी राशि का टर्म प्लान और साथ में बचत।', 'साल का उतना ही पैसा: छोटे कवर वाली मिक्स पॉलिसी, या बड़े कवर का टर्म प्लान और साथ में सेविंग।', 'Saal ka utna hi paisa: chhote cover wali mix policy, ya bade cover ka term plan aur saath mein saving.'),
  state: { k: 1, r: 6 },
  controls: [
    { kind: 'choice', key: 'k', label: t(`What do you do with ${rs(YEARLY)} a year?`, `प्रति वर्ष ${rs(YEARLY)} का क्या करते हैं?`, `साल के ${rs(YEARLY)} का क्या करते हो?`, `Saal ke ${rs(YEARLY)} ka kya karte ho?`), options: [{ v: 0, t: t('Mixed policy', 'मिली-जुली पॉलिसी', 'मिक्स पॉलिसी', 'Mix policy') }, { v: 1, t: t('Term plan + own saving', 'टर्म प्लान + अपनी बचत', 'टर्म प्लान + अपनी सेविंग', 'Term plan + apni saving') }] },
    { kind: 'slider', key: 'r', label: t('Your saving grows each year by', 'आपकी बचत प्रति वर्ष बढ़ती है', 'आपकी सेविंग साल में बढ़ती है', 'Aapki saving saal mein badhti hai'), min: 0, max: 10, step: 1, show: (v) => same(`${v}%`) },
  ],
  scene: wrap(`${papa(56, 252)}${umbrella(196, 100, 'u1', 1.0)}<g data-p="us">${umbrella(196, 128, 'u2', 0.36)}</g>${maa(170, 252)}${kid(224)}${bar(338, 124, 'b', C.leaf, 160)}<g data-p="lb">${num(400, 212, 'c')}</g>${label(400, 246, t('saved after 20 years', '20 वर्ष बाद बचत', '20 साल बाद सेविंग', '20 saal baad saving'), big)}<g data-p="q"><text x="400" y="166" ${words} style="font-size:80px">?</text></g>`),
  paint: (p, s) => { const m = grow(SAVE, 20, s.r!), top = grow(SAVE, 20, 10) * 1.15; show(p('u1'), !!s.k); show(p('us'), !s.k); lift(p('b'), s.k ? m / top : 0, 160); show(p('lb'), !!s.k); move(p('lb'), 0, (-160 * m) / top); text(p('c'), rs(m)); show(p('q'), !s.k); },
  out: (s) => { const p = rs(PRICE[30].yearly), v = rs(SAVE), m = rs(grow(SAVE, 20, s.r!)); return s.k
    ? { big: same(m), say: t(`Term plan ${p} for a cover of ${rs(CR)}, and ${v} saved a year. At ${s.r}% this is there after 20 years. Not guaranteed.`, `${rs(CR)} की राशि का टर्म प्लान ${p}, और ${v} प्रति वर्ष बचत। ${s.r}% पर 20 वर्ष बाद इतना। निश्चित नहीं।`, `${rs(CR)} के कवर का टर्म प्लान ${p}, और साल की ${v} सेविंग। ${s.r}% पर 20 साल बाद इतना। पक्का नहीं है।`, `${rs(CR)} ke cover ka term plan ${p}, aur saal ki ${v} saving. ${s.r}% par 20 saal baad itna. Pakka nahi hai.`) }
    : { bad: true, big: same(rs(YEARLY * 10)), say: t('Cover for the family with a common 10-times policy. For the saving part, ask for the yearly return in percent, in writing.', 'आम 10 गुना पॉलिसी में परिवार की राशि। बचत वाले भाग के लिए वार्षिक लाभ प्रतिशत में, लिखित पूछिए।', 'आम 10 गुना वाली पॉलिसी में घरवालों का कवर। सेविंग वाले हिस्से का सालाना फायदा परसेंट में, लिखकर पूछो।', 'Aam 10 guna wali policy mein gharwalon ka cover. Saving wale hisse ka saalana fayda percent mein, likhkar poochho.') }; },
  demo: [{ k: 0, r: 6 }, { k: 1, r: 4 }, { k: 1, r: 6 }, { k: 1, r: 8 }],
};

export const LIFE3_VISUALS: Record<string, Visual> = { lWife: wife, lAssign: assign, lRecord: record, lReturn: ret, lTax: tax, lRevive: revive, lSplit: split, lStop: stop, lLimit: limit, lMix: mix };
