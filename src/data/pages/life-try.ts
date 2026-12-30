import type { T4 } from '../schema';
import type { Tool } from './hub';
const t = (...x: [string, string, string, string]): T4 => x;
export const LTRY: Tool[] = [
  { href: 'life/try/cover/', visual: 'lCover', n: t('How much cover?', 'कितनी बीमा राशि?', 'कितने का कवर?', 'Kitne ka cover?'), d: t('Count with your own numbers: costs, loans, dreams, savings.', 'अपने आँकड़ों से गिनिए: ख़र्च, ऋण, सपने, बचत।', 'अपने नंबर से गिनो: खर्च, लोन, सपने, सेविंग।', 'Apne number se gino: kharch, loan, sapne, saving.') },
  { href: 'life/try/family/', visual: 'lPlan', n: t('The money tank', 'पैसों की टंकी', 'पैसों की टंकी', 'Paison ki tanki'), d: t('Year after year: how long does the money last when prices rise?', 'वर्ष दर वर्ष: महँगाई बढ़ने पर पैसा कितना चलता है?', 'साल दर साल: महंगाई बढ़े, तो पैसा कितना चलता है?', 'Saal dar saal: mehngaai badhe, toh paisa kitna chalta hai?') },
  { href: 'life/try/months/', visual: 'lMissed', n: t('Is the family covered today?', 'क्या आज परिवार सुरक्षित है?', 'आज घरवाले कवर में हैं?', 'Aaj gharwale cover mein hain?'), d: t('Move through 5 years. Miss a payment and see what happens.', '5 वर्ष में आगे बढ़िए। एक भुगतान छोड़िए और देखिए क्या होता है।', '5 साल में आगे-पीछे जाओ। एक पेमेंट छोड़ो और देखो क्या होता है।', '5 saal mein aage-peeche jao. Ek payment chhodo aur dekho kya hota hai.') },
];
export const LT = { h: t('Try it yourself: term life', 'स्वयं आज़माइए: टर्म जीवन बीमा', 'खुद करके देखो: टर्म लाइफ', 'Khud karke dekho: term life') };

