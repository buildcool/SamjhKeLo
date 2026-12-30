import { EXPERT } from './expert';
import { LIFE_VISUALS } from './life';
import { LIFE2_VISUALS } from './life2';
import { LIFE3_VISUALS } from './life3';
import type { T4 } from '../data/schema';
import { beforeAfter, coPay, familyCover, isOpen, isPreExisting, renewal, roomRent, rs, yearlyCover } from '../lib/engine';
import { ayush, freeLookV, graceV, checkupV, maternityV, officeOwn, portV, riders, zone } from './change';
import { bonusV, dayCare, homeCare, opd, refillV, smallLimit } from './choose';
import { ROOM_SCENE } from './room-scene';
import { deductible, supertopup, topup } from './start-line';
import { C, hospital, label, move, office, person, same, show, text, words, wrap, type Visual } from './kit';

const t = (...x: [string, string, string, string]): T4 => x;

/* 1. Water tank */
const BILLS = [80000, 250000, 300000];
const tank: Visual = {
  alt: t('A water tank on a roof. The water goes down with every hospital bill.', 'छत पर पानी की टंकी। हर अस्पताल बिल के साथ पानी घटता है।', 'छत पर पानी की टंकी। हर बिल के साथ पानी कम होता है।', 'Chhat par paani ki tanki. Har bill ke saath paani kam hota hai.'),
  state: { n: 1 },
  controls: [{ kind: 'slider', key: 'n', label: t('Hospital bills this year', 'इस वर्ष के अस्पताल बिल', 'इस साल के हॉस्पिटल बिल', 'Is saal ke hospital bill'), min: 0, max: 3, step: 1, show: (v) => same(String(v)) }],
  scene: wrap(`<circle cx="462" cy="44" r="20" fill="${C.sun}"/><rect x="60" y="150" width="270" height="74" fill="${C.orange}"/><path d="M44 150h302" stroke-width="9"/><rect x="172" y="176" width="40" height="48" fill="#8a4fc0"/><rect x="88" y="172" width="44" height="32" fill="${C.sky}"/><rect x="254" y="172" width="44" height="32" fill="${C.sky}"/>
<clipPath id="tankc"><path d="M112 44h166v98H112z"/></clipPath><path d="M112 44h166v98H112z" fill="#fff"/><g clip-path="url(#tankc)"><g data-p="water"><path d="M100 48q24-9 48 0t48 0 48 0 48 0v110H100z" fill="${C.sky}"/></g></g><path d="M112 44h166v98H112zM128 44c0-24 134-24 134 0z" fill="none"/>
<text data-p="left" x="195" y="102" ${words} style="font-size:21px">₹5,00,000</text>
<path d="M278 130h74v72" fill="none" stroke="#4b5570" stroke-width="7"/><path d="M340 200h24" stroke-width="7"/><path class="drip" data-p="drop" d="M352 210c-6 9 6 9 0 0z" fill="${C.sky}"/>
<g data-p="b1"><path d="M392 88h36v50l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="#fff"/><path d="M399 99h22M399 109h16" stroke="${C.red}"/></g><g data-p="b2"><path d="M434 88h36v78l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="#fff"/><path d="M441 99h22M441 109h16M441 119h22M441 129h14" stroke="${C.red}"/></g><g data-p="b3"><path d="M476 88h36v92l-6-4-6 4-6-4-6 4-6-4-6 4z" fill="#fff"/><path d="M483 99h22M483 109h16M483 119h22M483 129h14M483 139h22" stroke="${C.red}"/></g>
${person(392, 262, { top: '#ff7a1a', long: true, s: 0.72 })}`),
  paint: (p, s) => { const y = yearlyCover(500000, BILLS.slice(0, s.n)); move(p('water'), 0, 100 * (1 - y.left / 500000)); text(p('left'), rs(y.left)); show(p('drop'), y.left > 0); [1, 2, 3].forEach((i) => show(p('b' + i), i <= s.n!)); },
  out: (s) => {
    const n = s.n!; const y = yearlyCover(500000, BILLS.slice(0, n)); const last = n ? rs(BILLS[n - 1]!) : '';
    return { money: y, bad: y.you > 0, say: n === 0 ? t('The tank is full. You have ₹5,00,000 for this year.', 'टंकी भरी है। इस वर्ष के लिए ₹5,00,000 उपलब्ध हैं।', 'टंकी फुल है। इस साल के लिए ₹5,00,000 हैं।', 'Tanki full hai. Is saal ke liye ₹5,00,000 hain.')
      : y.you ? t(`A bill of ${last} came, but the tank did not have enough. ${rs(y.you)} comes from your pocket.`, `${last} का बिल आया, पर टंकी में उतना नहीं था। ${rs(y.you)} आपकी जेब से जाएँगे।`, `${last} का बिल आया, पर टंकी में इतना था ही नहीं। ${rs(y.you)} आपकी जेब से गए।`, `${last} ka bill aaya, par tanki mein itna tha hi nahi. ${rs(y.you)} aapki jeb se gaye.`)
      : t(`A bill of ${last} came and was paid. ${rs(y.left)} is left for the rest of the year.`, `${last} का बिल आया और भुगतान हो गया। शेष वर्ष के लिए ${rs(y.left)} बचे हैं।`, `${last} का बिल आया और भर दिया गया। बाकी साल के लिए ${rs(y.left)} बचे हैं।`, `${last} ka bill aaya aur bhar diya gaya. Baaki saal ke liye ${rs(y.left)} bache hain.`) };
  },
  demo: [{ n: 0 }, { n: 1 }, { n: 2 }, { n: 3 }],
};

/* 2. Premium by age: one real price list, tax not included */
const AGES = [{ a: '18-35', p: 12814 }, { a: '36-40', p: 16002 }, { a: '46-50', p: 25473 }, { a: '61-65', p: 46987 }];
const premium: Visual = {
  alt: t('A person gets older while the stack of coins for the premium grows. The umbrella stays the same size.', 'आयु बढ़ने पर प्रीमियम के सिक्कों का ढेर बढ़ता है। छाता उतना ही रहता है।', 'उम्र बढ़ती है तो सिक्कों का ढेर बढ़ता है। छाता उतना ही रहता है।', 'Umar badhti hai toh sikkon ka dher badhta hai. Chhaata utna hi rehta hai.'),
  state: { i: 0 },
  controls: [{ kind: 'choice', key: 'i', label: t('Age when buying', 'ख़रीदते समय आयु', 'लेते टाइम उम्र', 'Lete time umar'), options: AGES.map((x, v) => ({ v, t: same(x.a) })) }],
  scene: wrap(`<path d="M92 104c8-88 176-88 184 0-18-14-30-14-46 0-16-14-30-14-46 0-16-14-30-14-46 0-16-14-28-14-46 0z" fill="${C.blue}"/><path d="M184 38v148" fill="none" stroke-width="4"/>${label(184, 26, t('Cover ₹5,00,000', 'बीमा राशि ₹5,00,000', 'कवर ₹5,00,000', 'Cover ₹5,00,000'), words)}
${person(152, 254, { top: C.leaf, s: 1 })}<path data-p="grey" d="M133 150c-4-30 42-30 38 0-8-13-29-13-38 0z" fill="#d8d6de"/>
${Array.from({ length: 10 }, (_, i) => `<g data-p="c${i}"><ellipse cx="380" cy="${244 - i * 19}" rx="44" ry="13" fill="${C.sun}"/><path d="M336 ${244 - i * 19}v7c0 17 88 17 88 0v-7" fill="${C.sun}"/><path d="M372 ${240 - i * 19}h16M372 ${244 - i * 19}h16" stroke-width="2"/></g>`).join('')}`),
  paint: (p, s) => { const n = Math.round(AGES[s.i!]!.p / 4800); for (let i = 0; i < 10; i++) { show(p('c' + i), i < n); move(p('c' + i), 0, i < n ? 0 : -30); } show(p('grey'), s.i! >= 2); },
  out: (s) => { const x = AGES[s.i!]!; return { big: t(`${rs(x.p)} a year`, `${rs(x.p)} प्रति वर्ष`, `${rs(x.p)} साल का`, `${rs(x.p)} saal ka`), say: s.i === 0 ? t('One real price list, before tax. The cover is ₹5 lakh for one person.', 'एक वास्तविक मूल्य सूची, कर से पहले। एक व्यक्ति के लिए ₹5 लाख की बीमा राशि।', 'एक असली प्राइस लिस्ट, टैक्स से पहले। एक बंदे के लिए ₹5 लाख का कवर।', 'Ek asli price list, tax se pehle. Ek bande ke liye ₹5 lakh ka cover.')
    : t(`The same ₹5 lakh cover now costs ${Number((x.p / AGES[0]!.p).toFixed(1))} times the price at age 18-35.`, `वही ₹5 लाख की सुरक्षा अब 18-35 आयु के मूल्य की ${Number((x.p / AGES[0]!.p).toFixed(1))} गुना है।`, `वही ₹5 लाख का कवर अब 18-35 वाले दाम का ${Number((x.p / AGES[0]!.p).toFixed(1))} गुना है।`, `Wahi ₹5 lakh ka cover ab 18-35 wale daam ka ${Number((x.p / AGES[0]!.p).toFixed(1))} guna hai.`) }; },
  demo: [{ i: 0 }, { i: 1 }, { i: 2 }, { i: 3 }],
};

