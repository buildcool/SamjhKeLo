import type { Term } from '../../data/schema';
export default {
  id: 'money-ratio', level: 3, order: 2, visual: 'moneyRate', checked: '2026-12-23',
  name: ['Incurred claim ratio', 'इन्कर्ड क्लेम रेश्यो', 'इन्कर्ड क्लेम रेश्यो', 'Incurred claim ratio'],
  line: ['From every ₹100 of premium collected, how much went back to people as claims.', 'प्रीमियम के हर ₹100 में से कितना दावों के रूप में लोगों को लौटा।', 'प्रीमियम के हर ₹100 में से कितना क्लेम बनकर लोगों के पास वापस गया।', 'Premium ke har ₹100 mein se kitna claim bankar logon ke paas wapas gaya.'],
  story: [
    'A housing society collects ₹100 from each flat for repairs. If only ₹30 is spent on repairs, you ask questions. If ₹120 is spent, the society will soon raise the fee. A healthy number is in between.',
    'एक सोसायटी मरम्मत के लिए हर फ़्लैट से ₹100 लेती है। केवल ₹30 मरम्मत पर लगे, तो आप प्रश्न करेंगे। ₹120 लगे, तो शुल्क जल्दी बढ़ेगा। सही संख्या बीच में है।',
    'सोसायटी रिपेयर के लिए हर फ्लैट से ₹100 लेती है। रिपेयर पर बस ₹30 लगे, तो आप सवाल करोगे। ₹120 लग गए, तो जल्दी चार्ज बढ़ेगा। ठीक नंबर बीच वाला है।',
    'Society repair ke liye har flat se ₹100 leti hai. Repair par bas ₹30 lage, toh aap sawaal karoge. ₹120 lag gaye, toh jaldi charge badhega. Theek number beech wala hai.'],
  number: [
    'Example: a company collects ₹100 crore and pays ₹70 crore in claims. The ratio is 70%. The other ₹30 crore pays for staff, agents and profit.',
    'उदाहरण: कंपनी ₹100 करोड़ लेती है और ₹70 करोड़ दावों में देती है। अनुपात 70% है। शेष ₹30 करोड़ कर्मचारी, एजेंट और लाभ के लिए है।',
    'मान लो कंपनी ने ₹100 करोड़ लिए और ₹70 करोड़ क्लेम में दिए। रेश्यो हुआ 70%। बाकी ₹30 करोड़ स्टाफ, एजेंट और मुनाफे में गया।',
    'Maan lo company ne ₹100 crore liye aur ₹70 crore claim mein diye. Ratio hua 70%. Baaki ₹30 crore staff, agent aur munaafe mein gaya.'],
  clause: { text: 'Loss ratio: Incurred claims/ Premium', source: 'irdai2024',
    said: ['हानि अनुपात: हुए दावों की राशि ÷ प्रीमियम', 'लॉस रेश्यो: क्लेम का टोटल पैसा ÷ प्रीमियम', 'Loss ratio: claim ka total paisa ÷ premium'],
    plain: ['Divide the claims by the premium. "Loss ratio" and "incurred claim ratio" are two names for the same idea.', 'दावों की राशि को प्रीमियम से भाग दीजिए। "लॉस रेश्यो" और "इन्कर्ड क्लेम रेश्यो" एक ही विचार के दो नाम हैं।', 'क्लेम के पैसे को प्रीमियम से भाग दो। "लॉस रेश्यो" और "इन्कर्ड क्लेम रेश्यो" एक ही चीज़ के दो नाम हैं।', 'Claim ke paise ko premium se bhaag do. "Loss ratio" aur "incurred claim ratio" ek hi cheez ke do naam hain.'] },
  trap: [
    'Higher is not always better. A very high number is nice for this year\'s claims, but the price can jump next year. Also, a company with many office policies often shows a high number that says little about family policies.',
    'अधिक होना सदा बेहतर नहीं। बहुत ऊँची संख्या इस वर्ष के दावों के लिए अच्छी है, पर अगले वर्ष मूल्य बढ़ सकता है। जिस कंपनी में कार्यालय पॉलिसियाँ अधिक हों, उसकी ऊँची संख्या परिवार वाली पॉलिसी के बारे में कम बताती है।',
    'ज़्यादा मतलब हमेशा अच्छा नहीं। बहुत ऊँचा नंबर इस साल के क्लेम के लिए बढ़िया है, पर अगले साल दाम बढ़ सकता है। जिस कंपनी में ऑफिस वाली पॉलिसी ज़्यादा हों, उसका बड़ा नंबर फैमिली पॉलिसी के बारे में कम बताता है।',
    'Zyada matlab hamesha achha nahi. Bahut ooncha number is saal ke claim ke liye badhiya hai, par agle saal daam badh sakta hai. Jis company mein office wali policy zyada hon, uska bada number family policy ke baare mein kam batata hai.'],
  ask: [
    'What was this ratio in the last 3 years, only for family policies? How much did the price of this policy rise in those years?',
    'पिछले 3 वर्षों में, केवल पारिवारिक पॉलिसियों का यह अनुपात क्या था? उन वर्षों में इस पॉलिसी का मूल्य कितना बढ़ा?',
    'पिछले 3 साल में, सिर्फ फैमिली पॉलिसी का ये रेश्यो कितना था? उतने साल में इस पॉलिसी का दाम कितना बढ़ा?',
    'Pichhle 3 saal mein, sirf family policy ka ye ratio kitna tha? Utne saal mein is policy ka daam kitna badha?'],
  quiz: [
    { q: ['A company collects ₹200 crore and pays ₹150 crore in claims. What is the ratio?', 'कंपनी ₹200 करोड़ लेती है और ₹150 करोड़ दावों में देती है। अनुपात क्या है?', 'कंपनी ने ₹200 करोड़ लिए और ₹150 करोड़ क्लेम में दिए। रेश्यो कितना?', 'Company ne ₹200 crore liye aur ₹150 crore claim mein diye. Ratio kitna?'],
      a: [['50%', '50%', '50%', '50%'], ['75%', '75%', '75%', '75%'], ['150%', '150%', '150%', '150%']], right: 1,
      why: ['150 divided by 200 is 75%.', '150 को 200 से भाग देने पर 75%।', '150 को 200 से भाग दो, 75% आया।', '150 ko 200 se bhaag do, 75% aaya.'] },
    { q: ['The ratio is 115%. What may happen next?', 'अनुपात 115% है। आगे क्या हो सकता है?', 'रेश्यो 115% है। आगे क्या हो सकता है?', 'Ratio 115% hai. Aage kya ho sakta hai?'],
      a: [['The price may rise', 'मूल्य बढ़ सकता है', 'दाम बढ़ सकता है', 'Daam badh sakta hai'], ['The policy becomes free', 'पॉलिसी मुफ़्त हो जाएगी', 'पॉलिसी फ्री हो जाएगी', 'Policy free ho jayegi']], right: 0,
      why: ['The company pays more than it collects. That cannot go on for long.', 'कंपनी लेने से अधिक दे रही है। यह लंबे समय तक नहीं चल सकता।', 'कंपनी जितना ले रही है उससे ज़्यादा दे रही है। ये ज़्यादा दिन नहीं चल सकता।', 'Company jitna le rahi hai usse zyada de rahi hai. Ye zyada din nahi chal sakta.'] },
  ],
} satisfies Term;