/** How much cover */
export const COVER = {
  h: t('How much cover does your family need?', 'आपके परिवार को कितनी बीमा राशि चाहिए?', 'आपके घर को कितने का कवर चाहिए?', 'Aapke ghar ko kitne ka cover chahiye?'),
  sub: t('Move the 6 sliders to your own numbers. They stay on this device.', '6 स्लाइडर अपने आँकड़ों पर ले जाइए। वे इसी डिवाइस पर रहते हैं।', '6 स्लाइडर अपने नंबर पर ले जाओ। ये इसी फोन में रहते हैं।', '6 slider apne number par le jao. Ye isi phone mein rehte hain.'),
  start: t('Start with a family like yours', 'अपने जैसे परिवार से शुरू कीजिए', 'अपने जैसे घर से शुरू करो', 'Apne jaise ghar se shuru karo'),
  f: [
    { k: 'month', t: t('The family spends in a month', 'परिवार का मासिक ख़र्च', 'घर का महीने का खर्च', 'Ghar ka mahine ka kharch'), min: 10000, max: 200000, step: 5000, v: 40000 },
    { k: 'years', t: t('Years until they can live without this income', 'कितने वर्ष तक उन्हें यह आय चाहिए', 'कितने साल तक उन्हें ये कमाई चाहिए', 'Kitne saal tak unhe ye kamaai chahiye'), min: 1, max: 35, step: 1, v: 20 },
    { k: 'loan', t: t('All loans that are left', 'सभी शेष ऋण', 'सारे बचे हुए लोन', 'Saare bache hue loan'), min: 0, max: 20000000, step: 250000, v: 3000000 },
    { k: 'goals', t: t('Big dreams: studies, wedding', 'बड़े सपने: पढ़ाई, विवाह', 'बड़े सपने: पढ़ाई, शादी', 'Bade sapne: padhaai, shaadi'), min: 0, max: 10000000, step: 250000, v: 2000000 },
    { k: 'savings', t: t('Savings the family can use', 'बचत जो परिवार उपयोग कर सके', 'सेविंग जो घरवाले निकाल सकें', 'Saving jo gharwale nikaal sakein'), min: 0, max: 20000000, step: 250000, v: 1000000 },
    { k: 'cover', t: t('Life cover you already have', 'पहले से मौजूद जीवन बीमा', 'लाइफ कवर जो पहले से है', 'Life cover jo pehle se hai'), min: 0, max: 20000000, step: 250000, v: 0 },
  ],
  who: [
    { n: t('Couple, small child, home loan', 'दंपति, छोटा बच्चा, गृह ऋण', 'पति-पत्नी, छोटा बच्चा, होम लोन', 'Pati-patni, chhota bachcha, home loan'), v: [40000, 20, 3000000, 2000000, 1000000, 0] },
    { n: t('One child caring for parents', 'माता-पिता को संभालने वाली संतान', 'बेटा या बेटी जो मम्मी-पापा को संभालते हैं', 'Beta ya beti jo mummy-papa ko sambhaalte hain'), v: [25000, 15, 0, 0, 500000, 0] },
    { n: t('Children nearly grown up', 'बच्चे लगभग बड़े हो गए', 'बच्चे लगभग बड़े हो गए', 'Bachche lagbhag bade ho gaye'), v: [50000, 8, 1000000, 1500000, 4000000, 1000000] },
  ],
  need: t('The family needs', 'परिवार की आवश्यकता', 'घर को चाहिए', 'Ghar ko chahiye'), have: t('Already there', 'पहले से है', 'पहले से है', 'Pehle se hai'),
  gap: t('Cover still missing (rounded up)', 'शेष बीमा राशि (ऊपर की ओर पूर्णांक)', 'कितना कवर कम है (थोड़ा ऊपर गोल किया)', 'Kitna cover kam hai (thoda upar gol kiya)'),
  rows: [t('Living costs', 'जीवन-यापन का ख़र्च', 'घर का खर्च', 'Ghar ka kharch'), t('Loans', 'ऋण', 'लोन', 'Loan'), t('Dreams', 'सपने', 'सपने', 'Sapne')],
  none: t('With these numbers the family has enough. You may not need more life cover now.', 'इन आँकड़ों के अनुसार परिवार के पास पर्याप्त है। अभी और जीवन बीमा शायद आवश्यक नहीं।', 'इन नंबर के हिसाब से घर के पास काफी है। अभी और लाइफ कवर की शायद ज़रूरत नहीं।', 'In number ke hisaab se ghar ke paas kaafi hai. Abhi aur life cover ki shayad zaroorat nahi.'),
  note: t('This is a simple sum, not advice. It assumes that the money earns about as much as prices rise. A company may agree to less, because it looks at your income and health.', 'यह एक सरल गणना है, सलाह नहीं। यह मानती है कि पैसे पर उतना ही लाभ मिलेगा जितनी महँगाई बढ़ेगी। कंपनी कम पर भी मान सकती है, क्योंकि वह आपकी आय और स्वास्थ्य देखती है।', 'ये सीधा-सादा हिसाब है, सलाह नहीं। ये मानता है कि पैसा उतना ही बढ़ेगा जितनी महंगाई बढ़ेगी। कंपनी इससे कम भी दे सकती है, क्योंकि वो आपकी कमाई और सेहत देखती है।', 'Ye seedha-saada hisaab hai, salaah nahi. Ye maanta hai ki paisa utna hi badhega jitni mehngaai badhegi. Company isse kam bhi de sakti hai, kyunki wo aapki kamaai aur sehat dekhti hai.'),
  next: t('See how long this money lasts', 'देखिए यह पैसा कितने समय चलेगा', 'देखो ये पैसा कितने साल चलेगा', 'Dekho ye paisa kitne saal chalega'),
};