/* 3. Renewal */
const jar = (x: number, p: string, name: T4) => `<g><rect x="${x - 32}" y="150" width="64" height="66" rx="8" fill="#fff"/><g data-p="${p}"><path d="M${x - 29} 172h58v36q0 5-5 5h-48q-5 0-5-5z" fill="${C.sun}"/></g><path d="M${x - 24} 150h48" stroke-width="8"/>${label(x, 240, name, words)}</g>`;
const renewalV: Visual = {
  alt: t('A calendar, an umbrella and two jars with your waiting credit and bonus.', 'एक कैलेंडर, एक छाता और दो मर्तबान जिनमें प्रतीक्षा का लाभ और बोनस है।', 'कैलेंडर, छाता और दो जार, एक में काटी हुई वेटिंग और एक में बोनस।', 'Calendar, chhaata aur do jaar, ek mein kaati hui waiting aur ek mein bonus.'),
  state: { d: 0 },
  controls: [{ kind: 'slider', key: 'd', label: t('Days late (yearly payment)', 'कितने दिन देर (वार्षिक भुगतान)', 'कितने दिन लेट (साल वाला पेमेंट)', 'Kitne din late (saal wala payment)'), min: 0, max: 45, step: 1, show: (v) => same(String(v)) }],
  scene: wrap(`<g><rect x="24" y="52" width="104" height="100" rx="8" fill="#fff"/><path d="M24 82V60q0-8 8-8h88q8 0 8 8v22z" fill="${C.red}"/><path d="M50 42v20M102 42v20" stroke-width="5"/><text data-p="day" x="76" y="134" ${words} style="font-size:42px">0</text></g>
<g data-p="rain" stroke="#2a8fd0" stroke-width="3">${[170, 196, 222, 248, 274, 300].map((x, i) => `<path class="fall" d="M${x} ${22 + (i % 3) * 14}l-5 15"/>`).join('')}</g>
<g data-p="open"><path d="M160 116c8-82 144-82 152 0-15-12-25-12-38 0-13-12-25-12-38 0-13-12-25-12-38 0-13-12-23-12-38 0z" fill="${C.blue}"/><path d="M236 54v110" stroke-width="4" fill="none"/></g><g data-p="shut"><path d="M268 130l10 82 10-82c-4-8-16-8-20 0z" fill="#8d8a99"/><path d="M278 116v14M278 212v14" stroke-width="4"/></g>
${person(212, 254, { top: '#ff7a1a', long: true, s: 0.95 })}${jar(372, 'j1', t('Waiting done', 'पूरी प्रतीक्षा', 'काटी हुई वेटिंग', 'Kaati hui waiting'))}${jar(462, 'j2', t('Bonus', 'बोनस', 'बोनस', 'Bonus'))}`),
  paint: (p, s) => { const r = renewal(s.d!); text(p('day'), String(s.d)); p('open').style.opacity = r === 'on-time' ? '1' : r === 'grace' ? '.3' : '0'; show(p('shut'), r === 'broken'); show(p('rain'), r !== 'on-time'); for (const j of ['j1', 'j2']) { p(j).style.transformOrigin = '0 213px'; p(j).style.transform = `scaleY(${r === 'broken' ? 0 : 1})`; } },
  out: (s) => { const r = renewal(s.d!); return { bad: r !== 'on-time', say: r === 'on-time' ? t('Paid on time. The cover runs, and your waiting credit and bonus are safe.', 'समय पर भुगतान। सुरक्षा चालू है, प्रतीक्षा का लाभ और बोनस सुरक्षित हैं।', 'टाइम पर पैसे भर दिए। कवर चालू है, वेटिंग और बोनस दोनों सेफ हैं।', 'Time par paise bhar diye. Cover chaalu hai, waiting aur bonus dono safe hain.')
    : r === 'grace' ? t(`${s.d} days late. You are inside the 30 extra days. Renew now and nothing is lost, but a hospital bill in these days may not be paid.`, `${s.d} दिन देर। आप 30 अतिरिक्त दिनों के भीतर हैं। अभी नवीनीकरण करें तो कुछ नहीं खोएगा, पर इन दिनों का अस्पताल बिल शायद न मिले।`, `${s.d} दिन लेट। अभी 30 एक्स्ट्रा दिनों के अंदर हैं। अभी रिन्यू कर लो तो कुछ नहीं जाएगा, पर इन दिनों का हॉस्पिटल बिल शायद न मिले।`, `${s.d} din late. Abhi 30 extra dino ke andar hain. Abhi renew kar lo toh kuch nahi jayega, par in dino ka hospital bill shayad na mile.`)
    : t(`${s.d} days late. The 30 days are over. The policy has ended, and you may have to start the waiting again from zero.`, `${s.d} दिन देर। 30 दिन समाप्त। पॉलिसी बंद हो गई और प्रतीक्षा फिर शून्य से शुरू करनी पड़ सकती है।`, `${s.d} दिन लेट। 30 दिन निकल गए। पॉलिसी बंद, और वेटिंग फिर से ज़ीरो से शुरू हो सकती है।`, `${s.d} din late. 30 din nikal gaye. Policy band, aur waiting phir se zero se shuru ho sakti hai.`) }; },
  demo: [{ d: 0 }, { d: 20 }, { d: 31 }],
};

