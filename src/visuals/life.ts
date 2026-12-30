import { claimDays, payState, PRICE, yearsLast, type PriceAge } from '../lib/life';
import { rs } from '../lib/engine';
import { cases, t } from './choose';
import { C, label, move, office, person, same, show, text, words, wrap, type Visual } from './kit';

/* Pictures for term life insurance. */
const CR = 10000000, LAKH = 100000;
export const papa = (x: number, y = 250, s = 1, p = '') => person(x, y, { top: C.blue, s, p });
export const maa = (x: number, y = 250, s = 1, p = '') => person(x, y, { top: C.orange, long: true, s, p });
export const kid = (x: number, y = 250, p = '') => person(x, y, { top: C.leaf, s: 0.66, p });
export const home = (x: number, y: number, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-44" y="-58" width="88" height="58" fill="#fff"/><path d="M-56-56 0-100l56 44z" fill="${C.red}"/><rect x="-11" y="-34" width="22" height="34" fill="${C.sky}"/><rect x="20" y="-44" width="16" height="16" fill="${C.sun}"/></g>`;
export const bag = (x: number, y: number, p: string, s = 1) => `<g data-p="${p}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-12-52c-24 14-34 34-32 52 1 12 87 12 88 0 2-18-8-38-32-52z" fill="${C.sun}"/><path d="M-14-52l-7-14h42l-7 14z" fill="${C.orange}"/><path d="M-10-34h22M-10-24h22M-10-34c20 0 20 20 0 20l16 14" fill="none" stroke-width="4"/></g></g>`;
export const umbrella = (x: number, y: number, p: string, s = 1) => `<g data-p="${p}"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0-70v104q0 14-14 14" fill="none" stroke-width="5"/><path d="M-120-2C-116-60-60-84 0-84s116 24 120 82q-20-16-40 0-20-16-40 0-20-16-40 0-20-16-40 0-20-16-40 0-20-16-40 0z" fill="${C.sky}"/><path d="M-40-2Q-36-60 0-84 36-60 40-2" fill="none"/></g></g>`;
export const paper = (x: number, y: number, w = 116, h = 150, body = '') => `<g transform="translate(${x} ${y})"><path d="M0 0h${w - 22}l22 22v${h - 22}H0z" fill="#fff"/><path d="M${w - 22} 0v22h22" fill="#e9e4d6"/>${body}</g>`;
export const fade = (e: SVGElement, on: boolean) => { e.style.opacity = on ? '1' : '.16'; };

/** 1. What a term plan does */
const plan: Visual = {
  alt: t('A family under an umbrella. If the father dies, a bag of money comes to them.', 'छाते के नीचे एक परिवार। पिता की मृत्यु होने पर उन्हें पैसों की थैली मिलती है।', 'छाते के नीचे एक परिवार। पापा नहीं रहे, तो पैसों की थैली घर आती है।', 'Chhaate ke neeche ek parivaar. Papa nahi rahe, toh paison ki thaili ghar aati hai.'),
  state: { e: 0 },
  controls: [{ kind: 'choice', key: 'e', label: t('What happens in these 20 years?', 'इन 20 वर्षों में क्या होता है?', 'इन 20 सालों में क्या होता है?', 'In 20 saalon mein kya hota hai?'), options: [{ v: 0, t: t('Papa stays well', 'पापा स्वस्थ रहते हैं', 'पापा ठीक रहते हैं', 'Papa theek rehte hain') }, { v: 1, t: t('Papa dies', 'पापा की मृत्यु हो जाती है', 'पापा नहीं रहते', 'Papa nahi rehte') }] }],
  scene: wrap(`${home(72, 222, 1.05)}${umbrella(292, 104, 'um', 1.12)}${papa(212, 252, 1, 'papa')}${maa(290, 252)}${kid(352)}${bag(448, 236, 'bag', 1.15)}`),
  paint: (p, s) => { fade(p('papa'), !s.e); show(p('bag'), !!s.e); move(p('bag'), 0, s.e ? 0 : -190); },
  out: (s) => (s.e
    ? { big: same(rs(CR)), say: t('The company pays the whole cover to the family, once. The policy then ends.', 'कंपनी पूरी बीमा राशि परिवार को एक बार देती है। फिर पॉलिसी समाप्त हो जाती है।', 'कंपनी पूरा कवर परिवार को एक बार देती है। फिर पॉलिसी खत्म।', 'Company poora cover parivaar ko ek baar deti hai. Phir policy khatam.') }
    : { big: same(rs(0)), say: t('A plain term plan pays nothing back. The good news: Papa is there and the family was safe for all 20 years.', 'सादा टर्म प्लान कुछ नहीं लौटाता। अच्छी बात यह है कि पापा साथ हैं और परिवार पूरे 20 वर्ष सुरक्षित रहा।', 'सादा टर्म प्लान कुछ वापस नहीं देता। अच्छी बात ये है कि पापा साथ हैं, और परिवार पूरे 20 साल सेफ रहा।', 'Saada term plan kuch wapas nahi deta. Achhi baat ye hai ki Papa saath hain, aur parivaar poore 20 saal safe raha.') }),
  demo: [{ e: 0 }, { e: 1 }],
};

/** 2. Who needs it */
const who = cases(
  t('Choose a person and see if someone lives on their income.', 'एक व्यक्ति चुनिए और देखिए कि क्या कोई उनकी आय पर निर्भर है।', 'एक इंसान चुनो और देखो कि क्या कोई उनकी कमाई पर चलता है।', 'Ek insaan chuno aur dekho ki kya koi unki kamaai par chalta hai.'),
  t('Who is it?', 'कौन हैं?', 'कौन है?', 'Kaun hai?'),
  [
    { t: t('Papa with 2 children', '2 बच्चों के पिता', '2 बच्चों के पापा', '2 bachchon ke papa'), ok: true, icon: `${papa(214, 214, 1)}${kid(276, 214)}${kid(324, 214)}`, say: t('Yes. The children live on this income for many more years.', 'हाँ। बच्चे कई वर्षों तक इसी आय पर निर्भर रहेंगे।', 'हाँ। बच्चे अभी कई साल इसी कमाई पर चलेंगे।', 'Haan. Bachche abhi kai saal isi kamaai par chalenge.') },
    { t: t('Daughter who supports her parents', 'माता-पिता का ख़र्च उठाने वाली बेटी', 'मम्मी-पापा को संभालने वाली बेटी', 'Mummy-papa ko sambhaalne wali beti'), ok: true, icon: `${maa(214, 214)}${person(272, 214, { top: '#8a8fa3', hair: '#cfcfd6', s: 0.92 })}${person(326, 214, { top: C.red, long: true, hair: '#cfcfd6', s: 0.9 })}`, say: t('Yes. She is not married, but her parents need her income.', 'हाँ। वे विवाहित नहीं हैं, पर माता-पिता को उनकी आय चाहिए।', 'हाँ। शादी नहीं हुई, पर मम्मी-पापा का घर उसी की कमाई से चलता है।', 'Haan. Shaadi nahi hui, par mummy-papa ka ghar usi ki kamaai se chalta hai.') },
    { t: t('Mother who works at home', 'घर संभालने वाली माँ', 'घर संभालने वाली मम्मी', 'Ghar sambhaalne wali mummy'), ok: true, icon: `${home(306, 212, 0.95)}${maa(214, 214)}`, say: t('Often yes. Without her, the family has to pay for cooking and child care.', 'अक्सर हाँ। उनके बिना खाना और बच्चों की देखभाल पर ख़र्च करना पड़ेगा।', 'अक्सर हाँ। वो न हों, तो खाने और बच्चों की देखभाल के पैसे देने पड़ेंगे।', 'Aksar haan. Wo na hon, toh khaane aur bachchon ki dekhbhaal ke paise dene padenge.') },
    { t: t('Student, nobody depends on them', 'विद्यार्थी, जिन पर कोई निर्भर नहीं', 'स्टूडेंट, जिस पर कोई निर्भर नहीं', 'Student, jis par koi nirbhar nahi'), ok: false, icon: `${person(262, 214, { top: C.teal })}<path d="M196 196q18-10 34 0v20q-16-10-34 0zM230 196q18-10 34 0v20q-16-10-34 0z" fill="#fff"/>`, say: t('Not needed now. Look again at the first job, a loan or a wedding.', 'अभी आवश्यकता नहीं। पहली नौकरी, क़र्ज़ या विवाह के समय फिर सोचिए।', 'अभी ज़रूरत नहीं। पहली नौकरी, लोन या शादी के टाइम फिर सोचो।', 'Abhi zaroorat nahi. Pehli naukri, loan ya shaadi ke time phir socho.') },
    { t: t('Retired, children earn', 'सेवानिवृत्त, बच्चे कमाते हैं', 'रिटायर्ड, बच्चे कमाते हैं', 'Retired, bachche kamaate hain'), ok: false, icon: `${person(228, 214, { top: '#8a8fa3', hair: '#cfcfd6' })}${bag(312, 206, 'pf', 0.8)}`, say: t('Mostly not needed. Nobody lives on this income any more, and the price is high at this age.', 'प्रायः आवश्यकता नहीं। अब कोई इस आय पर निर्भर नहीं, और इस आयु में मूल्य अधिक होता है।', 'ज़्यादातर ज़रूरत नहीं। अब कोई इस कमाई पर नहीं चलता, और इस उम्र में दाम भी ज़्यादा होता है।', 'Zyadatar zaroorat nahi. Ab koi is kamaai par nahi chalta, aur is umar mein daam bhi zyada hota hai.') },
  ], person(84, 254, { top: C.sun, s: 1.1 }));

/** 3. How long the money lasts: 25 small year boxes */
const YR = 500000, LOAN = 3000000;
const cover: Visual = {
  alt: t('25 boxes, one for each year. Blue years are paid by the cover.', '25 खाने, हर वर्ष के लिए एक। नीले वर्ष बीमा राशि से चलते हैं।', '25 डिब्बे, हर साल का एक। नीले साल कवर के पैसे से चलते हैं।', '25 dibbe, har saal ka ek. Neele saal cover ke paise se chalte hain.'),
  state: { c: CR, l: 1 },
  controls: [
    { kind: 'slider', key: 'c', label: t('Life cover', 'जीवन बीमा राशि', 'लाइफ कवर', 'Life cover'), min: 25 * LAKH, max: 2 * CR, step: 25 * LAKH, show: (v) => same(rs(v)) },
    { kind: 'choice', key: 'l', label: t(`Home loan of ${rs(LOAN)}`, `${rs(LOAN)} का गृह ऋण`, `${rs(LOAN)} का होम लोन`, `${rs(LOAN)} ka home loan`), options: [{ v: 1, t: t('Yes', 'हाँ', 'है', 'Hai') }, { v: 0, t: t('No', 'नहीं', 'नहीं है', 'Nahi hai') }] },
  ],
  scene: wrap(`${maa(48, 252, 0.95)}${kid(98)}${home(158, 226, 0.72)}<g data-p="loan"><rect x="124" y="120" width="70" height="30" rx="6" fill="${C.red}"/><path d="M158 150v10" /><path d="M146 135h24" stroke="#fff" stroke-width="5"/></g>${Array.from({ length: 25 }, (_, i) => `<g data-p="y${i}"><rect x="${228 + (i % 5) * 56}" y="${22 + Math.floor(i / 5) * 46}" width="48" height="38" rx="6" fill="${C.blue}"/><text x="${252 + (i % 5) * 56}" y="${47 + Math.floor(i / 5) * 46}" ${words} style="fill:#fff">${i + 1}</text></g>`).join('')}`),
  paint: (p, s) => { const n = yearsLast(s.c!, s.l ? LOAN : 0, YR); show(p('loan'), !!s.l); for (let i = 0; i < 25; i++) fade(p('y' + i), i < n); },
  out: (s) => {
    const n = yearsLast(s.c!, s.l ? LOAN : 0, YR), y = rs(YR);
    return { bad: n < 15, big: n > 25 ? t('More than 25 years', '25 वर्ष से अधिक', '25 साल से ज़्यादा', '25 saal se zyada') : t(`${n} years`, `${n} वर्ष`, `${n} साल`, `${n} saal`),
      say: t(`${s.l ? 'The loan is paid first. ' : ''}Then the family uses ${y} a year. Real prices rise, so the money ends a little earlier.`, `${s.l ? 'पहले ऋण चुकता है। ' : ''}फिर परिवार हर वर्ष ${y} ख़र्च करता है। महँगाई बढ़ती है, इसलिए पैसा थोड़ा पहले समाप्त होगा।`, `${s.l ? 'पहले लोन चुकता है। ' : ''}फिर घर हर साल ${y} खर्च करता है। महंगाई बढ़ती है, तो पैसा थोड़ा पहले खत्म होगा।`, `${s.l ? 'Pehle loan chukta hai. ' : ''}Phir ghar har saal ${y} kharch karta hai. Mehngaai badhti hai, toh paisa thoda pehle khatam hoga.`) };
  },
  demo: [{ c: 25 * LAKH, l: 1 }, { c: 50 * LAKH, l: 1 }, { c: CR, l: 1 }, { c: CR, l: 0 }, { c: 2 * CR, l: 1 }],
};

/** 4. Same price every year, but it depends on the age at the start */
const AGES = [20, 30, 40] as const;
const agePrice: Visual = {
  alt: t('Three bars: the yearly price if you start at 20, 30 or 40.', 'तीन स्तंभ: 20, 30 या 40 की आयु में शुरू करने पर वार्षिक मूल्य।', 'तीन डंडे: 20, 30 या 40 की उम्र में शुरू करने पर साल का दाम।', 'Teen dande: 20, 30 ya 40 ki umar mein shuru karne par saal ka daam.'),
  state: { a: 30 },
  controls: [{ kind: 'choice', key: 'a', label: t('Age when you buy', 'लेते समय आयु', 'लेते टाइम उम्र', 'Lete time umar'), options: AGES.map((v) => ({ v, t: same(String(v)) })) }],
  scene: wrap(`${AGES.map((a, i) => { const h = PRICE[a].yearly / 110; return `<g data-p="b${a}"><rect x="${206 + i * 104}" y="${222 - h}" width="68" height="${h}" fill="${i === 2 ? C.red : C.blue}"/><text x="${240 + i * 104}" y="${212 - h}" ${words} style="font-size:19px">${rs(PRICE[a].yearly)}</text><text x="${240 + i * 104}" y="248" ${words} style="font-size:20px">${a}</text></g>`; }).join('')}${papa(92, 252, 1.25)}`),
  paint: (p, s) => AGES.forEach((a) => fade(p('b' + a), a === s.a)),
  out: (s) => { const a = s.a as PriceAge, y = PRICE[a].yearly; return { bad: a === 40, big: t(`${rs(y)} a year`, `${rs(y)} प्रति वर्ष`, `${rs(y)} साल के`, `${rs(y)} saal ke`), say: t(`This price stays the same for all 20 years. Cover: ${rs(CR)}, a man who does not smoke.`, `यह मूल्य पूरे 20 वर्ष समान रहता है। बीमा राशि ${rs(CR)}, धूम्रपान न करने वाले पुरुष के लिए।`, `ये दाम पूरे 20 साल वही रहता है। कवर ${rs(CR)}, ऐसे आदमी के लिए जो सिगरेट नहीं पीता।`, `Ye daam poore 20 saal wahi rehta hai. Cover ${rs(CR)}, aise aadmi ke liye jo cigarette nahi peeta.`) }; },
  demo: AGES.map((a) => ({ a })),
};

/** 5. Till what age */
const X = (age: number) => 40 + (age - 30) * 8;
const tillWhen: Visual = {
  alt: t('A road from age 30 to 85 with 3 signs: loan ends, children earn, you retire.', '30 से 85 वर्ष की आयु तक की सड़क पर 3 पड़ाव: ऋण समाप्त, बच्चे कमाने लगे, सेवानिवृत्ति।', '30 से 85 की उम्र तक की सड़क, जिस पर 3 बोर्ड हैं: लोन खत्म, बच्चे कमाने लगे, रिटायरमेंट।', '30 se 85 ki umar tak ki sadak, jis par 3 board hain: loan khatam, bachche kamaane lage, retirement.'),
  state: { e: 60 },
  controls: [{ kind: 'slider', key: 'e', label: t('Cover until age', 'किस आयु तक बीमा', 'किस उम्र तक कवर', 'Kis umar tak cover'), min: 45, max: 85, step: 5, show: (v) => same(String(v)) }],
  scene: wrap(`<rect x="30" y="196" width="466" height="26" fill="#8a8fa3"/><path d="M44 209h440" stroke="#fff" stroke-width="3" stroke-dasharray="14 12"/><clipPath id="tw"><rect x="${X(30)}" y="150" width="440" height="30"/></clipPath><g clip-path="url(#tw)"><g data-p="cov"><rect x="${X(30) - 440}" y="152" width="440" height="26" fill="${C.sky}"/></g></g>${[50, 55, 60].map((a, i) => `<path d="M${X(a)} 196V${108 - i * 34}"/>`).join('')}${([[50, t('Loan ends', 'ऋण समाप्त', 'लोन खत्म', 'Loan khatam')], [55, t('Children earn', 'बच्चे कमाने लगे', 'बच्चे कमाने लगे', 'Bachche kamaane lage')], [60, t('You retire', 'सेवानिवृत्ति', 'रिटायरमेंट', 'Retirement')]] as const).map(([a, n], i) => `<rect x="${X(a) - 4}" y="${84 - i * 34}" width="178" height="28" rx="5" fill="${C.sun}"/>${label(X(a) + 85, 104 - i * 34, n, words)}`).join('')}${papa(58, 196, 0.8, 'me')}${[30, 40, 50, 60, 70, 80].map((a) => `<text x="${X(a)}" y="250" ${words} style="font-size:18px">${a}</text>`).join('')}`),
  paint: (p, s) => { move(p('cov'), X(s.e!) - X(30)); },
  out: (s) => (s.e! < 60
    ? { bad: true, say: t(`The cover ends at ${s.e}, before you retire. A new policy at that age costs much more.`, `बीमा ${s.e} की आयु में, सेवानिवृत्ति से पहले समाप्त होता है। उस आयु में नई पॉलिसी बहुत महँगी होती है।`, `कवर ${s.e} पर खत्म, यानी रिटायर होने से पहले। उस उम्र में नई पॉलिसी बहुत महंगी पड़ती है।`, `Cover ${s.e} par khatam, yaani retire hone se pehle. Us umar mein nayi policy bahut mehngi padti hai.`) }
    : s.e! <= 65
      ? { say: t(`Cover until ${s.e}: all working years are safe.`, `${s.e} की आयु तक बीमा: काम के सभी वर्ष सुरक्षित।`, `${s.e} तक कवर: कमाई वाले सारे साल सेफ।`, `${s.e} tak cover: kamaai wale saare saal safe.`) }
      : { say: t(`Cover until ${s.e}: you pay a higher price also for years when mostly nobody lives on your income.`, `${s.e} की आयु तक बीमा: आप उन वर्षों के लिए भी अधिक मूल्य देते हैं, जब प्रायः कोई आपकी आय पर निर्भर नहीं होता।`, `${s.e} तक कवर: आप उन सालों का भी ज़्यादा पैसा देते हो, जब ज़्यादातर कोई आपकी कमाई पर नहीं चलता।`, `${s.e} tak cover: aap un saalon ka bhi zyada paisa dete ho, jab zyadatar koi aapki kamaai par nahi chalta.`) }),
  demo: [{ e: 45 }, { e: 60 }, { e: 65 }, { e: 85 }],
};

/** 6. Nominee */
const nominee = cases(
  t('Choose the name in the policy and see what the family has to do.', 'पॉलिसी में लिखा नाम चुनिए और देखिए परिवार को क्या करना पड़ेगा।', 'पॉलिसी में लिखा नाम चुनो और देखो घरवालों को क्या करना पड़ेगा।', 'Policy mein likha naam chuno aur dekho gharwalon ko kya karna padega.'),
  t('Name in the policy', 'पॉलिसी में नाम', 'पॉलिसी में किसका नाम', 'Policy mein kiska naam'),
  [
    { t: t('Wife', 'पत्नी', 'पत्नी', 'Patni'), ok: true, icon: `${maa(236, 214)}${bag(316, 208, 'pf1', 0.8)}`, say: t('She gets the money, and by law it is hers.', 'पैसा उन्हें मिलता है और क़ानून से वह उन्हीं का है।', 'पैसा उन्हें मिलता है, और कानून से वो उन्हीं का है।', 'Paisa unhe milta hai, aur kanoon se wo unhi ka hai.') },
    { t: t('Son, age 8, and Nani to receive it', 'पुत्र, आयु 8, और प्राप्तकर्ता नानी', 'बेटा, 8 साल का, और पैसा लेने के लिए नानी', 'Beta, 8 saal ka, aur paisa lene ke liye Nani'), ok: true, icon: `${kid(228, 214)}${person(304, 214, { top: C.red, long: true, hair: '#cfcfd6' })}`, say: t('Good. A child cannot receive the money, so an adult was named to receive it.', 'ठीक है। बच्चा पैसा नहीं ले सकता, इसलिए एक वयस्क का नाम भी लिखा गया।', 'सही है। बच्चा पैसा नहीं ले सकता, इसलिए एक बड़े का नाम भी लिखा है।', 'Sahi hai. Bachcha paisa nahi le sakta, isliye ek bade ka naam bhi likha hai.') },
    { t: t('Son, age 8, nobody else', 'पुत्र, आयु 8, और कोई नहीं', 'बेटा, 8 साल का, और कोई नहीं', 'Beta, 8 saal ka, aur koi nahi'), ok: false, icon: `${kid(262, 214)}`, say: t('Trouble. No adult is named to receive the money for him, so it takes longer.', 'कठिनाई। उसकी ओर से पैसा लेने के लिए किसी वयस्क का नाम नहीं है, इसलिए देर होती है।', 'दिक्कत। उसकी तरफ़ से पैसा लेने वाले किसी बड़े का नाम नहीं है, तो टाइम लगेगा।', 'Dikkat. Uski taraf se paisa lene wale kisi bade ka naam nahi hai, toh time lagega.') },
    { t: t('Mother, who has died', 'माँ, जिनका निधन हो चुका है', 'मम्मी, जो अब नहीं रहीं', 'Mummy, jo ab nahi rahin'), ok: false, icon: `${paper(204, 62, 116, 148, '<path d="M18 44h74M18 66h74M18 88h50" stroke-width="5"/><path d="M14 112l88 18M102 112l-88 18" stroke="#d01f2e" stroke-width="6"/>')}`, say: t('The name was never changed. The family must now prove who the heirs are.', 'नाम बदला ही नहीं गया। अब परिवार को सिद्ध करना होगा कि वारिस कौन हैं।', 'नाम कभी बदला ही नहीं। अब घरवालों को साबित करना पड़ेगा कि वारिस कौन हैं।', 'Naam kabhi badla hi nahi. Ab gharwalon ko saabit karna padega ki waaris kaun hain.') },
  ], papa(84, 254, 1.1));

/** 7. Tell the truth */
const HIDE: readonly [typeof C.red, string][] = [['#d01f2e', 'M0 0h34v10H0zM34 0h12v10H34z'], ['#0a4fb5', 'M20-8c-12 16-16 20-16 28a16 16 0 0 0 32 0c0-8-4-12-16-28z'], ['#5bb043', 'M4-8h30v32H4zM10 0h18M10 8h18'], ['#ff9d5c', 'M20-10l22 18v18H-2V8z']];
const truth: Visual = {
  alt: t('A form with 4 answers. Hidden answers turn red.', '4 उत्तरों वाला फ़ॉर्म। छिपाए गए उत्तर लाल हो जाते हैं।', '4 जवाबों वाला फॉर्म। छुपाए हुए जवाब लाल हो जाते हैं।', '4 jawaabon wala form. Chhupaye hue jawaab laal ho jaate hain.'),
  state: { h: 1 },
  controls: [{ kind: 'many', key: 'h', label: t('What was hidden in the form?', 'फ़ॉर्म में क्या छिपाया गया?', 'फॉर्म में क्या छुपाया?', 'Form mein kya chhupaya?'), options: [t('Smoking', 'धूम्रपान', 'सिगरेट', 'Cigarette'), t('Sugar or blood pressure', 'मधुमेह या रक्तचाप', 'शुगर या बीपी', 'Sugar ya BP'), t('Another life policy', 'दूसरी जीवन बीमा पॉलिसी', 'दूसरी लाइफ पॉलिसी', 'Doosri life policy'), t('Risky work', 'जोखिम वाला काम', 'ख़तरे वाला काम', 'Khatre wala kaam')] }],
  scene: wrap(`${papa(74, 252, 1.15)}<g>${paper(156, 18, 212, 216, HIDE.map(([c, d], i) => `<g transform="translate(20 ${40 + i * 44})"><path d="${d}" fill="${c}"/></g><path d="M80 ${46 + i * 44}h60" stroke-width="5"/>`).join(''))}${HIDE.map((_, i) => `<g data-p="ok${i}"><path d="M316 ${64 + i * 44}l9 10 17-20" stroke="${C.leaf}" stroke-width="7" fill="none"/></g><g data-p="no${i}"><rect x="170" y="${44 + i * 44}" width="180" height="38" rx="6" fill="${C.red}"/><path d="M248 ${51 + i * 44}l24 24M272 ${51 + i * 44}l-24 24" stroke="#fff" stroke-width="6"/></g>`).join('')}</g>${office(446, 224, 1.25)}`),
  paint: (p, s) => HIDE.forEach((_, i) => { const h = !!(s.h! & (1 << i)); show(p('no' + i), h); show(p('ok' + i), !h); }),
  out: (s) => (s.h
    ? { bad: true, say: t('If you die within 3 years, the company can check the old papers and refuse the claim. The family finds out at the worst time.', '3 वर्ष के भीतर मृत्यु होने पर कंपनी पुराने काग़ज़ जाँचकर दावा अस्वीकार कर सकती है। परिवार को यह सबसे कठिन समय में पता चलता है।', '3 साल के अंदर कुछ हुआ, तो कंपनी पुराने कागज़ चेक करके क्लेम मना कर सकती है। घरवालों को ये सबसे बुरे टाइम पर पता चलता है।', '3 saal ke andar kuch hua, toh company purane kaagaz check karke claim mana kar sakti hai. Gharwalon ko ye sabse bure time par pata chalta hai.') }
    : { say: t('All true. The price may be a little higher, but the family has a strong claim from the first day.', 'सब सच है। मूल्य थोड़ा अधिक हो सकता है, पर परिवार का दावा पहले दिन से मज़बूत है।', 'सब सच। दाम शायद थोड़ा ज़्यादा लगे, पर घरवालों का क्लेम पहले दिन से मज़बूत है।', 'Sab sach. Daam shayad thoda zyada lage, par gharwalon ka claim pehle din se mazboot hai.') }),
  demo: [{ h: 0 }, { h: 1 }, { h: 3 }, { h: 15 }, { h: 0 }],
};

/** 8. The 3-year rule */
const three: Visual = {
  alt: t('6 years in a row. After year 3 there is a shield.', 'एक पंक्ति में 6 वर्ष। तीसरे वर्ष के बाद एक ढाल है।', 'लाइन में 6 साल। तीसरे साल के बाद एक ढाल है।', 'Line mein 6 saal. Teesre saal ke baad ek dhaal hai.'),
  state: { y: 2, h: 1 },
  controls: [
    { kind: 'slider', key: 'y', label: t('The claim comes in year', 'दावा किस वर्ष में', 'क्लेम कौन से साल में', 'Claim kaun se saal mein'), min: 1, max: 6, step: 1, show: (v) => same(String(v)) },
    { kind: 'choice', key: 'h', label: t('In the form', 'फ़ॉर्म में', 'फॉर्म में', 'Form mein'), options: [{ v: 0, t: t('All true', 'सब सच', 'सब सच बताया', 'Sab sach bataya') }, { v: 1, t: t('An illness was left out', 'एक बीमारी छूट गई', 'एक बीमारी नहीं बताई', 'Ek bimari nahi batayi') }] },
  ],
  scene: wrap(`${[1, 2, 3, 4, 5, 6].map((y) => `<rect x="${24 + (y - 1) * 80}" y="150" width="72" height="56" rx="8" fill="${y < 4 ? '#ffd9a8' : '#cfe9c6'}"/><text x="${60 + (y - 1) * 80}" y="187" ${words} style="font-size:24px">${y}</text>`).join('')}<g data-p="eye"><circle cx="110" cy="80" r="34" fill="#fff"/><path d="M134 104l30 30" stroke-width="10"/><path d="M90 80q20-20 40 0-20 20-40 0z" fill="${C.sky}"/><circle cx="110" cy="80" r="5" fill="${C.ink}"/></g><g data-p="sh"><path d="M382 26l54 18v36c0 34-24 52-54 62-30-10-54-28-54-62V44z" fill="${C.leaf}"/><path d="M358 82l18 20 32-38" stroke="#fff" stroke-width="10" fill="none"/></g><g data-p="pin"><path d="M60 214l-14 26h28z" fill="${C.red}"/></g>`),
  paint: (p, s) => { move(p('pin'), (s.y! - 1) * 80); fade(p('eye'), s.y! <= 3 && !!s.h); fade(p('sh'), s.y! > 3 || !s.h); },
  out: (s) => (!s.h ? { say: t('Everything in the form is true. The company has nothing to question, in any year.', 'फ़ॉर्म में सब सच है। किसी भी वर्ष कंपनी के पास प्रश्न उठाने को कुछ नहीं।', 'फॉर्म में सब सच है। कोई भी साल हो, कंपनी के पास सवाल उठाने को कुछ नहीं।', 'Form mein sab sach hai. Koi bhi saal ho, company ke paas sawaal uthaane ko kuch nahi.') }
    : s.y! <= 3 ? { bad: true, say: t('Inside the first 3 years the company can check this and may refuse the claim. It must give the reason in writing.', 'पहले 3 वर्षों में कंपनी इसकी जाँच कर सकती है और दावा अस्वीकार कर सकती है। कारण लिखित में देना होगा।', 'पहले 3 साल में कंपनी ये चेक कर सकती है और क्लेम मना कर सकती है। वजह लिखकर देनी पड़ेगी।', 'Pehle 3 saal mein company ye check kar sakti hai aur claim mana kar sakti hai. Wajah likhkar deni padegi.') }
      : { say: t('After 3 years the law does not let the company question the policy. Still, do not plan on it: nobody knows the date.', '3 वर्ष बाद क़ानून कंपनी को पॉलिसी पर प्रश्न उठाने नहीं देता। फिर भी इसके भरोसे न रहें: तारीख़ कोई नहीं जानता।', '3 साल बाद कानून कंपनी को पॉलिसी पर सवाल उठाने नहीं देता। फिर भी इसके भरोसे मत रहो: तारीख किसी को पता नहीं होती।', '3 saal baad kanoon company ko policy par sawaal uthaane nahi deta. Phir bhi iske bharose mat raho: tareekh kisi ko pata nahi hoti.') }),
  demo: [{ y: 1, h: 0 }, { y: 2, h: 1 }, { y: 3, h: 1 }, { y: 4, h: 1 }],
};

/** 9. Medical test */
const medical: Visual = {
  alt: t('A doctor checks a man. 3 results are possible.', 'डॉक्टर एक व्यक्ति की जाँच करते हैं। 3 परिणाम हो सकते हैं।', 'डॉक्टर एक आदमी का चेकअप करते हैं। 3 रिज़ल्ट हो सकते हैं।', 'Doctor ek aadmi ka checkup karte hain. 3 result ho sakte hain.'),
  state: { r: 0 },
  controls: [{ kind: 'choice', key: 'r', label: t('Result of the test', 'जाँच का परिणाम', 'टेस्ट का रिज़ल्ट', 'Test ka result'), options: [{ v: 0, t: t('All fine', 'सब ठीक', 'सब ठीक', 'Sab theek') }, { v: 1, t: t('Sugar found', 'मधुमेह मिला', 'शुगर निकली', 'Sugar nikli') }, { v: 2, t: t('High risk', 'अधिक जोखिम', 'ज़्यादा ख़तरा', 'Zyada khatra') }] }],
  scene: wrap(`${papa(92, 252, 1.15)}<g>${person(196, 252, { top: '#fff', s: 1.1 })}<path d="M184 176v18q0 12 12 12t12-12v-18" fill="none" stroke="${C.blue}" stroke-width="4"/></g>${paper(270, 40, 92, 116, '<path d="M14 34h60M14 54h60M14 74h40" stroke-width="5"/><path d="M22 96h12v-10h10v10h12" stroke="#d01f2e" stroke-width="4" fill="none"/>')}${[C.leaf, C.sun, C.red].map((c, i) => `<g data-p="r${i}"><rect x="390" y="${36 + i * 62}" width="104" height="50" rx="10" fill="${c}"/>${['<path d="M428 61l12 13 24-26" stroke="#fff" stroke-width="8" fill="none"/>', '<path d="M442 108v30M427 123h30" stroke-width="8"/>', '<path d="M430 173l24 24M454 173l-24 24" stroke="#fff" stroke-width="8"/>'][i]}</g>`).join('')}`),
  paint: (p, s) => [0, 1, 2].forEach((i) => fade(p('r' + i), i === s.r)),
  out: (s) => [
    { say: t('You get the normal price. The report also protects the family later.', 'आपको सामान्य मूल्य मिलता है। यह रिपोर्ट बाद में परिवार की भी रक्षा करती है।', 'नॉर्मल दाम मिलता है। ये रिपोर्ट आगे घरवालों के भी काम आती है।', 'Normal daam milta hai. Ye report aage gharwalon ke bhi kaam aati hai.') },
    { say: t('The company can ask a higher price. You decide if you still want it.', 'कंपनी अधिक मूल्य माँग सकती है। लेना है या नहीं, आप तय करते हैं।', 'कंपनी ज़्यादा दाम माँग सकती है। लेना है या नहीं, आप तय करो।', 'Company zyada daam maang sakti hai. Lena hai ya nahi, aap tay karo.') },
    { bad: true, say: t('The company can say no or "later". Write this down: other companies will ask about it.', 'कंपनी मना कर सकती है या "बाद में" कह सकती है। इसे लिख लीजिए: दूसरी कंपनियाँ इसके बारे में पूछेंगी।', 'कंपनी मना कर सकती है या "बाद में" बोल सकती है। इसे लिख लो: दूसरी कंपनियाँ इसके बारे में पूछेंगी।', 'Company mana kar sakti hai ya "baad mein" bol sakti hai. Ise likh lo: doosri companiyan iske baare mein poochhengi.') },
  ][s.r!]!,
  demo: [{ r: 0 }, { r: 1 }, { r: 2 }],
};

/** 10. Missed payment */
const missed: Visual = {
  alt: t('An umbrella that closes when the premium is not paid in 30 days.', '30 दिनों में प्रीमियम न देने पर बंद होता छाता।', '30 दिन में प्रीमियम नहीं भरा, तो छाता बंद।', '30 din mein premium nahi bhara, toh chhaata band.'),
  state: { d: 10 },
  controls: [{ kind: 'slider', key: 'd', label: t('Days after the due date (yearly payment)', 'नियत तिथि के बाद के दिन (वार्षिक भुगतान)', 'ड्यू डेट के कितने दिन बाद (साल में एक बार पेमेंट)', 'Due date ke kitne din baad (saal mein ek baar payment)'), min: 0, max: 60, step: 5, show: (v) => same(String(v)) }],
  scene: wrap(`${umbrella(150, 96, 'um', 1.05)}<g data-p="cl"><path d="M150 26l-13 96h26z" fill="${C.sky}"/><path d="M150 12v132" stroke-width="5"/></g>${maa(120, 252)}${kid(180)}<g transform="translate(300 40)"><rect width="180" height="160" rx="10" fill="#fff"/><path d="M0 10Q0 0 10 0h160q10 0 10 10v26H0z" fill="${C.red}"/><path d="M40-10v22M140-10v22" stroke-width="7"/><text x="90" y="118" ${words} data-p="n" style="font-size:62px"></text></g>`),
  paint: (p, s) => { const ok = payState(s.d!) === 'grace'; show(p('um'), ok); show(p('cl'), !ok); text(p('n'), String(s.d)); },
  out: (s) => (payState(s.d!) === 'grace'
    ? { say: t('Still covered. You have 30 days to pay. If you pay every month, you have only 15.', 'बीमा अभी चालू है। भुगतान के लिए 30 दिन हैं। हर महीने भुगतान करने पर केवल 15।', 'कवर अभी चालू है। भरने के लिए 30 दिन हैं। हर महीने भरते हो, तो सिर्फ़ 15।', 'Cover abhi chaalu hai. Bharne ke liye 30 din hain. Har mahine bharte ho, toh sirf 15.') }
    : { bad: true, say: t('The policy has stopped. If something happens today, the family gets nothing. You can restart it, but the company may ask for new health proof.', 'पॉलिसी बंद हो गई। आज कुछ हुआ तो परिवार को कुछ नहीं मिलेगा। इसे फिर चालू किया जा सकता है, पर कंपनी नए स्वास्थ्य प्रमाण माँग सकती है।', 'पॉलिसी बंद हो गई। आज कुछ हुआ, तो घरवालों को कुछ नहीं मिलेगा। फिर से चालू हो सकती है, पर कंपनी नई हेल्थ रिपोर्ट माँग सकती है।', 'Policy band ho gayi. Aaj kuch hua, toh gharwalon ko kuch nahi milega. Phir se chaalu ho sakti hai, par company nayi health report maang sakti hai.') }),
  demo: [{ d: 0 }, { d: 15 }, { d: 30 }, { d: 35 }, { d: 60 }],
};

/** 11. What is paid and what is not */
const notPaid = cases(
  t('Choose what happened and see if the family is paid.', 'चुनिए क्या हुआ और देखिए परिवार को पैसा मिलता है या नहीं।', 'चुनो क्या हुआ, और देखो घरवालों को पैसा मिलता है या नहीं।', 'Chuno kya hua, aur dekho gharwalon ko paisa milta hai ya nahi.'),
  t('What happened?', 'क्या हुआ?', 'क्या हुआ?', 'Kya hua?'),
  [
    { t: t('Heart attack', 'दिल का दौरा', 'हार्ट अटैक', 'Heart attack'), ok: true, icon: `<path d="M262 196c-60-40-78-66-70-94 8-26 46-30 70 0 24-30 62-26 70 0 8 28-10 54-70 94z" fill="${C.red}"/><path d="M196 136h36l12-24 18 48 14-24h52" fill="none" stroke="#fff" stroke-width="7"/>`, say: t('Paid. A term plan covers death from illness.', 'भुगतान होता है। टर्म प्लान बीमारी से मृत्यु को शामिल करता है।', 'पैसा मिलता है। बीमारी से मौत टर्म प्लान में कवर है।', 'Paisa milta hai. Bimari se maut term plan mein cover hai.') },
    { t: t('Road accident', 'सड़क दुर्घटना', 'सड़क हादसा', 'Sadak haadsa'), ok: true, icon: `<path d="M190 168h24l18-34h58l20 34h22v24H190z" fill="${C.blue}"/><path d="M240 142h20v24h-32zM268 142h18l14 24h-32z" fill="${C.sky}"/><circle cx="220" cy="194" r="15" fill="#3b3552"/><circle cx="304" cy="194" r="15" fill="#3b3552"/>`, say: t('Paid. Accidents are covered from the first day.', 'भुगतान होता है। दुर्घटना पहले दिन से शामिल है।', 'पैसा मिलता है। हादसा पहले दिन से कवर है।', 'Paisa milta hai. Haadsa pehle din se cover hai.') },
    { t: t('Suicide in the first 12 months', 'पहले 12 महीनों में आत्महत्या', 'पहले 12 महीनों में आत्महत्या', 'Pehle 12 mahinon mein aatmahatya'), ok: false, icon: paper(204, 62, 116, 148, `<text x="58" y="96" ${words} style="font-size:44px">12</text><path d="M22 34h50M22 124h72" stroke-width="5"/>`), say: t('The full cover is not paid. The family gets at least 80% of the premiums back. After 12 months the cover is paid.', 'पूरी बीमा राशि नहीं मिलती। परिवार को कम से कम 80% प्रीमियम वापस मिलता है। 12 महीने बाद बीमा राशि मिलती है।', 'पूरा कवर नहीं मिलता। घरवालों को कम से कम 80% प्रीमियम वापस मिलता है। 12 महीने बाद कवर मिलता है।', 'Poora cover nahi milta. Gharwalon ko kam se kam 80% premium wapas milta hai. 12 mahine baad cover milta hai.') },
    { t: t('Smoking was hidden, year 2', 'धूम्रपान छिपाया था, दूसरा वर्ष', 'सिगरेट छुपाई थी, दूसरा साल', 'Cigarette chhupayi thi, doosra saal'), ok: false, icon: `<rect x="196" y="140" width="96" height="22" fill="#fff"/><rect x="292" y="140" width="38" height="22" fill="${C.orange}"/><path d="M200 124q14-20 0-40M224 124q14-20 0-40" fill="none" stroke="#8a8fa3" stroke-width="5"/>`, say: t('The company can refuse. Inside 3 years it may check what was hidden.', 'कंपनी मना कर सकती है। 3 वर्ष के भीतर वह छिपाई गई बात जाँच सकती है।', 'कंपनी मना कर सकती है। 3 साल के अंदर वो छुपाई हुई बात चेक कर सकती है।', 'Company mana kar sakti hai. 3 saal ke andar wo chhupayi hui baat check kar sakti hai.') },
    { t: t('Premium was not paid', 'प्रीमियम नहीं दिया गया', 'प्रीमियम नहीं भरा था', 'Premium nahi bhara tha'), ok: false, icon: `<circle cx="262" cy="136" r="54" fill="${C.sun}"/><path d="M244 112h38M244 126h38M244 112c34 0 34 28 0 28l28 26" fill="none" stroke-width="6"/><path d="M210 188l104-104" stroke="${C.red}" stroke-width="10"/>`, say: t('Not paid. The policy had stopped before the death.', 'भुगतान नहीं होता। मृत्यु से पहले ही पॉलिसी बंद हो चुकी थी।', 'पैसा नहीं मिलता। मौत से पहले ही पॉलिसी बंद हो चुकी थी।', 'Paisa nahi milta. Maut se pehle hi policy band ho chuki thi.') },
  ], `${maa(74, 252, 1.05)}${kid(128)}`);

/** 12. The claim */
const claim: Visual = {
  alt: t('The company has a fixed number of days to pay the family.', 'परिवार को भुगतान करने के लिए कंपनी के पास निश्चित दिन हैं।', 'घरवालों को पैसा देने के लिए कंपनी के पास गिने हुए दिन हैं।', 'Gharwalon ko paisa dene ke liye company ke paas gine hue din hain.'),
  state: { d: 10, i: 0 },
  controls: [
    { kind: 'slider', key: 'd', label: t('Days since the company was told', 'कंपनी को सूचना देने के बाद के दिन', 'कंपनी को बताए कितने दिन हुए', 'Company ko bataye kitne din hue'), min: 0, max: 60, step: 5, show: (v) => same(String(v)) },
    { kind: 'choice', key: 'i', label: t('Does the company want to investigate?', 'क्या कंपनी जाँच करना चाहती है?', 'कंपनी जाँच करना चाहती है?', 'Company jaanch karna chahti hai?'), options: [{ v: 0, t: t('No', 'नहीं', 'नहीं', 'Nahi') }, { v: 1, t: t('Yes', 'हाँ', 'हाँ', 'Haan') }] },
  ],
  scene: wrap(`${office(62, 224, 1.2)}${maa(410, 252)}${kid(466)}<path d="M120 190h236" stroke-width="10" stroke="#c9cdd8"/><g data-p="due"><path d="M120 190v-58" stroke-width="4"/><path d="M120 132h46l-12 14 12 14h-46z" fill="${C.leaf}"/></g><g data-p="bg">${bag(120, 184, 'b2', 0.72)}</g><g transform="translate(200 24)"><rect width="110" height="84" rx="8" fill="#fff"/><path d="M0 20h110" /><text x="55" y="68" ${words} data-p="n" style="font-size:40px"></text></g>`),
  paint: (p, s) => { const at = (d: number) => (d / 60) * 236; move(p('due'), at(claimDays(!!s.i))); move(p('bg'), at(Math.min(s.d!, 60))); text(p('n'), String(s.d)); },
  out: (s) => { const n = claimDays(!!s.i); return s.d! <= n
    ? { say: t(`The company has ${n} days from the day you tell it.`, `सूचना के दिन से कंपनी के पास ${n} दिन हैं।`, `जिस दिन बताया, उस दिन से कंपनी के पास ${n} दिन हैं।`, `Jis din bataya, us din se company ke paas ${n} din hain.`) }
    : { bad: true, say: t(`Too late: the limit was ${n} days. Now the company must add interest on its own, without being asked.`, `देर हो गई: सीमा ${n} दिन थी। अब कंपनी को बिना माँगे, स्वयं ब्याज जोड़ना होगा।`, `लेट हो गया: लिमिट ${n} दिन थी। अब कंपनी को बिना माँगे, खुद ब्याज जोड़ना पड़ेगा।`, `Late ho gaya: limit ${n} din thi. Ab company ko bina maange, khud byaaj jodna padega.`) }; },
  demo: [{ d: 0, i: 0 }, { d: 15, i: 0 }, { d: 20, i: 0 }, { d: 20, i: 1 }, { d: 50, i: 1 }],
};

export const LIFE_VISUALS: Record<string, Visual> = { lPlan: plan, lWho: who, lCover: cover, lAge: agePrice, lTill: tillWhen, lNominee: nominee, lTruth: truth, lThree: three, lMedical: medical, lMissed: missed, lNotPaid: notPaid, lClaim: claim };