/** The tank */
export const TANK = {
  h: t('The money tank', 'पैसों की टंकी', 'पैसों की टंकी', 'Paison ki tanki'),
  sub: t('The cover is paid once. Each bar is one year. Watch how it empties.', 'बीमा राशि एक बार मिलती है। हर पट्टी एक वर्ष है। देखिए यह कैसे ख़ाली होती है।', 'कवर एक बार मिलता है। हर पट्टी एक साल है। देखो ये कैसे खाली होती है।', 'Cover ek baar milta hai. Har patti ek saal hai. Dekho ye kaise khaali hoti hai.'),
  cover: t('Life cover', 'जीवन बीमा राशि', 'लाइफ कवर', 'Life cover'), loan: t('Loan paid first', 'पहले चुकाया जाने वाला ऋण', 'लोन जो पहले चुकेगा', 'Loan jo pehle chukega'), year: t('The family uses in a year', 'परिवार का वार्षिक ख़र्च', 'घर का साल का खर्च', 'Ghar ka saal ka kharch'),
  rise: t('Prices rise in a year by', 'महँगाई प्रति वर्ष', 'साल की महंगाई', 'Saal ki mehngaai'),
  where: t('Where is the money kept?', 'पैसा कहाँ रखा है?', 'पैसा कहाँ रखा है?', 'Paisa kahan rakha hai?'),
  opt: [{ g: 0, t: t('At home (0%)', 'घर में (0%)', 'घर में (0%)', 'Ghar mein (0%)') }, { g: 3, t: t('Savings account (3%)', 'बचत खाता (3%)', 'सेविंग अकाउंट (3%)', 'Saving account (3%)') }, { g: 6, t: t('Fixed deposit (6%)', 'सावधि जमा (6%)', 'एफडी (6%)', 'FD (6%)') }],
  lasts: t('full years of money', 'पूरे वर्षों का पैसा', 'पूरे साल का पैसा', 'poore saal ka paisa'), max: t('years of money, or more', 'वर्ष या अधिक का पैसा', 'साल या ज़्यादा का पैसा', 'saal ya zyada ka paisa'),
  y0: t('Start', 'शुरू', 'शुरू', 'Shuru'),
  tip: t('Three things empty the tank fast: a big loan, rising prices, and money lying at home. The percentages are examples. Real rates change.', 'तीन बातें टंकी जल्दी ख़ाली करती हैं: बड़ा ऋण, बढ़ती महँगाई और घर में पड़ा पैसा। प्रतिशत उदाहरण हैं। वास्तविक दरें बदलती रहती हैं।', 'तीन चीज़ें टंकी जल्दी खाली करती हैं: बड़ा लोन, बढ़ती महंगाई और घर में पड़ा पैसा। परसेंट उदाहरण हैं। असली रेट बदलते रहते हैं।', 'Teen cheezein tanki jaldi khaali karti hain: bada loan, badhti mehngaai aur ghar mein pada paisa. Percent example hain. Asli rate badalte rehte hain.'),
  safe: t('After a death many people offer "schemes" to the family. Wait a few months before any big decision. A bank deposit is enough for the start.', 'मृत्यु के बाद कई लोग परिवार को "योजनाएँ" बताते हैं। बड़े निर्णय से पहले कुछ महीने रुकिए। शुरू में बैंक जमा पर्याप्त है।', 'मौत के बाद कई लोग घरवालों को "स्कीम" बताते हैं। बड़ा फैसला लेने से पहले कुछ महीने रुको। शुरू में बैंक की एफडी काफी है।', 'Maut ke baad kai log gharwalon ko "scheme" batate hain. Bada faisla lene se pehle kuch mahine ruko. Shuru mein bank ki FD kaafi hai.'),
};