/* 4. Family */
const FAM = [70, 190, 320, 440];
const family: Visual = {
  alt: t('A family of four with one big pot of food, or four small lunch boxes.', 'चार लोगों का परिवार, एक बड़े पतीले या चार छोटे डिब्बों के साथ।', 'चार लोगों की फैमिली, एक बड़ा पतीला या चार छोटे टिफिन।', 'Chaar logon ki family, ek bada pateela ya chaar chhote tiffin.'),
  state: { k: 0, n: 1 },
  controls: [{ kind: 'choice', key: 'k', label: t('Type of cover', 'सुरक्षा का प्रकार', 'कवर कौन सा', 'Cover kaunsa'), options: [{ v: 0, t: t('One shared ₹10 lakh', 'एक साझा ₹10 लाख', 'सबका एक ₹10 लाख', 'Sabka ek ₹10 lakh') }, { v: 1, t: t('₹3 lakh each', 'हर एक ₹3 लाख', 'सबका अपना ₹3 लाख', 'Sabka apna ₹3 lakh') }] },
    { kind: 'slider', key: 'n', label: t('People in hospital this year, ₹4 lakh each', 'इस वर्ष कितने लोग भर्ती, हर एक ₹4 लाख', 'इस साल कितने लोग एडमिट, हर एक ₹4 लाख', 'Is saal kitne log admit, har ek ₹4 lakh'), min: 1, max: 4, step: 1, show: (v) => same(String(v)) }],
  scene: wrap(`${person(70, 214, { top: C.leaf, hair: '#9a96a6', s: 1.05 })}${person(190, 214, { top: '#8a4fc0', long: true, s: 1 })}${person(320, 214, { top: C.orange, s: 0.95 })}${person(440, 214, { top: C.red, long: true, s: 0.8 })}
${FAM.map((x, i) => `<g data-p="ill${i}"><rect x="${x - 15}" y="${[74, 80, 88, 104][i]}" width="30" height="9" fill="#fff"/><path d="M${x} ${[56, 62, 69, 87][i]}v-22M${x - 9} ${[45, 51, 58, 76][i]}h18" stroke="${C.red}" stroke-width="6"/></g>`).join('')}
<rect x="0" y="204" width="520" height="66" fill="#b8763d"/><path d="M0 204h520"/>
<g data-p="pot"><path d="M176 172h168l-14 78H190z" fill="#aeb4c4"/><clipPath id="potc"><path d="M184 180h152l-12 66H196z"/></clipPath><g clip-path="url(#potc)"><rect data-p="dal" x="180" y="180" width="160" height="70" fill="${C.sun}" stroke="none"/></g><path d="M168 172h184" stroke-width="8"/></g>
<g data-p="boxes">${FAM.map((x, i) => `<g><rect x="${x - 27}" y="204" width="54" height="46" rx="6" fill="#aeb4c4"/><clipPath id="box${i}"><rect x="${x - 22}" y="210" width="44" height="35"/></clipPath><g clip-path="url(#box${i})"><rect data-p="f${i}" x="${x - 22}" y="210" width="44" height="35" fill="${C.sun}" stroke="none"/></g><path d="M${x - 12} 204c0-12 24-12 24 0" fill="none"/></g>`).join('')}</g>`),
  paint: (p, s) => { show(p('pot'), !s.k); show(p('boxes'), !!s.k); move(p('dal'), 0, 66 * Math.min(1, (s.n! * 4) / 10)); FAM.forEach((_, i) => { show(p('ill' + i), i < s.n!); move(p('f' + i), 0, i < s.n! ? 36 : 0); }); },
  out: (s) => { const m = familyCover(s.k ? 'individual' : 'floater', s.k ? 300000 : 1000000, Array(s.n).fill(400000)); return { money: m, bad: m.you > 0, say: s.k ? t(`Each sick person can use only their own ₹3 lakh. The boxes of the healthy ones cannot help.`, `हर बीमार व्यक्ति केवल अपने ₹3 लाख उपयोग कर सकता है। स्वस्थ लोगों के डिब्बे काम नहीं आते।`, `जो बीमार है वो बस अपने ₹3 लाख यूज़ कर सकता है। बाकी लोगों के टिफिन काम नहीं आते।`, `Jo bimar hai woh bas apne ₹3 lakh use kar sakta hai. Baaki logon ke tiffin kaam nahi aate.`)
    : m.you ? t('Too many people fell ill in one year. The shared pot is empty.', 'एक ही वर्ष में बहुत लोग बीमार हुए। साझा पतीला ख़ाली हो गया।', 'एक ही साल में बहुत लोग बीमार पड़े। सबका पतीला ख़ाली हो गया।', 'Ek hi saal mein bahut log bimar pade. Sabka pateela khaali ho gaya.')
    : t('The shared pot is big enough. Each sick person took what they needed.', 'साझा पतीला पर्याप्त है। हर बीमार व्यक्ति को जितना चाहिए था, मिल गया।', 'सबका पतीला काफी है। जो बीमार पड़ा, उसे जितना चाहिए था मिल गया।', 'Sabka pateela kaafi hai. Jo bimar pada, use jitna chahiye tha mil gaya.') }; },
  demo: [{ k: 0, n: 1 }, { k: 1, n: 1 }, { k: 0, n: 3 }, { k: 1, n: 3 }],
};

/* 5. Cashless */
const cashless: Visual = {
  alt: t('A message travels between the hospital desk and the insurance company.', 'अस्पताल और बीमा कंपनी के बीच संदेश जाता है।', 'हॉस्पिटल की डेस्क और कंपनी के बीच मैसेज जाता है।', 'Hospital ki desk aur company ke beech message jaata hai.'),
  state: { s: 1 },
  controls: [{ kind: 'slider', key: 's', label: t('Step', 'चरण', 'स्टेप', 'Step'), min: 1, max: 5, step: 1, show: (v) => t(`${v} of 5`, `5 में से ${v}`, `5 में से ${v}`, `5 mein se ${v}`) }],
  scene: wrap(`${hospital(110, 224, 1.45)}${office(430, 224, 1.25)}<path d="M190 100c60-50 130-50 186 0" fill="none" stroke-dasharray="3 9"/>
${person(232, 262, { top: '#ff7a1a', long: true, s: 0.85 })}<g data-p="card"><rect x="252" y="186" width="46" height="30" rx="4" fill="${C.blue}"/><path d="M258 196h20M258 204h30" stroke="#fff"/></g>
<g data-p="msg"><rect x="-22" y="-15" width="44" height="30" rx="3" fill="#fff"/><path d="M-22-15L0 4l22-19" fill="none"/></g>
<g data-p="clock"><circle cx="283" cy="122" r="32" fill="#fff"/><path d="M283 122v-20M283 122l13 8" stroke-width="4"/><text data-p="hrs" x="283" y="176" ${words} style="font-size:19px">1h</text></g>
<g data-p="yes"><circle cx="340" cy="206" r="24" fill="${C.leaf}"/><path d="M329 206l8 9 15-18" stroke="#fff" stroke-width="6" fill="none"/></g>`),
  paint: (p, s) => { const n = s.s!; show(p('card'), n === 1); show(p('msg'), n > 1 && n !== 4); move(p('msg'), n === 2 ? 366 : 200, 92); show(p('clock'), n === 3 || n === 5); text(p('hrs'), n === 5 ? '3h' : '1h'); show(p('yes'), n >= 3); },
  out: (s) => ({ say: [
    t('Show your policy card and photo ID at the insurance desk of a listed hospital.', 'सूचीबद्ध अस्पताल के बीमा काउंटर पर पॉलिसी कार्ड और फ़ोटो पहचान पत्र दिखाइए।', 'लिस्ट वाले हॉस्पिटल की इंश्योरेंस डेस्क पर पॉलिसी कार्ड और फोटो ID दिखाइए।', 'List wale hospital ki insurance desk par policy card aur photo ID dikhaiye.'),
    t('The hospital sends the expected cost to the company.', 'अस्पताल अनुमानित ख़र्च कंपनी को भेजता है।', 'हॉस्पिटल अंदाज़े का खर्चा कंपनी को भेजता है।', 'Hospital andaaze ka kharcha company ko bhejta hai.'),
    t('The company must answer within 1 hour. The first yes can be for a part of the amount.', 'कंपनी को 1 घंटे में उत्तर देना है। पहली स्वीकृति कुछ राशि के लिए हो सकती है।', 'कंपनी को 1 घंटे में जवाब देना है। पहली हाँ थोड़े अमाउंट की भी हो सकती है।', 'Company ko 1 ghante mein jawab dena hai. Pehli haan thode amount ki bhi ho sakti hai.'),
    t('Treatment goes on. Keep a photo of every paper.', 'इलाज चलता है। हर काग़ज़ की फ़ोटो रखिए।', 'इलाज चलता है। हर पेपर की फोटो रख लीजिए।', 'Ilaaj chalta hai. Har paper ki photo rakh lijiye.'),
    t('At discharge the final yes must come within 3 hours. You pay only what the policy does not cover.', 'छुट्टी पर अंतिम स्वीकृति 3 घंटे में आनी चाहिए। आप केवल वही देते हैं जो पॉलिसी में नहीं है।', 'छुट्टी के टाइम फाइनल हाँ 3 घंटे में आनी चाहिए। आप बस वही देते हैं जो पॉलिसी में नहीं है।', 'Chhutti ke time final haan 3 ghante mein aani chahiye. Aap bas wahi dete hain jo policy mein nahi hai.'),
  ][s.s! - 1]! }),
  demo: [1, 2, 3, 4, 5].map((s) => ({ s })),
};

