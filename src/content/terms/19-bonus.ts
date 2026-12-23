import type { Term } from '../../data/schema';
export default {
  id: 'bonus', level: 2, order: 5, visual: 'bonus', checked: '2026-12-23', sources: ['irdai2024', 'paperB', 'paperC'],
  name: ['Yearly bonus: 10x, 50x, 100x', 'वार्षिक बोनस: 10x, 50x, 100x', 'हर साल का बोनस: 10x, 50x, 100x', 'Har saal ka bonus: 10x, 50x, 100x'],
  line: ['Extra cover that grows year by year without a higher premium for it, up to a fixed top.', 'अतिरिक्त बीमा राशि, जो बिना अलग प्रीमियम के वर्ष-दर-वर्ष बढ़ती है, एक निश्चित सीमा तक।', 'एक्स्ट्रा कवर, जो हर साल बढ़ता है और उसके अलग पैसे नहीं लगते, पर एक हद तक ही।', 'Extra cover, jo har saal badhta hai aur uske alag paise nahi lagte, par ek hadd tak hi.'],
  story: [
    'You plant a mango tree. The seller says, "It gives 100 mangoes!" True, but not in the first year. The big number on an insurance poster is the same. It is how tall the tree can get, not what you have on day one.',
    'आपने आम का पेड़ लगाया। बेचने वाला कहता है, "यह 100 आम देता है!" सही है, पर पहले वर्ष नहीं। बीमा के विज्ञापन की बड़ी संख्या भी ऐसी ही है। वह बताती है कि पेड़ कितना बढ़ सकता है, यह नहीं कि पहले दिन आपके पास क्या है।',
    'आपने आम का पेड़ लगाया। दुकानदार बोला, "100 आम देगा!" बात सही है, पर पहले साल नहीं। पोस्टर वाला बड़ा नंबर भी ऐसा ही है। वो बताता है कि पेड़ कितना बड़ा हो सकता है, ये नहीं कि पहले दिन आपके पास क्या है।',
    'Aapne aam ka ped lagaya. Dukaandaar bola, "100 aam dega!" Baat sahi hai, par pehle saal nahi. Poster wala bada number bhi aisa hi hai. Woh batata hai ki ped kitna bada ho sakta hai, ye nahi ki pehle din aapke paas kya hai.'],
  number: [
    'Take a cover of ₹10,00,000 and no claims. After 3 years, paper A gives ₹30,00,000 extra, paper B gives ₹10,00,000 and paper C gives ₹7,50,000. Paper A can reach ₹1,00,00,000 extra, but only after 10 claim-free years, and for the age and plan in its own example.',
    '₹10,00,000 की बीमा राशि लीजिए, बिना किसी दावे के। 3 वर्ष बाद दस्तावेज़ A ₹30,00,000 अतिरिक्त देता है, B ₹10,00,000 और C ₹7,50,000। दस्तावेज़ A ₹1,00,00,000 अतिरिक्त तक पहुँच सकता है, पर 10 बिना दावे वाले वर्षों के बाद, और अपने उदाहरण वाली आयु और प्लान में।',
    'मान लो कवर ₹10,00,000 का है और कोई क्लेम नहीं हुआ। 3 साल बाद पेपर A ₹30,00,000 एक्स्ट्रा देता है, पेपर B ₹10,00,000 और पेपर C ₹7,50,000। पेपर A ₹1,00,00,000 एक्स्ट्रा तक जा सकता है, पर 10 साल बिना क्लेम के बाद, और वो भी उसके उदाहरण वाली उम्र और प्लान में।',
    'Maan lo cover ₹10,00,000 ka hai aur koi claim nahi hua. 3 saal baad paper A ₹30,00,000 extra deta hai, paper B ₹10,00,000 aur paper C ₹7,50,000. Paper A ₹1,00,00,000 extra tak ja sakta hai, par 10 saal bina claim ke baad, aur woh bhi uske example wali umar aur plan mein.'],
  clause: { text: 'Unutilized Base Sum Insured carries forward. Maximum it will accumulate up to 10 times of the Base Sum Insured, based on variant chosen and your entry age into this plan.', source: 'paperA',
    said: [
      'बिना उपयोग हुई मूल बीमा राशि आगे जुड़ जाती है। यह अधिकतम मूल बीमा राशि के 10 गुना तक जमा होगी, जो चुने गए प्रकार और इस प्लान में आपकी प्रवेश आयु पर निर्भर है।',
      'जो बेस सम इंश्योर्ड यूज़ नहीं हुआ, वो आगे जुड़ जाता है। ज़्यादा से ज़्यादा बेस सम इंश्योर्ड के 10 गुना तक जमा होगा। कितना होगा, ये आपके चुने हुए प्लान और लेते टाइम की उम्र पर है।',
      'Jo base sum insured use nahi hua, woh aage jud jaata hai. Zyada se zyada base sum insured ke 10 guna tak jama hoga. Kitna hoga, ye aapke chune hue plan aur lete time ki umar par hai.'],
    plain: ['The big number is a ceiling. Your age and plan decide how high you can go.', 'बड़ी संख्या अधिकतम सीमा है। आप कहाँ तक पहुँचेंगे, यह आपकी आयु और प्लान तय करते हैं।', 'बड़ा नंबर बस ऊपर की हद है। आप कहाँ तक पहुँचेंगे, ये आपकी उम्र और प्लान पर है।', 'Bada number bas upar ki hadd hai. Aap kahan tak pahunchenge, ye aapki umar aur plan par hai.'] },
  trap: [
    'People buy a small basic cover because of a big bonus number. But a big illness can come in the first year, when there is no bonus. In paper C, a claim also brings the bonus down the next year, and the bonus does not raise your room rent limit. First choose a basic cover that is enough on day one.',
    'बड़े बोनस की संख्या देखकर लोग छोटी मूल बीमा राशि ले लेते हैं। पर बड़ी बीमारी पहले वर्ष भी आ सकती है, जब कोई बोनस नहीं होता। दस्तावेज़ C में दावा होने पर अगले वर्ष बोनस घटता है, और बोनस से कमरे के किराए की सीमा नहीं बढ़ती। पहले ऐसी मूल राशि चुनिए जो पहले दिन से पर्याप्त हो।',
    'बोनस का बड़ा नंबर देखकर लोग बेसिक कवर छोटा ले लेते हैं। पर बड़ी बीमारी पहले साल भी आ सकती है, जब बोनस ज़ीरो होता है। पेपर C में क्लेम किया तो अगले साल बोनस घटता भी है, और बोनस से रूम रेंट की लिमिट नहीं बढ़ती। पहले ऐसा बेसिक कवर लो जो पहले दिन से काफी हो।',
    'Bonus ka bada number dekhkar log basic cover chhota le lete hain. Par badi bimari pehle saal bhi aa sakti hai, jab bonus zero hota hai. Paper C mein claim kiya toh agle saal bonus ghatta bhi hai, aur bonus se room rent ki limit nahi badhti. Pehle aisa basic cover lo jo pehle din se kaafi ho.'],
  ask: [
    'How much bonus is added each year? What is the top, and in how many years at my age? What happens to it after a claim?',
    'हर वर्ष कितना बोनस जुड़ता है? अधिकतम कितना है, और मेरी आयु में कितने वर्षों में? दावा करने पर उसका क्या होता है?',
    'हर साल कितना बोनस जुड़ता है? ज़्यादा से ज़्यादा कितना, और मेरी उम्र में कितने साल में? क्लेम किया तो बोनस का क्या होगा?',
    'Har saal kitna bonus judta hai? Zyada se zyada kitna, aur meri umar mein kitne saal mein? Claim kiya toh bonus ka kya hoga?'],
  quiz: [
    { q: ['The bonus is 50% a year with a top of 100%. Your cover is ₹5,00,000. What is the bonus after 6 years?', 'बोनस प्रति वर्ष 50% है, अधिकतम 100%। बीमा राशि ₹5,00,000 है। 6 वर्ष बाद बोनस कितना होगा?', 'बोनस हर साल 50% है, हद 100%। कवर ₹5,00,000 का है। 6 साल बाद बोनस कितना?', 'Bonus har saal 50% hai, hadd 100%. Cover ₹5,00,000 ka hai. 6 saal baad bonus kitna?'],
      a: [['₹15,00,000', '₹15,00,000', '₹15,00,000', '₹15,00,000'], ['₹5,00,000', '₹5,00,000', '₹5,00,000', '₹5,00,000'], ['₹2,50,000', '₹2,50,000', '₹2,50,000', '₹2,50,000']], right: 1,
      why: ['It reached 100% in 2 years and stopped there.', 'यह 2 वर्ष में 100% पर पहुँचकर रुक गया।', '2 साल में 100% हो गया और वहीं रुक गया।', '2 saal mein 100% ho gaya aur wahin ruk gaya.'] },
    { q: ['A poster says "up to 10x cover". What do you have on day one?', 'विज्ञापन कहता है "10x तक कवर"। पहले दिन आपके पास क्या है?', 'पोस्टर पर लिखा है "10x तक कवर"। पहले दिन आपके पास क्या है?', 'Poster par likha hai "10x tak cover". Pehle din aapke paas kya hai?'],
      a: [['Only the basic cover you bought', 'केवल वही मूल बीमा राशि जो आपने ली', 'बस वही बेसिक कवर जो आपने लिया', 'Bas wahi basic cover jo aapne liya'], ['10 times the cover', '10 गुना बीमा राशि', '10 गुना कवर', '10 guna cover'], ['Half of it', 'उसका आधा', 'उसका आधा', 'Uska aadha']], right: 0,
      why: ['The words "up to" matter. The bonus grows only as the years pass.', '"तक" शब्द महत्वपूर्ण है। बोनस वर्षों के साथ ही बढ़ता है।', '"तक" वाला शब्द ध्यान से देखो। बोनस सालों के साथ ही बढ़ता है।', '"Tak" wala shabd dhyaan se dekho. Bonus saalon ke saath hi badhta hai.'] },
  ],
} satisfies Term;
