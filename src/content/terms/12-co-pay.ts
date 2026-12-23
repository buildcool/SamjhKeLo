import type { Term } from '../../data/schema';
export default {
  id: 'co-pay', level: 1, order: 12, visual: 'copay', checked: '2026-12-22',
  name: ['Co-pay', 'सह-भुगतान (को-पे)', 'को-पे', 'Co-pay'],
  line: ['A fixed percent of every covered bill that you pay yourself.', 'हर मान्य बिल का निश्चित प्रतिशत जो आप स्वयं देते हैं।', 'हर बिल का एक फिक्स हिस्सा, जो आप अपनी जेब से देते हैं।', 'Har bill ka ek fixed hissa, jo aap apni jeb se dete hain.'],
  story: [
    'You and a friend agree to share every tea bill. He pays 80 and you pay 20 out of every 100. It feels fine for tea. For a hospital bill, 20 out of every 100 is a big amount.',
    'आप और आपका मित्र चाय का हर बिल बाँटते हैं। हर 100 में से वह 80 देता है और आप 20। चाय के लिए यह ठीक है। अस्पताल के बिल में हर 100 में से 20 बड़ी राशि बन जाती है।',
    'आप और दोस्त चाय का हर बिल बांटते हैं। 100 में से वो 80 देता है, आप 20। चाय में ठीक लगता है। पर हॉस्पिटल के बिल में हर 100 पर 20 बहुत बड़ा अमाउंट बन जाता है।',
    'Aap aur dost chai ka har bill baantte hain. 100 mein se woh 80 deta hai, aap 20. Chai mein theek lagta hai. Par hospital ke bill mein har 100 par 20 bahut bada amount ban jaata hai.'],
  number: [
    'Co-pay 20%. Bill ₹5,00,000. The company pays ₹4,00,000 and you pay ₹1,00,000.',
    'सह-भुगतान 20%। बिल ₹5,00,000। कंपनी ₹4,00,000 देगी और आप ₹1,00,000।',
    'को-पे 20%। बिल ₹5,00,000। कंपनी देगी ₹4,00,000, आप देंगे ₹1,00,000।',
    'Co-pay 20%. Bill ₹5,00,000. Company degi ₹4,00,000, aap denge ₹1,00,000.'],
  clause: { text: 'Co-payment means a cost sharing requirement under a health insurance policy that provides that the policyholder/insured will bear a specified percentage of the admissible claims amount. A co-payment does not reduce the Sum Insured.', source: 'paperA',
    said: [
      'सह-भुगतान का अर्थ स्वास्थ्य बीमा पॉलिसी में ख़र्च बाँटने की वह शर्त है जिसमें पॉलिसीधारक या बीमित व्यक्ति मान्य दावा राशि का एक निश्चित प्रतिशत स्वयं देगा। सह-भुगतान से बीमा राशि कम नहीं होती।',
      'को-पे मतलब हेल्थ पॉलिसी में खर्चा बांटने की वो शर्त, जिसमें पास हुए क्लेम का एक फिक्स परसेंट पॉलिसी वाला खुद देगा। को-पे से सम इंश्योर्ड कम नहीं होता।',
      'Co-pay matlab health policy mein kharcha baantne ki woh shart, jisme paas hue claim ka ek fixed percent policy wala khud dega. Co-pay se sum insured kam nahi hota.'],
    plain: ['You carry a fixed percent of every claim. Your total cover stays the same.', 'हर दावे का निश्चित प्रतिशत आप देते हैं। कुल बीमा राशि वही रहती है।', 'हर क्लेम का फिक्स परसेंट आप देते हैं। आपका टोटल कवर उतना ही रहता है।', 'Har claim ka fixed percent aap dete hain. Aapka total cover utna hi rehta hai.'] },
  trap: [
    'Co-pay can be hidden behind a condition: only for older members, only in some cities, or only outside a hospital list. In one real policy it is 20% for people who first buy at 61 or older.',
    'सह-भुगतान किसी शर्त के पीछे छिपा हो सकता है: केवल बुज़ुर्गों के लिए, कुछ शहरों में, या सूची से बाहर के अस्पताल में। एक वास्तविक पॉलिसी में 61 या अधिक आयु में पहली बार लेने पर यह 20% है।',
    'को-पे किसी शर्त के पीछे छुपा हो सकता है: सिर्फ़ बुज़ुर्गों पर, कुछ शहरों में, या लिस्ट के बाहर वाले हॉस्पिटल में। एक असली पॉलिसी में 61 या ऊपर की उम्र में पहली बार लिया, तो 20% लगता है।',
    'Co-pay kisi shart ke peeche chhupa ho sakta hai: sirf buzurgon par, kuch shehron mein, ya list ke bahar wale hospital mein. Ek asli policy mein 61 ya upar ki umar mein pehli baar liya, toh 20% lagta hai.'],
  ask: [
    'Is there any co-pay in this policy? For which person, city or hospital does it apply? Can I remove it?',
    'क्या इस पॉलिसी में सह-भुगतान है? यह किस व्यक्ति, शहर या अस्पताल पर लागू है? क्या इसे हटाया जा सकता है?',
    'इस पॉलिसी में को-पे है क्या? किस पर लगता है, किस शहर या हॉस्पिटल में? इसे हटा सकते हैं क्या?',
    'Is policy mein co-pay hai kya? Kis par lagta hai, kis shehar ya hospital mein? Ise hata sakte hain kya?'],
  quiz: [
    { q: ['Your co-pay is 10% and the covered bill is ₹3,00,000. How much do you pay?', 'सह-भुगतान 10% है और मान्य बिल ₹3,00,000। आप कितना देंगे?', 'को-पे 10% है और बिल ₹3,00,000 का। आप कितना देंगे?', 'Co-pay 10% hai aur bill ₹3,00,000 ka. Aap kitna denge?'],
      a: [['₹3,000', '₹3,000', '₹3,000', '₹3,000'], ['₹30,000', '₹30,000', '₹30,000', '₹30,000'], ['₹2,70,000', '₹2,70,000', '₹2,70,000', '₹2,70,000']], right: 1,
      why: ['10% of 3,00,000 is 30,000.', '3,00,000 का 10% 30,000 है।', '3,00,000 का 10% हुआ 30,000।', '3,00,000 ka 10% hua 30,000.'] },
    { q: ['You have 20% co-pay and 3 claims this year. How many times do you pay the 20%?', '20% सह-भुगतान है और इस वर्ष 3 दावे हुए। 20% कितनी बार देना होगा?', '20% को-पे है और इस साल 3 क्लेम हुए। 20% कितनी बार देना पड़ेगा?', '20% co-pay hai aur is saal 3 claim hue. 20% kitni baar dena padega?'],
      a: [['Once', 'एक बार', 'एक बार', 'Ek baar'], ['3 times', '3 बार', '3 बार', '3 baar'], ['Never', 'कभी नहीं', 'कभी नहीं', 'Kabhi nahi']], right: 1,
      why: ['Co-pay is on every claim. That is why a small discount may not be worth it.', 'सह-भुगतान हर दावे पर लगता है। इसलिए छोटी छूट के लिए यह लाभकारी नहीं भी हो सकता।', 'को-पे हर क्लेम पर लगता है। इसलिए थोड़े से डिस्काउंट के चक्कर में ये महंगा पड़ सकता है।', 'Co-pay har claim par lagta hai. Isliye thode se discount ke chakkar mein ye mehnga pad sakta hai.'] },
  ],
} satisfies Term;
