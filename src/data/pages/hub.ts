import type { T4 } from '../schema';
import { LOCKED } from './locked';
const t = (...x: [string, string, string, string]): T4 => x;
/** Pages outside the lessons. visual = the picture on the card. trick = the picture of that trick instead. */
export interface Tool { href: string; visual: string; trick?: string; n: T4; d: T4 }
export const TAB = {
  try: t('Try', 'आज़माएँ', 'ट्राई करो', 'Try karo'), choose: t('Choose', 'चुनें', 'चुनो', 'Chuno'), safe: t('Stay safe', 'सुरक्षित रहें', 'सेफ रहो', 'Safe raho'),
};
export const TRY: Tool[] = [
  { href: 'try/bill/', visual: 'copay', n: t('Hospital bill machine', 'अस्पताल बिल मशीन', 'हॉस्पिटल बिल मशीन', 'Hospital bill machine'), d: t('Change the room, co-pay and cover. See who pays each rupee.', 'कमरा, को-पे और बीमा राशि बदलिए। देखिए हर रुपया कौन देता है।', 'रूम, को-पे और कवर बदलो। देखो हर रुपया कौन भरता है।', 'Room, co-pay aur cover badlo. Dekho har rupaya kaun bharta hai.') },
  { href: 'try/timeline/', visual: 'timeline', n: t('Hospital timeline', 'अस्पताल की समय रेखा', 'हॉस्पिटल की टाइमलाइन', 'Hospital ki timeline'), d: t('4 stories. See which bills count before, during and after hospital.', '4 कहानियाँ। देखिए अस्पताल से पहले, दौरान और बाद के कौन से बिल गिने जाते हैं।', '4 कहानियाँ। देखो हॉस्पिटल से पहले, अंदर और बाद के कौन से बिल का पैसा मिलता है।', '4 kahaniyan. Dekho hospital se pehle, andar aur baad ke kaun se bill ka paisa milta hai.') },
];
export const CHOOSE: Tool[] = [
  { href: 'choose/save/', visual: 'supertopup', n: t('Same cover, less money', 'वही कवर, कम पैसे', 'कवर वही, पैसे कम', 'Cover wahi, paise kam'), d: t('Real prices for 4 ages. Good ways to save, and savings that hurt later.', '4 आयु वर्गों के वास्तविक मूल्य। बचत के अच्छे तरीक़े, और वे बचतें जो बाद में भारी पड़ती हैं।', '4 उम्र के असली दाम। बचत के अच्छे तरीके, और वो बचत जो बाद में भारी पड़ती है।', '4 umar ke asli daam. Bachat ke achhe tareeke, aur woh bachat jo baad mein bhaari padti hai.') },
  { href: 'choose/questions/', visual: 'cashless', n: t('Question sheet for your agent', 'एजेंट के लिए प्रश्न पत्र', 'एजेंट के लिए सवालों की लिस्ट', 'Agent ke liye sawaalon ki list'), d: t('Tell us who the policy is for. Print the right questions or send them on WhatsApp.', 'बताइए पॉलिसी किसके लिए है। सही प्रश्न छापिए या व्हाट्सऐप पर भेजिए।', 'बताओ पॉलिसी किसके लिए है। सही सवाल प्रिंट करो या व्हाट्सऐप पर भेजो।', 'Batao policy kiske liye hai. Sahi sawaal print karo ya WhatsApp par bhejo.') },
  { href: 'policies/', visual: 'papers', n: LOCKED.h, d: LOCKED.why },
];
export const HUB = {
  tryT: t('Try it yourself', 'स्वयं आज़माकर देखिए', 'खुद करके देखो', 'Khud karke dekho'), trySub: t('Nothing here is real money. Change things and watch what happens.', 'यहाँ असली पैसा नहीं लगता। चीज़ें बदलिए और देखिए क्या होता है।', 'यहाँ असली पैसा नहीं लग रहा। चीज़ें बदलो और देखो क्या होता है।', 'Yahan asli paisa nahi lag raha. Cheezein badlo aur dekho kya hota hai.'),
  chooseT: t('Choose well', 'सोच-समझकर चुनिए', 'सोच-समझकर चुनो', 'Soch-samajhkar chuno'), chooseSub: t('We do not say which policy to buy. We help you compare and ask the right questions.', 'हम यह नहीं बताते कि कौन सी पॉलिसी लें। हम तुलना करने और सही प्रश्न पूछने में सहायता करते हैं।', 'हम ये नहीं बताते कि कौन सी पॉलिसी लो। हम कंपेयर करने और सही सवाल पूछने में मदद करते हैं।', 'Hum ye nahi batate ki kaun si policy lo. Hum compare karne aur sahi sawaal poochhne mein madad karte hain.'),
  xrT: t('X-ray your own policy', 'अपनी पॉलिसी का एक्स-रे', 'अपनी पॉलिसी का एक्स-रे करो', 'Apni policy ka X-ray karo'),
  more: t('More than words', 'शब्दों से आगे', 'शब्दों से आगे', 'Shabdon se aage'),
};