/* 6. Papers for reimbursement */
const PAPERS: T4[] = [
  t('Discharge summary', 'डिस्चार्ज सारांश', 'डिस्चार्ज समरी', 'Discharge summary'), t('Final bill with details', 'विवरण सहित अंतिम बिल', 'डिटेल वाला फाइनल बिल', 'Detail wala final bill'),
  t('Payment receipts', 'भुगतान की रसीदें', 'पेमेंट की रसीदें', 'Payment ki raseedein'), t('Prescriptions and reports', 'पर्चे और रिपोर्ट', 'पर्चे और रिपोर्ट', 'Parche aur report'), t('ID and bank details', 'पहचान पत्र और बैंक विवरण', 'ID और बैंक डिटेल', 'ID aur bank detail')];
const papers: Visual = {
  alt: t('Five hospital papers slide into one file.', 'पाँच काग़ज़ एक फ़ाइल में जाते हैं।', 'पाँच पेपर एक फाइल में जाते हैं।', 'Paanch paper ek file mein jaate hain.'),
  state: { m: 3 },
  controls: [{ kind: 'many', key: 'm', label: t('Tap the papers you have', 'जो काग़ज़ आपके पास हैं उन्हें चुनिए', 'जो पेपर आपके पास हैं उन पर टैप कीजिए', 'Jo paper aapke paas hain un par tap kijiye'), options: PAPERS }],
  scene: wrap(`${person(70, 254, { top: C.leaf, s: 1.05 })}<path d="M170 92h70l14 18h146v128H170z" fill="#c98a2b"/>
${PAPERS.map((_, i) => `<g data-p="p${i}"><rect x="${186 + i * 38}" y="58" width="48" height="112" fill="#fff"/><path d="M${194 + i * 38} 74h32M${194 + i * 38} 86h22M${194 + i * 38} 98h32" stroke="${[C.blue, C.red, C.leaf, '#8a4fc0', C.orange][i]}" stroke-width="4"/></g>`).join('')}
<path d="M160 134h250l-10 104H170z" fill="#e8b04a"/><g data-p="done"><circle cx="450" cy="92" r="34" fill="${C.leaf}"/><path d="M434 92l11 13 22-26" stroke="#fff" stroke-width="8" fill="none"/></g><g data-p="miss"><circle cx="450" cy="92" r="34" fill="${C.red}"/><path d="M450 74v22M450 108v1" stroke="#fff" stroke-width="8"/></g>`),
  paint: (p, s) => { PAPERS.forEach((_, i) => { const on = !!(s.m! & (1 << i)); show(p('p' + i), on); move(p('p' + i), 0, on ? 0 : -56); }); show(p('done'), s.m === 31); show(p('miss'), s.m !== 31); },
  out: (s) => { const miss = PAPERS.filter((_, i) => !(s.m! & (1 << i))); const j = (k: number) => miss.map((x) => x[k]).join(', '); return { bad: miss.length > 0, say: miss.length ? t(`Still missing: ${j(0)}. Ask the hospital before you go home.`, `अभी नहीं है: ${j(1)}। घर जाने से पहले अस्पताल से माँगिए।`, `अभी बाकी है: ${j(2)}। घर जाने से पहले हॉस्पिटल से मांग लीजिए।`, `Abhi baaki hai: ${j(3)}. Ghar jaane se pehle hospital se maang lijiye.`)
    : t('The file is complete. Send it before the last date in your policy.', 'फ़ाइल पूरी है। पॉलिसी में दी गई अंतिम तिथि से पहले भेजिए।', 'फाइल पूरी है। पॉलिसी में लिखी लास्ट डेट से पहले भेज दीजिए।', 'File poori hai. Policy mein likhi last date se pehle bhej dijiye.') }; },
  demo: [1, 3, 7, 15, 31].map((m) => ({ m })),
};

/* 7. Network */
const network: Visual = {
  alt: t('Two hospitals: one on the company list and one outside it.', 'दो अस्पताल: एक कंपनी की सूची में, एक सूची से बाहर।', 'दो हॉस्पिटल: एक कंपनी की लिस्ट में, एक बाहर।', 'Do hospital: ek company ki list mein, ek bahar.'),
  state: { o: 0 },
  controls: [{ kind: 'choice', key: 'o', label: t('Where do you go? Bill ₹5,00,000', 'आप कहाँ जाते हैं? बिल ₹5,00,000', 'आप कहाँ जाते हैं? बिल ₹5,00,000', 'Aap kahan jaate hain? Bill ₹5,00,000'), options: [{ v: 0, t: t('On the list', 'सूची वाला', 'लिस्ट वाला', 'List wala') }, { v: 1, t: t('Outside the list', 'सूची से बाहर', 'लिस्ट से बाहर', 'List se bahar') }] }],
  scene: wrap(`<path d="M0 200h520" stroke="#6d6a7c" stroke-width="34"/><path d="M10 200h500" stroke="#fff" stroke-dasharray="18 16"/>${hospital(92, 180, 1.2)}${hospital(430, 180, 1.2)}
<g><circle cx="92" cy="40" r="19" fill="${C.leaf}"/><path d="M83 40l7 8 12-15" stroke="#fff" stroke-width="5" fill="none"/></g><g><circle cx="430" cy="40" r="19" fill="${C.red}"/><path d="M423 33l14 14M437 33l-14 14" stroke="#fff" stroke-width="5"/></g>
<g data-p="van"><path d="M224 176h62l18 18v20h-80z" fill="#fff"/><path d="M284 180l16 16h-16z" fill="${C.sky}"/><path d="M247 184v18M238 193h18" stroke="${C.red}" stroke-width="6"/><circle cx="242" cy="216" r="8" fill="${C.ink}"/><circle cx="286" cy="216" r="8" fill="${C.ink}"/></g>
${office(262, 132, 0.85)}<g data-p="pay"><path d="M222 82h-60m12-11l-13 11 13 11" fill="none" stroke="${C.blue}" stroke-width="7"/></g><g data-p="self">${person(350, 160, { top: '#ff7a1a', long: true, s: 0.72 })}<circle cx="374" cy="106" r="11" fill="${C.sun}"/></g>`),
  paint: (p, s) => { move(p('van'), s.o ? 122 : -128); show(p('pay'), !s.o); show(p('self'), !!s.o); },
  out: (s) => ({ money: coPay(500000, s.o ? 20 : 0), bad: !!s.o, say: s.o ? t('You pay the hospital first and claim later. In this real policy with a discount, 20% of the bill stays with you.', 'पहले आप भुगतान करते हैं, फिर दावा करते हैं। छूट वाली इस वास्तविक पॉलिसी में बिल का 20% आप पर रहता है।', 'पहले आप पैसे देते हैं, क्लेम बाद में। डिस्काउंट वाली इस असली पॉलिसी में बिल का 20% आप पर ही रहता है।', 'Pehle aap paise dete hain, claim baad mein. Discount wali is asli policy mein bill ka 20% aap par hi rehta hai.')
    : t('Cashless works. The company pays the covered bill to the hospital directly.', 'कैशलेस चलता है। कंपनी मान्य बिल सीधे अस्पताल को देती है।', 'कैशलेस चलेगा। कंपनी कवर वाला बिल सीधा हॉस्पिटल को देती है।', 'Cashless chalega. Company cover wala bill seedha hospital ko deti hai.') }),
  demo: [{ o: 0 }, { o: 1 }],
};

