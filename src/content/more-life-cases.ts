import type { T4 } from '../data/schema';
import type { MoreCase } from './more-cases';
const t = (...x: [string, string, string, string]): T4 => x;
/** Life insurance cases that stand only on the page with all cases. */
export const MORE_LIFE: MoreCase[] = [
  {
    id: 'thirteen-months', kind: 'proved', d: '2026', src: 'Samachar Jagat', who: 'company', go: 'hidden-fact', back: 990000,
    title: t('Died after 13 months: "He hid an illness"', '13 महीने बाद मृत्यु: "बीमारी छिपाई"', '13 महीने बाद मौत: "बीमारी छुपाई"', '13 mahine baad maut: "bimari chhupayi"'),
    text: t('Ghaziabad: a man died about 13 months after he took a life policy. The company said that he had hidden an illness. It could not prove that before the consumer commission, and had to pay the wife about ₹9.9 lakh. The company had said no in 2016.', 'ग़ाज़ियाबाद: जीवन पॉलिसी लेने के लगभग 13 महीने बाद एक व्यक्ति की मृत्यु हुई। कंपनी ने कहा कि उन्होंने बीमारी छिपाई थी। उपभोक्ता आयोग के सामने वह इसे सिद्ध नहीं कर सकी, और उसे पत्नी को लगभग ₹9.9 लाख देने पड़े। कंपनी ने 2016 में मना किया था।', 'गाज़ियाबाद: लाइफ पॉलिसी लेने के करीब 13 महीने बाद एक इंसान की मौत हुई। कंपनी ने कहा कि उन्होंने बीमारी छुपाई थी। कंज़्यूमर कोर्ट में वो इसे साबित नहीं कर पाई, और उसे पत्नी को करीब ₹9.9 लाख देने पड़े। कंपनी ने 2016 में मना किया था।', 'Ghaziabad: life policy lene ke kareeb 13 mahine baad ek insaan ki maut hui. Company ne kaha ki unhone bimari chhupayi thi. Consumer court mein woh ise saabit nahi kar payi, aur use patni ko kareeb ₹9.9 lakh dene pade. Company ne 2016 mein mana kiya tha.'),
  },
];