/** Month by month */
export const MONTHS = {
  h: t('Is the family covered today?', 'क्या आज परिवार सुरक्षित है?', 'आज घरवाले कवर में हैं?', 'Aaj gharwale cover mein hain?'),
  sub: t('One policy, paid once a year. The next premium is due after 12 months. Choose a story and move the calendar.', 'एक पॉलिसी, वर्ष में एक बार भुगतान। अगला प्रीमियम 12 महीने बाद देय है। कहानी चुनिए और कैलेंडर आगे बढ़ाइए।', 'एक पॉलिसी, साल में एक बार पेमेंट। अगला प्रीमियम 12 महीने बाद भरना है। कहानी चुनो और कैलेंडर आगे बढ़ाओ।', 'Ek policy, saal mein ek baar payment. Agla premium 12 mahine baad bharna hai. Kahani chuno aur calendar aage badhao.'),
  way: t('What happened with the premium?', 'प्रीमियम का क्या हुआ?', 'प्रीमियम का क्या हुआ?', 'Premium ka kya hua?'),
  ways: [
    { k: 'paid', t: t('Always paid in time', 'सदा समय पर दिया', 'हमेशा टाइम पर भरा', 'Hamesha time par bhara') }, { k: 'late', t: t('Once 20 days late', 'एक बार 20 दिन की देरी', 'एक बार 20 दिन लेट', 'Ek baar 20 din late') },
    { k: 'restart', t: t('Stopped, restarted in month 18', 'बंद हुई, 18वें महीने में फिर चालू', 'बंद हुई, 18वें महीने में फिर चालू', 'Band hui, 18ve mahine mein phir chaalu') }, { k: 'never', t: t('Not paid again', 'फिर कभी नहीं दिया', 'फिर कभी नहीं भरा', 'Phir kabhi nahi bhara') },
  ],
  key: [{ s: 'ok', t: t('Covered, form is safe', 'सुरक्षित, फ़ॉर्म पक्का', 'कवर है, फॉर्म पक्का', 'Cover hai, form pakka') }, { s: 'check', t: t('Covered, form can be checked', 'सुरक्षित, फ़ॉर्म जाँचा जा सकता है', 'कवर है, फॉर्म चेक हो सकता है', 'Cover hai, form check ho sakta hai') }, { s: 'grace', t: t('Extra days', 'अतिरिक्त दिन', 'एक्स्ट्रा दिन', 'Extra din') }, { s: 'off', t: t('No cover', 'बीमा नहीं', 'कवर नहीं', 'Cover nahi') }],
  month: t('Month', 'महीना', 'महीना', 'Mahina'),
  yes: t('Covered', 'सुरक्षित', 'कवर है', 'Cover hai'), no: t('No cover', 'बीमा नहीं', 'कवर नहीं', 'Cover nahi'),
  why: {
    ok: t('If something happens now, the family gets the full cover. The 3 years are over, so the company cannot question the old form.', 'अभी कुछ हो जाए, तो परिवार को पूरी बीमा राशि मिलती है। 3 वर्ष पूरे हो चुके हैं, इसलिए कंपनी पुराने फ़ॉर्म पर प्रश्न नहीं उठा सकती।', 'अभी कुछ हुआ, तो घरवालों को पूरा कवर मिलेगा। 3 साल पूरे हो गए, तो कंपनी पुराने फॉर्म पर सवाल नहीं उठा सकती।', 'Abhi kuch hua, toh gharwalon ko poora cover milega. 3 saal poore ho gaye, toh company purane form par sawaal nahi utha sakti.'),
    check: t('If something happens now, the family is covered. But the company may still check every answer in the form. If all was true, there is nothing to fear.', 'अभी कुछ हो जाए, तो परिवार सुरक्षित है। पर कंपनी फ़ॉर्म का हर उत्तर अभी जाँच सकती है। यदि सब सच था, तो चिंता की बात नहीं।', 'अभी कुछ हुआ, तो घरवाले कवर में हैं। पर कंपनी फॉर्म का हर जवाब अभी चेक कर सकती है। सब सच था, तो डरने की बात नहीं।', 'Abhi kuch hua, toh gharwale cover mein hain. Par company form ka har jawaab abhi check kar sakti hai. Sab sach tha, toh darne ki baat nahi.'),
    grace: t('The premium is due. For 30 days the cover still runs. If something happens now, the family is paid, minus the open premium.', 'प्रीमियम देय है। 30 दिन तक बीमा चालू रहता है। अभी कुछ हो जाए, तो बकाया प्रीमियम काटकर भुगतान होता है।', 'प्रीमियम भरना बाकी है। 30 दिन तक कवर चालू रहता है। अभी कुछ हुआ, तो बाकी प्रीमियम काटकर पैसा मिलेगा।', 'Premium bharna baaki hai. 30 din tak cover chaalu rehta hai. Abhi kuch hua, toh baaki premium kaatkar paisa milega.'),
    off: t('The policy has stopped. If something happens now, the family gets nothing, although a premium was paid before.', 'पॉलिसी बंद है। अभी कुछ हो जाए, तो परिवार को कुछ नहीं मिलता, यद्यपि पहले प्रीमियम दिया गया था।', 'पॉलिसी बंद है। अभी कुछ हुआ, तो घरवालों को कुछ नहीं मिलेगा, चाहे पहले प्रीमियम भरा था।', 'Policy band hai. Abhi kuch hua, toh gharwalon ko kuch nahi milega, chahe pehle premium bhara tha.'),
  },
  firm: t('Months until nobody can question the form', 'फ़ॉर्म पर प्रश्न बंद होने में शेष महीने', 'कितने महीने बाद फॉर्म पर सवाल नहीं उठेगा', 'Kitne mahine baad form par sawaal nahi uthega'),
  again: t('The restart in month 18 started the 3 years again. So the rule helps this family only from month 54, not from month 36.', '18वें महीने में फिर चालू होने से 3 वर्ष फिर शुरू हुए। इसलिए नियम का लाभ 54वें महीने से मिलता है, 36वें से नहीं।', '18वें महीने में फिर चालू हुई, तो 3 साल फिर से शुरू हुए। तो इस नियम का फ़ायदा 54वें महीने से मिलेगा, 36वें से नहीं।', '18ve mahine mein phir chaalu hui, toh 3 saal phir se shuru hue. Toh is rule ka fayda 54ve mahine se milega, 36ve se nahi.'),
  play: t('Play 5 years', '5 वर्ष चलाएँ', '5 साल चलाओ', '5 saal chalao'),
  link: t('Read the lesson: missed payment', 'पाठ पढ़िए: भुगतान चूकना', 'लेसन पढ़ो: प्रीमियम छूट गया', 'Lesson padho: premium chhoot gaya'),
};