/* 8. Waiting period */
const W = { listed: 24, old: 36 };
const DOORS = [{ k: 'accident', n: t('Accident', 'दुर्घटना', 'एक्सीडेंट', 'Accident') }, { k: 'illness', n: t('New illness', 'नई बीमारी', 'नई बीमारी', 'Nayi bimari') }, { k: 'listed', n: t('Cataract, hernia', 'मोतियाबिंद, हर्निया', 'मोतियाबिंद, हर्निया', 'Motiyabind, hernia') }, { k: 'old', n: t('Old illness', 'पुरानी बीमारी', 'पुरानी बीमारी', 'Purani bimari') }] as const;
const waiting: Visual = {
  alt: t('Four doors in a hospital corridor. They open one by one as months pass.', 'अस्पताल के गलियारे में चार द्वार, जो महीनों के साथ एक-एक कर खुलते हैं।', 'हॉस्पिटल में चार दरवाज़े, जो महीने बीतने पर एक-एक करके खुलते हैं।', 'Hospital mein chaar darwaze, jo mahine beetne par ek ek karke khulte hain.'),
  state: { m: 0 },
  controls: [{ kind: 'slider', key: 'm', label: t('Months since you bought it', 'पॉलिसी लिए कितने महीने हुए', 'पॉलिसी लिए कितने महीने हुए', 'Policy liye kitne mahine hue'), min: 0, max: 36, step: 1, show: (v) => same(String(v)) }],
  scene: wrap(DOORS.map((d, i) => { const x = 14 + i * 126; return `<rect x="${x}" y="52" width="114" height="170" fill="#fff"/><path d="M${x + 57} 100v48M${x + 33} 124h48" stroke="${C.leaf}" stroke-width="13"/><g data-p="d${i}"><rect x="${x}" y="52" width="114" height="170" fill="${[C.leaf, C.orange, '#8a4fc0', C.red][i]}"/><rect x="${x + 16}" y="70" width="82" height="52" rx="4" fill="none"/><rect x="${x + 16}" y="138" width="82" height="66" rx="4" fill="none"/><circle cx="${x + 100}" cy="130" r="5" fill="${C.sun}"/></g>${label(x + 57, 38, d.n, words.replace('15', '13.5'))}`; }).join('') + `<path d="M0 222h520"/>`),
  paint: (p, s) => DOORS.forEach((d, i) => { const e = p('d' + i); e.style.transformOrigin = `${14 + i * 126}px 0`; e.style.transform = `scaleX(${isOpen(d.k, s.m!, W) ? 0.12 : 1})`; }),
  out: (s) => { const m = s.m!; const open = DOORS.filter((d) => isOpen(d.k, m, W)).length; return { bad: open < 4, say: [
    t('First 30 days: only accidents are covered.', 'पहले 30 दिन: केवल दुर्घटना शामिल है।', 'पहले 30 दिन: सिर्फ़ एक्सीडेंट कवर है।', 'Pehle 30 din: sirf accident cover hai.'),
    t(`Month ${m}: accidents and new illnesses are covered. Listed operations need ${24 - m} more months.`, `महीना ${m}: दुर्घटना और नई बीमारी शामिल। सूची वाले ऑपरेशन में अभी ${24 - m} महीने शेष।`, `महीना ${m}: एक्सीडेंट और नई बीमारी कवर। लिस्ट वाले ऑपरेशन में अभी ${24 - m} महीने बाकी।`, `Mahina ${m}: accident aur nayi bimari cover. List wale operation mein abhi ${24 - m} mahine baaki.`),
    t(`Month ${m}: listed operations are open too. Old illnesses need ${36 - m} more months.`, `महीना ${m}: सूची वाले ऑपरेशन भी शामिल। पुरानी बीमारी में अभी ${36 - m} महीने शेष।`, `महीना ${m}: लिस्ट वाले ऑपरेशन भी कवर। पुरानी बीमारी में अभी ${36 - m} महीने बाकी।`, `Mahina ${m}: list wale operation bhi cover. Purani bimari mein abhi ${36 - m} mahine baaki.`),
    t('Month 36: every door is open, also for old illnesses you told them about.', 'महीना 36: सभी द्वार खुले हैं, बताई गई पुरानी बीमारियों के लिए भी।', 'महीना 36: सारे दरवाज़े खुल गए, बताई हुई पुरानी बीमारी के भी।', 'Mahina 36: saare darwaze khul gaye, batayi hui purani bimari ke bhi.')][open - 1]! }; },
  demo: [{ m: 0 }, { m: 1 }, { m: 24 }, { m: 36 }],
};

/* 9. Looking back 36 months */
const lookback: Visual = {
  alt: t('A line of time before the policy. The last 36 months are marked.', 'पॉलिसी से पहले की समय रेखा। अंतिम 36 महीने अंकित हैं।', 'पॉलिसी से पहले की टाइम लाइन। आखिरी 36 महीने रंगे हुए हैं।', 'Policy se pehle ki time line. Aakhri 36 mahine range hue hain.'),
  state: { b: 20 },
  controls: [{ kind: 'slider', key: 'b', label: t('The doctor treated it how many months before the policy?', 'पॉलिसी से कितने महीने पहले इलाज हुआ?', 'पॉलिसी से कितने महीने पहले इलाज हुआ?', 'Policy se kitne mahine pehle ilaaj hua?'), min: 0, max: 60, step: 1, show: (v) => same(String(v)) }],
  scene: wrap(`<rect x="20" y="150" width="400" height="40" fill="#fff"/><rect x="180" y="150" width="240" height="40" fill="${C.orange}"/>${label(300, 176, t('36 months', '36 महीने', '36 महीने', '36 mahine'), words)}<path d="M420 130v78" stroke-width="5"/><path d="M420 130h70l-12 14 12 14h-70z" fill="${C.blue}"/>${label(462, 226, t('Policy starts', 'पॉलिसी शुरू', 'पॉलिसी शुरू', 'Policy shuru'), words)}
<g data-p="slip"><path d="M0 142l-10-14h20z" fill="${C.ink}"/><rect x="-34" y="40" width="68" height="88" rx="4" fill="#fff"/><path d="M0 52v18M-9 61h18" stroke="${C.red}" stroke-width="6"/><path d="M-22 84h44M-22 95h30M-22 106h44" stroke="${C.blue}"/></g>`),
  paint: (p, s) => move(p('slip'), 420 - (s.b! / 60) * 400 * 1),
  out: (s) => { const old = isPreExisting(s.b!); return { bad: old, say: old ? t(`${s.b} months before: this counts as an old illness. Write it in the form. A wait may apply.`, `${s.b} महीने पहले: यह पहले से मौजूद बीमारी है। फ़ॉर्म में लिखिए। प्रतीक्षा लागू हो सकती है।`, `${s.b} महीने पहले: ये पुरानी बीमारी मानी जाएगी। फॉर्म में लिखिए। वेटिंग लग सकती है।`, `${s.b} mahine pehle: ye purani bimari maani jayegi. Form mein likhiye. Waiting lag sakti hai.`)
    : t(`${s.b} months before: outside the 36 months, if there was no advice or medicine after that. If the form asks about it, still answer truthfully.`, `${s.b} महीने पहले: 36 महीनों से बाहर, यदि उसके बाद कोई सलाह या दवा नहीं ली। फ़ॉर्म में पूछा जाए तो भी सच बताइए।`, `${s.b} महीने पहले: 36 महीने से बाहर, अगर उसके बाद कोई सलाह या दवाई नहीं ली। फॉर्म में पूछें, तो भी सच बताइए।`, `${s.b} mahine pehle: 36 mahine se bahar, agar uske baad koi salah ya dawai nahi li. Form mein poochhein, toh bhi sach bataiye.`) }; },
  demo: [{ b: 6 }, { b: 36 }, { b: 50 }],
};

