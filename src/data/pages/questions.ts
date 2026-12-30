import type { T4 } from '../schema';
const t = (...x: [string, string, string, string]): T4 => x;
/** Which lesson questions go on the sheet. The first group is always on. */
export interface Group { k: string; n: T4; ids: string[] }
export const GROUPS: Group[] = [
  { k: 'all', n: t('Everybody', 'सभी के लिए', 'सबके लिए', 'Sabke liye'), ids: ['sum-insured', 'room-rent', 'co-pay', 'waiting-period', 'before-after', 'network-hospital', 'not-covered', 'small-limits', 'health-check'] },
  { k: 'parents', n: t('Parents above 60', '60 से बड़े माता-पिता', '60 से ऊपर के मम्मी-पापा', '60 se upar ke mummy-papa'), ids: ['old-illness', 'premium', 'disclosure', 'day-care'] },
  { k: 'ill', n: t('Somebody has an old illness', 'किसी को पुरानी बीमारी है', 'किसी को पुरानी बीमारी है', 'Kisi ko purani bimari hai'), ids: ['old-illness', 'disclosure', 'opd'] },
  { k: 'baby', n: t('Planning a baby', 'शिशु की योजना', 'बच्चे की प्लानिंग', 'Bacche ki planning'), ids: ['maternity', 'floater'] },
  { k: 'office', n: t('I have office cover', 'कार्यालय का कवर है', 'ऑफिस का कवर है', 'Office ka cover hai'), ids: ['office-or-own', 'deductible', 'super-top-up'] },
  { k: 'have', n: t('I already have a policy', 'पहले से पॉलिसी है', 'पहले से पॉलिसी है', 'Pehle se policy hai'), ids: ['bonus', 'refill', 'grace-period', 'moving-company'] },
];
/** The same for term life insurance. */
export const LGROUPS: Group[] = [
  { k: 'all', n: t('Everybody', 'सभी के लिए', 'सबके लिए', 'Sabke liye'), ids: ['life-cover', 'till-when', 'tell-truth', 'medical-test', 'not-paid', 'nominee', 'missed-payment', 'claim-records', 'return-days'] },
  { k: 'kids', n: t('Small children at home', 'घर में छोटे बच्चे', 'घर में छोटे बच्चे हैं', 'Ghar mein chhote bachche hain'), ids: ['payout', 'premium-waiver', 'wife-protection'] },
  { k: 'loan', n: t('A home or business loan', 'गृह या व्यापारिक ऋण', 'होम या बिज़नेस लोन है', 'Home ya business loan hai'), ids: ['loan-cover', 'assignment', 'split-policies'] },
  { k: 'tob', n: t('Tobacco or an old illness', 'तंबाकू या पुरानी बीमारी', 'तंबाकू या पुरानी बीमारी', 'Tambaaku ya purani bimari'), ids: ['smoker-price', 'serious-illness'] },
  { k: 'office', n: t('I have office cover', 'कार्यालय का कवर है', 'ऑफिस का कवर है', 'Office ka cover hai'), ids: ['office-cover', 'how-much-allowed'] },
  { k: 'back', n: t('They offer money back or saving', 'पैसा वापसी या बचत का प्रस्ताव', 'पैसा वापस या सेविंग वाला प्लान बता रहे हैं', 'Paisa wapas ya saving wala plan bata rahe hain'), ids: ['return-premium', 'term-or-saving', 'smart-exit'] },
  { k: 'have', n: t('I already have a policy', 'पहले से पॉलिसी है', 'पहले से पॉलिसी है', 'Pehle se policy hai'), ids: ['three-years', 'revival', 'stop-early'] },
];
export const SHEET = {
  h: t('Questions for your agent', 'एजेंट से पूछने के प्रश्न', 'एजेंट से पूछने वाले सवाल', 'Agent se poochhne wale sawaal'),
  sub: t('A good agent will be happy to answer these. Ask for the answer in writing, with the page number in the policy.', 'अच्छा एजेंट इनका उत्तर ख़ुशी से देगा। उत्तर लिखित में माँगिए, पॉलिसी के पृष्ठ क्रमांक के साथ।', 'अच्छा एजेंट इनका जवाब खुशी से देगा। जवाब लिखकर मांगो, पॉलिसी के पेज नंबर के साथ।', 'Achha agent inka jawab khushi se dega. Jawab likhkar maango, policy ke page number ke saath.'),
  who: t('Who is the policy for? Pick all that fit.', 'पॉलिसी किसके लिए है? जो लागू हों, सब चुनिए।', 'पॉलिसी किसके लिए है? जो-जो फिट हो, सब चुनो।', 'Policy kiske liye hai? Jo-jo fit ho, sab chuno.'),
  pick: t('Take out a question by tapping its box.', 'किसी प्रश्न को हटाने के लिए उसके ख़ाने को छुइए।', 'कोई सवाल हटाना हो तो उसके डिब्बे पर टैप करो।', 'Koi sawaal hatana ho toh uske dibbe par tap karo.'),
  count: t('topics chosen', 'विषय चुने गए', 'टॉपिक चुने', 'topic chune'),
  print: t('Print', 'छापिए', 'प्रिंट करो', 'Print karo'), copy: t('Copy', 'कॉपी करें', 'कॉपी करो', 'Copy karo'), copied: t('Copied', 'कॉपी हो गया', 'कॉपी हो गया', 'Copy ho gaya'),
  answer: t('Answer and page number:', 'उत्तर और पृष्ठ क्रमांक:', 'जवाब और पेज नंबर:', 'Jawab aur page number:'),
  meta: t('Company, policy name, agent name, date:', 'कंपनी, पॉलिसी का नाम, एजेंट का नाम, तारीख़:', 'कंपनी, पॉलिसी का नाम, एजेंट का नाम, तारीख:', 'Company, policy ka naam, agent ka naam, taareekh:'),
};
