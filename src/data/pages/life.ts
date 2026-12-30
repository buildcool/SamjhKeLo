import type { T4 } from '../schema';
const t = (...x: [string, string, string, string]): T4 => x;
/** The two subjects of the site. */
export const AREA = { health: t('Health', 'स्वास्थ्य', 'हेल्थ', 'Health'), life: t('Term life', 'टर्म जीवन बीमा', 'टर्म लाइफ', 'Term life') };
/** Parts of the term life section that are ready. The others are not in the menu yet. */
export const LIFE_TABS: readonly string[] = ['learn', 'try', 'choose', 'safe', 'practice'];
export const LH = {
  h: t('If I am not there tomorrow, who pays?', 'यदि कल मैं न रहूँ, तो ख़र्च कौन देगा?', 'कल मैं न रहूँ, तो घर कौन चलाएगा?', 'Kal main na rahoon, toh ghar kaun chalayega?'),
  p: t('Term life insurance in plain words, with pictures you can move and lines from real policy papers. We do not sell anything.', 'टर्म जीवन बीमा सरल शब्दों में, चलने वाले चित्रों और असली पॉलिसी की पंक्तियों के साथ। हम कुछ बेचते नहीं।', 'टर्म लाइफ इंश्योरेंस आसान भाषा में, हिलने वाली पिक्चर और असली पॉलिसी की लाइनों के साथ। हम कुछ बेचते नहीं।', 'Term life insurance aasaan bhasha mein, hilne wali picture aur asli policy ki lines ke saath. Hum kuch bechte nahi.'),
  try: t('Move the slider. How long does the money last?', 'स्लाइडर हिलाइए। पैसा कितने समय चलेगा?', 'स्लाइडर हिलाओ। पैसा कितने साल चलेगा?', 'Slider hilao. Paisa kitne saal chalega?'),
  must: t('12 things you must understand first', 'सबसे पहले समझने योग्य 12 बातें', '12 बातें जो सबसे पहले समझनी हैं', '12 baatein jo sabse pehle samajhni hain'),
  guide: t('Guide book: term life', 'मार्गदर्शिका: टर्म जीवन बीमा', 'गाइड बुक: टर्म लाइफ', 'Guide book: term life'),
  guideSub: t('Finish the first level before you talk to anyone about buying.', 'ख़रीदने की बात करने से पहले पहला स्तर पूरा कीजिए।', 'लेने की बात करने से पहले पहला लेवल पूरा करो।', 'Lene ki baat karne se pehle pehla level poora karo.'),
  practice: t('Practice test: term life', 'अभ्यास परीक्षा: टर्म जीवन बीमा', 'प्रैक्टिस टेस्ट: टर्म लाइफ', 'Practice test: term life'),
};