/* 10. Telling everything */
const disclosure: Visual = {
  alt: t('A health form, and the same family in hospital three years later.', 'एक स्वास्थ्य फ़ॉर्म, और तीन वर्ष बाद वही परिवार अस्पताल में।', 'एक हेल्थ फॉर्म, और तीन साल बाद वही फैमिली हॉस्पिटल में।', 'Ek health form, aur teen saal baad wahi family hospital mein.'),
  state: { h: 0, y: 0 },
  controls: [{ kind: 'choice', key: 'h', label: t('You have sugar. In the form you', 'आपको शुगर है। फ़ॉर्म में आप', 'आपको शुगर है। फॉर्म में आप', 'Aapko sugar hai. Form mein aap'), options: [{ v: 0, t: t('Tell the truth', 'सच बताते हैं', 'सच बताते हैं', 'Sach batate hain') }, { v: 1, t: t('Hide it', 'छिपाते हैं', 'छुपाते हैं', 'Chhupate hain') }] },
    { kind: 'choice', key: 'y', label: t('When', 'कब', 'कब', 'Kab'), options: [{ v: 0, t: t('Today', 'आज', 'आज', 'Aaj') }, { v: 1, t: t('3 years later, bill ₹4,00,000', '3 वर्ष बाद, बिल ₹4,00,000', '3 साल बाद, बिल ₹4,00,000', '3 saal baad, bill ₹4,00,000') }] }],
  scene: wrap(`${person(74, 254, { top: C.leaf, hair: '#9a96a6', s: 1.15 })}
<g data-p="form"><rect x="170" y="28" width="150" height="190" rx="4" fill="#fff"/>${label(245, 56, t('Sugar?', 'शुगर?', 'शुगर?', 'Sugar?'), words)}<path d="M188 74h22v22h-22zM188 114h22v22h-22zM188 154h22v22h-22z" fill="none"/><path d="M222 85h78M222 125h60M222 165h78" stroke="${C.blue}" stroke-width="4"/><path data-p="tick" d="M191 84l7 9 16-23" stroke="${C.leaf}" stroke-width="6" fill="none"/><path data-p="cross" d="M190 76l18 18M208 76l-18 18" stroke="${C.red}" stroke-width="6"/></g>
<g data-p="hosp">${hospital(250, 222, 1.6)}</g><g data-p="paid"><circle cx="420" cy="116" r="52" fill="${C.leaf}"/><path d="M396 116l17 20 32-40" stroke="#fff" stroke-width="12" fill="none"/></g><g data-p="no"><circle cx="420" cy="116" r="52" fill="${C.red}"/><path d="M399 95l42 42M441 95l-42 42" stroke="#fff" stroke-width="12"/></g><g data-p="coin"><circle cx="420" cy="116" r="34" fill="${C.sun}"/><text data-p="amt" x="420" y="180" ${words}>+₹3,000</text></g>`),
  paint: (p, s) => { show(p('form'), !s.y); show(p('hosp'), !!s.y); show(p('tick'), !s.h && !s.y); show(p('cross'), !!s.h && !s.y); show(p('paid'), !!s.y && !s.h); show(p('no'), !!s.y && !!s.h); show(p('coin'), !s.y); text(p('amt'), s.h ? '-₹3,000' : '+₹3,000'); },
  out: (s) => ({ bad: !!s.y && !!s.h, ...(s.y ? { money: { total: 400000, company: s.h ? 0 : 400000, you: s.h ? 400000 : 0 } } : {}), say: !s.y ? (s.h ? t('Example: you save ₹3,000 a year. It feels clever today.', 'उदाहरण: प्रति वर्ष ₹3,000 बचते हैं। आज यह समझदारी लगती है।', 'मान लो साल के ₹3,000 बच गए। आज तो ये समझदारी लगती है।', 'Maan lo saal ke ₹3,000 bach gaye. Aaj toh ye samajhdari lagti hai.')
    : t('Example: the price is ₹3,000 more, and sugar gets a wait. It is written in your policy.', 'उदाहरण: मूल्य ₹3,000 अधिक है और शुगर पर प्रतीक्षा है। यह पॉलिसी में लिखा है।', 'मान लो दाम ₹3,000 ज़्यादा है और शुगर पर वेटिंग लगी। ये पॉलिसी में लिखा हुआ है।', 'Maan lo daam ₹3,000 zyada hai aur sugar par waiting lagi. Ye policy mein likha hua hai.'))
    : s.h ? t('The old prescription is found in the file. The company can refuse the whole bill and cancel the policy.', 'फ़ाइल में पुराना पर्चा मिल गया। कंपनी पूरा बिल अस्वीकार और पॉलिसी रद्द कर सकती है।', 'फाइल में पुराना पर्चा मिल गया। कंपनी पूरा बिल रिजेक्ट और पॉलिसी कैंसल कर सकती है।', 'File mein purana parcha mil gaya. Company poora bill reject aur policy cancel kar sakti hai.')
    : t('The wait is over and the illness was declared. The covered bill is paid.', 'प्रतीक्षा पूरी हो गई और बीमारी बताई हुई थी। मान्य बिल का भुगतान होता है।', 'वेटिंग पूरी हो गई और बीमारी बताई हुई थी। कवर वाला बिल मिल जाता है।', 'Waiting poori ho gayi aur bimari batayi hui thi. Cover wala bill mil jaata hai.') }),
  demo: [{ h: 1, y: 0 }, { h: 1, y: 1 }, { h: 0, y: 0 }, { h: 0, y: 1 }],
};

/* 11. Room rent: the family scene from the approved plan */
const ROOM = { limit: 5000, days: 5, linked: 160000, other: 100000 };
const room: Visual = {
  alt: t('A father in a hospital bed. His daughter holds the bill. The bill grows when the family has to pay more.', 'अस्पताल के बिस्तर पर पिता। बेटी के हाथ में बिल है, जो परिवार का हिस्सा बढ़ने पर लंबा होता है।', 'हॉस्पिटल के बेड पर पापा। बेटी के हाथ में बिल है, जो जेब का खर्चा बढ़ने पर लंबा होता है।', 'Hospital ke bed par papa. Beti ke haath mein bill hai, jo jeb ka kharcha badhne par lamba hota hai.'),
  state: { r: 8000 },
  controls: [{ kind: 'slider', key: 'r', label: t('Room price for one day (limit ₹5,000)', 'एक दिन के कमरे का मूल्य (सीमा ₹5,000)', 'एक दिन के रूम का दाम (लिमिट ₹5,000)', 'Ek din ke room ka daam (limit ₹5,000)'), min: 3000, max: 15000, step: 1000, show: (v) => same(rs(v)) }],
  scene: ROOM_SCENE,
  paint: (p, s) => { const r = s.r!; const you = roomRent({ ...ROOM, rent: r }).you; move(p('bill'), 0, -95 * (1 - you / 156667)); show(p('curtain'), r < 5000); show(p('ac'), r >= 7000); show(p('tv'), r >= 7000); show(p('sofa'), r >= 10000); show(p('lamp'), r >= 13000); },
  out: (s) => { const m = roomRent({ ...ROOM, rent: s.r! }); return { money: m, bad: m.you > 0, say: m.you ? t(`The room is only ${rs(m.extraRoom)} above the limit, but you pay ${rs(m.you)}. The doctor and operation charges are cut too.`, `कमरा सीमा से केवल ${rs(m.extraRoom)} अधिक है, पर आप ${rs(m.you)} देते हैं। डॉक्टर और ऑपरेशन के शुल्क भी घटते हैं।`, `रूम तो लिमिट से बस ${rs(m.extraRoom)} ऊपर है, पर जेब से ${rs(m.you)} जाते हैं। डॉक्टर और ऑपरेशन के चार्ज में भी कटौती होती है।`, `Room toh limit se bas ${rs(m.extraRoom)} upar hai, par jeb se ${rs(m.you)} jaate hain. Doctor aur operation ke charge mein bhi katauti hoti hai.`)
    : t('This room is inside your limit. Nothing is cut in this example.', 'यह कमरा आपकी सीमा में है। इस उदाहरण में कोई कटौती नहीं।', 'ये रूम आपकी लिमिट के अंदर है। इस केस में कोई कटौती नहीं।', 'Ye room aapki limit ke andar hai. Is case mein koi katauti nahi.') }; },
  demo: [{ r: 5000 }, { r: 8000 }, { r: 10000 }, { r: 15000 }],
};

/* 12. Co-pay */
const copay: Visual = {
  alt: t('Two friends share one long bill. Scissors cut off your part.', 'दो मित्र एक लंबा बिल बाँटते हैं। कैंची आपका भाग काटती है।', 'दो दोस्त एक लंबा बिल बांटते हैं। कैंची आपका हिस्सा काटती है।', 'Do dost ek lamba bill baantte hain. Kainchi aapka hissa kaatti hai.'),
  state: { c: 20 },
  controls: [{ kind: 'slider', key: 'c', label: t('Co-pay. Bill ₹5,00,000', 'सह-भुगतान। बिल ₹5,00,000', 'को-पे। बिल ₹5,00,000', 'Co-pay. Bill ₹5,00,000'), min: 0, max: 30, step: 5, show: (v) => same(v + '%') }],
  scene: wrap(`${office(74, 158, 1.05)}${person(448, 160, { top: '#ff7a1a', long: true, s: 1 })}<clipPath id="cpb"><rect x="30" y="178" width="460" height="58" rx="4"/></clipPath><g clip-path="url(#cpb)"><rect x="30" y="178" width="460" height="58" fill="${C.blue}"/><rect data-p="mine" x="490" y="178" width="460" height="58" fill="${C.red}"/></g><rect x="30" y="178" width="460" height="58" rx="4" fill="none"/>
<text x="110" y="214" ${words.replace(C.ink, '#fff').replace('15', '22')} data-p="co">₹4,00,000</text>
<g data-p="cut"><path d="M0 170v74" stroke-dasharray="6 7"/><path d="M-8 120L3 164M8 120L-3 164" stroke-width="5"/><circle cx="-11" cy="110" r="9" fill="${C.sun}"/><circle cx="11" cy="110" r="9" fill="${C.sun}"/></g><g data-p="you"><text x="0" y="92" ${words} style="font-size:20px" fill="${C.red}" data-p="yt">₹1,00,000</text></g>`),
  paint: (p, s) => { const w = 460 * s.c! / 100; const m = coPay(500000, s.c!); move(p('mine'), -w); move(p('cut'), 490 - w); move(p('you'), Math.min(490 - w, 350)); text(p('co'), rs(m.company)); text(p('yt'), rs(m.you)); },
  out: (s) => { const m = coPay(500000, s.c!); return { money: m, bad: m.you > 0, say: m.you ? t(`With ${s.c}% co-pay, ${rs(m.you)} of this bill is yours. The next bill is cut the same way.`, `${s.c}% सह-भुगतान पर इस बिल के ${rs(m.you)} आप देंगे। अगला बिल भी ऐसे ही बँटेगा।`, `${s.c}% को-पे है, तो इस बिल के ${rs(m.you)} आप देंगे। अगले बिल में भी यही होगा।`, `${s.c}% co-pay hai, toh is bill ke ${rs(m.you)} aap denge. Agle bill mein bhi yahi hoga.`)
    : t('No co-pay. The company pays the whole covered bill.', 'सह-भुगतान नहीं है। पूरा मान्य बिल कंपनी देती है।', 'को-पे नहीं है। कवर वाला पूरा बिल कंपनी देती है।', 'Co-pay nahi hai. Cover wala poora bill company deti hai.') }; },
  demo: [{ c: 0 }, { c: 10 }, { c: 20 }, { c: 30 }],
};

/* 13. Items that are not paid */
const ITEMS = [
  { n: t('Operation', 'ऑपरेशन', 'ऑपरेशन', 'Operation'), a: 150000, ok: true }, { n: t('Medicines', 'दवाएँ', 'दवाई', 'Dawai'), a: 38000, ok: true },
  { n: t('Gloves and masks', 'दस्ताने और मास्क', 'ग्लव्स और मास्क', 'Gloves aur mask'), a: 4000, ok: false }, { n: t('Food for visitors', 'आगंतुकों का भोजन', 'घरवालों का खाना', 'Gharwalon ka khaana'), a: 5500, ok: false }, { n: t('Phone and laundry', 'फ़ोन और धुलाई', 'फोन और लॉन्ड्री', 'Phone aur laundry'), a: 2500, ok: false }];
const ICON = [`<path d="M-14 14L12-16l6 5L-6 18z" fill="#aeb4c4"/><path d="M-22 22l10-10 6 6z" fill="${C.blue}"/>`, `<rect x="-14" y="-14" width="28" height="36" rx="5" fill="${C.orange}"/><rect x="-10" y="-22" width="20" height="9" fill="#fff"/><path d="M0-6v18M-9 3H9" stroke="#fff" stroke-width="5"/>`,
  `<path d="M-14 20V-2l-6-10 8-3 5 9v-16h7v14l3-15 7 2-2 15 6-10 6 4-10 18v14z" fill="${C.sky}"/>`, `<ellipse cy="10" rx="26" ry="10" fill="#fff"/><path d="M-18 8c4-22 32-22 36 0z" fill="${C.sun}"/>`, `<rect x="-11" y="-22" width="22" height="42" rx="4" fill="${C.ink}"/><rect x="-8" y="-17" width="16" height="28" fill="${C.leaf}" stroke="none"/>`];
const items: Visual = {
  alt: t('Hospital items fall into two baskets: paid by the company or paid by you.', 'अस्पताल की वस्तुएँ दो टोकरियों में: कंपनी देगी या आप देंगे।', 'हॉस्पिटल की चीज़ें दो टोकरी में: कंपनी देगी या आप देंगे।', 'Hospital ki cheezein do tokri mein: company degi ya aap denge.'),
  state: { m: 31 },
  controls: [{ kind: 'many', key: 'm', label: t('What is in the bill?', 'बिल में क्या-क्या है?', 'बिल में क्या-क्या है?', 'Bill mein kya kya hai?'), options: ITEMS.map((x) => x.n) }],
  scene: wrap(`${ITEMS.map((_, i) => `<g data-p="i${i}"><g transform="translate(${[86, 180, 326, 394, 462][i]} 138) scale(1.15)">${ICON[i]}</g></g>`).join('')}
<path d="M34 158h196l-18 84H52z" fill="${C.blue}"/><path d="M284 158h214l-18 84H302z" fill="${C.red}"/><path d="M26 158h212M276 158h230" stroke-width="7"/>
<g stroke="#fff">${label(132, 208, t('Company pays', 'कंपनी देगी', 'कंपनी देगी', 'Company degi'), words.replace(C.ink, '#fff').replace('15', '19'))}${label(391, 208, t('You pay', 'आप देंगे', 'आप देंगे', 'Aap denge'), words.replace(C.ink, '#fff').replace('15', '19'))}</g>`),
  paint: (p, s) => ITEMS.forEach((_, i) => { const on = !!(s.m! & (1 << i)); show(p('i' + i), on); move(p('i' + i), 0, on ? 0 : -70); }),
  out: (s) => { const on = ITEMS.filter((_, i) => s.m! & (1 << i)); const total = on.reduce((a, x) => a + x.a, 0); const company = on.reduce((a, x) => a + (x.ok ? x.a : 0), 0); const you = total - company; return { money: { total, company, you }, bad: you > 0, say: you ? t(`${rs(you)} is for items on the not-paid list. You pay this even with cashless.`, `${rs(you)} उन वस्तुओं के हैं जिनका भुगतान नहीं होता। कैशलेस में भी ये आप देंगे।`, `${rs(you)} उन चीज़ों के हैं जिनका पैसा नहीं मिलता। कैशलेस में भी ये आप देंगे।`, `${rs(you)} un cheezon ke hain jinka paisa nahi milta. Cashless mein bhi ye aap denge.`)
    : t('Everything in this bill is medical and covered in this example.', 'इस उदाहरण में बिल की हर वस्तु चिकित्सा से जुड़ी और शामिल है।', 'इस केस में बिल की हर चीज़ इलाज की है और कवर है।', 'Is case mein bill ki har cheez ilaaj ki hai aur cover hai.') }; },
  demo: [{ m: 1 }, { m: 3 }, { m: 7 }, { m: 15 }, { m: 31 }],
};

/* 14. Before and after */
const X = (d: number) => 20 + ((d + 90) / 300) * 480;
const timeline: Visual = {
  alt: t('A line of days with the hospital in the middle. A bill moves along the line.', 'दिनों की रेखा, बीच में अस्पताल। एक बिल रेखा पर चलता है।', 'दिनों की लाइन, बीच में हॉस्पिटल। एक बिल लाइन पर चलता है।', 'Dino ki line, beech mein hospital. Ek bill line par chalta hai.'),
  state: { d: -40, a: 180, o: 0 },
  controls: [{ kind: 'slider', key: 'd', label: t('Day of the bill', 'बिल का दिन', 'बिल किस दिन का है', 'Bill kis din ka hai'), min: -90, max: 210, step: 5, show: (v) => v < 0 ? t(`${-v} days before`, `${-v} दिन पहले`, `${-v} दिन पहले`, `${-v} din pehle`) : v === 0 ? t('In hospital', 'अस्पताल में', 'हॉस्पिटल में', 'Hospital mein') : t(`${v} days after`, `${v} दिन बाद`, `${v} दिन बाद`, `${v} din baad`) },
    { kind: 'choice', key: 'a', label: t('Your policy covers', 'आपकी पॉलिसी में', 'आपकी पॉलिसी में', 'Aapki policy mein'), options: [180, 90].map((v) => ({ v, t: t(`60 before, ${v} after`, `60 पहले, ${v} बाद`, `60 पहले, ${v} बाद`, `60 pehle, ${v} baad`) })) },
    { kind: 'choice', key: 'o', label: t('The bill is for', 'बिल किसका है', 'बिल किसका है', 'Bill kiska hai'), options: [{ v: 0, t: t('The same illness', 'वही बीमारी', 'वही बीमारी', 'Wahi bimari') }, { v: 1, t: t('Something else', 'दूसरी बीमारी', 'दूसरी बीमारी', 'Doosri bimari') }] }],
  scene: wrap(`<rect x="20" y="172" width="480" height="34" fill="#fff"/><rect x="${X(-60)}" y="172" width="${X(0) - X(-60)}" height="34" fill="${C.leaf}"/><g data-p="aft"><rect x="${X(0)}" y="172" width="${X(180) - X(0)}" height="34" fill="${C.sky}"/></g>${hospital(X(0), 206, 0.78)}
${label(X(-60) + 34, 238, t('60 before', '60 पहले', '60 पहले', '60 pehle'), words)}<g data-p="al"><text x="${X(0)}" y="238" ${words} data-p="an">180</text></g>
<g data-p="bill"><path d="M-24 60h48v68l-8-6-8 6-8-6-8 6-8-6-8 6z" fill="#fff"/><path d="M-14 74h28M-14 86h20M-14 98h28" stroke="${C.blue}" stroke-width="4"/><path d="M0 136v30" stroke-dasharray="3 6"/></g><g data-p="yes"><circle cx="0" cy="48" r="19" fill="${C.leaf}"/><path d="M-9 48l7 8 12-15" stroke="#fff" stroke-width="5" fill="none"/></g><g data-p="no"><circle cx="0" cy="48" r="19" fill="${C.red}"/><path d="M-7 41l14 14M7 41L-7 55" stroke="#fff" stroke-width="5"/></g>`),
  paint: (p, s) => { const ok = beforeAfter(s.d!, !s.o, 60, s.a!) === 'yes'; const x = Math.max(46, Math.min(474, X(s.d!))); p('aft').style.transformOrigin = `${X(0)}px 0`; p('aft').style.transform = `scaleX(${s.a! / 180})`; move(p('al'), X(s.a!) - X(0) - 18); text(p('an'), String(s.a)); for (const k of ['bill', 'yes', 'no']) move(p(k), x); show(p('yes'), ok); show(p('no'), !ok); },
  out: (s) => { const r = beforeAfter(s.d!, !s.o, 60, s.a!); return { bad: r !== 'yes', say: { yes: t('This bill can be claimed. Keep the bill, the receipt and the doctor\'s note.', 'इस बिल का दावा हो सकता है। बिल, रसीद और डॉक्टर का पर्चा रखिए।', 'इस बिल का क्लेम हो सकता है। बिल, रसीद और डॉक्टर का पर्चा रखिए।', 'Is bill ka claim ho sakta hai. Bill, raseed aur doctor ka parcha rakhiye.'),
    early: t('Too early. This is more than 60 days before the stay.', 'बहुत पहले का है। यह भर्ती से 60 दिन से अधिक पहले है।', 'बहुत पहले का है। एडमिट होने से 60 दिन से भी ज़्यादा पहले।', 'Bahut pehle ka hai. Admit hone se 60 din se bhi zyada pehle.'), late: t(`Too late. Your policy stops ${s.a} days after discharge.`, `बहुत देर का है। पॉलिसी छुट्टी के ${s.a} दिन बाद रुक जाती है।`, `बहुत बाद का है। पॉलिसी छुट्टी के ${s.a} दिन बाद रुक जाती है।`, `Bahut baad ka hai. Policy chhutti ke ${s.a} din baad ruk jaati hai.`),
    other: t('A different illness. It is not part of this claim.', 'यह दूसरी बीमारी है। यह इस दावे का भाग नहीं है।', 'ये दूसरी बीमारी है। इस क्लेम में नहीं जुड़ेगी।', 'Ye doosri bimari hai. Is claim mein nahi judegi.') }[r] }; },
  demo: [{ d: -75, a: 180, o: 0 }, { d: -40, a: 180, o: 0 }, { d: 0, a: 180, o: 0 }, { d: 120, a: 180, o: 0 }, { d: 120, a: 90, o: 0 }, { d: 20, a: 180, o: 1 }],
};

export const VISUALS: Record<string, Visual> = { ...EXPERT, ...LIFE_VISUALS, ...LIFE2_VISUALS, ...LIFE3_VISUALS, checkup: checkupV, maternity: maternityV, ayush, riders, zone, officeOwn, freeLook: freeLookV, port: portV, grace: graceV, refill: refillV, bonus: bonusV, smallLimit, dayCare, homeCare, opd, deductible, topup, supertopup, tank, premium, renewal: renewalV, family, cashless, papers, network, waiting, lookback, disclosure, room, copay, items, timeline };
