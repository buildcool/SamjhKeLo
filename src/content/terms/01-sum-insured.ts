import type { Term } from '../../data/schema';
export default {
  id: 'sum-insured', level: 1, order: 1, visual: 'tank', checked: '2026-12-22',
  name: ['Sum insured (SI)', 'बीमा राशि (SI)', 'सम इंश्योर्ड (SI)', 'Sum insured (SI)'],
  line: ['The most money your policy will pay in one year.', 'एक वर्ष में आपकी पॉलिसी अधिकतम जितनी राशि देगी।', 'एक साल में पॉलिसी ज़्यादा से ज़्यादा जितना पैसा देगी।', 'Ek saal mein policy zyada se zyada jitna paisa degi.'],
  story: [
    'Think of the water tank on your roof. In the morning it is full. Everybody uses water from it. When it is empty, you must buy water yourself. Sum insured is that tank, and hospital bills are the taps.',
    'अपनी छत की पानी की टंकी के बारे में सोचिए। सुबह वह भरी होती है। सब उसी से पानी लेते हैं। खाली हो जाने पर पानी स्वयं ख़रीदना पड़ता है। बीमा राशि वही टंकी है और अस्पताल के बिल उसके नल हैं।',
    'छत वाली पानी की टंकी सोचिए। सुबह फुल होती है। सब उसी से पानी लेते हैं। खाली हो गई, तो पानी अपने पैसे से मंगाना पड़ता है। सम इंश्योर्ड वही टंकी है, और हॉस्पिटल के बिल उसके नल हैं।',
    'Chhat wali paani ki tanki sochiye. Subah full hoti hai. Sab usi se paani lete hain. Khaali ho gayi, toh paani apne paise se mangana padta hai. Sum insured wahi tanki hai, aur hospital ke bill uske nal hain.'],
  number: [
    'Your cover is ₹5,00,000. In one year you have bills of ₹80,000, ₹2,50,000 and ₹3,00,000. Together that is ₹6,30,000. The company pays ₹5,00,000 and you pay ₹1,30,000.',
    'आपकी बीमा राशि ₹5,00,000 है। एक वर्ष में ₹80,000, ₹2,50,000 और ₹3,00,000 के बिल आए। कुल ₹6,30,000 हुए। कंपनी ₹5,00,000 देगी और आप ₹1,30,000 देंगे।',
    'आपका कवर ₹5,00,000 का है। एक साल में ₹80,000, ₹2,50,000 और ₹3,00,000 के बिल आ गए। टोटल ₹6,30,000। कंपनी ₹5,00,000 देगी, बाकी ₹1,30,000 आपकी जेब से।',
    'Aapka cover ₹5,00,000 ka hai. Ek saal mein ₹80,000, ₹2,50,000 aur ₹3,00,000 ke bill aa gaye. Total ₹6,30,000. Company ₹5,00,000 degi, baaki ₹1,30,000 aapki jeb se.'],
  clause: { text: 'Base Sum Insured means the coverage amount for which the premium is computed and charged for this policy.', source: 'paperA',
    said: [
      'मूल बीमा राशि का अर्थ वह बीमा राशि है जिसके आधार पर इस पॉलिसी का प्रीमियम गिना और लिया जाता है।',
      'बेस सम इंश्योर्ड मतलब कवर का वो अमाउंट, जिसके हिसाब से इस पॉलिसी का प्रीमियम निकाला और लिया जाता है।',
      'Base sum insured matlab cover ka woh amount, jiske hisaab se is policy ka premium nikala aur liya jaata hai.'],
    plain: ['The amount of cover you chose, and for which you pay.', 'वह बीमा राशि जिसे आपने चुना और जिसके लिए आप भुगतान करते हैं।', 'जितने कवर के आप पैसे भर रहे हैं, वही आपका सम इंश्योर्ड है।', 'Jitne cover ke aap paise bhar rahe hain, wahi aapka sum insured hai.'] },
  trap: [
    'Some policies have smaller limits inside, for example for one eye operation or for the room. Then you may not get the full amount even when the tank is full.',
    'कुछ पॉलिसियों के भीतर छोटी सीमाएँ होती हैं, जैसे आँख के ऑपरेशन या कमरे के लिए। तब टंकी भरी होने पर भी पूरी राशि नहीं मिलती।',
    'कुछ पॉलिसी के अंदर छोटी-छोटी लिमिट होती हैं, जैसे आँख के ऑपरेशन या रूम के लिए। तब टंकी फुल होने पर भी पूरा पैसा नहीं मिलता।',
    'Kuch policy ke andar chhoti chhoti limit hoti hain, jaise aankh ke operation ya room ke liye. Tab tanki full hone par bhi poora paisa nahi milta.'],
  ask: [
    'Is there any smaller limit inside my cover? Which illness or item has it?',
    'क्या मेरी बीमा राशि के भीतर कोई छोटी सीमा है? वह किस बीमारी या ख़र्च पर है?',
    'मेरे कवर के अंदर कोई छोटी लिमिट है क्या? किस बीमारी या खर्चे पर है?',
    'Mere cover ke andar koi chhoti limit hai kya? Kis bimari ya kharche par hai?'],
  quiz: [
    { q: ['Your cover is ₹5 lakh. You already used ₹4 lakh this year. A new bill of ₹2 lakh comes. How much can the company pay?', 'आपकी बीमा राशि ₹5 लाख है। इस वर्ष ₹4 लाख उपयोग हो चुके हैं। अब ₹2 लाख का नया बिल आया। कंपनी कितना दे सकती है?', 'आपका कवर ₹5 लाख का है। इस साल ₹4 लाख यूज़ हो गए। अब ₹2 लाख का नया बिल आया। कंपनी कितना देगी?', 'Aapka cover ₹5 lakh ka hai. Is saal ₹4 lakh use ho gaye. Ab ₹2 lakh ka naya bill aaya. Company kitna degi?'],
      a: [['₹2 lakh', '₹2 लाख', '₹2 लाख', '₹2 lakh'], ['₹1 lakh', '₹1 लाख', '₹1 लाख', '₹1 lakh'], ['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi']], right: 1,
      why: ['Only ₹1 lakh is left in the tank for this year.', 'इस वर्ष के लिए टंकी में केवल ₹1 लाख शेष है।', 'इस साल की टंकी में बस ₹1 लाख बचा है।', 'Is saal ki tanki mein bas ₹1 lakh bacha hai.'] },
    { q: ['When does the tank fill up again?', 'टंकी फिर से कब भरती है?', 'टंकी दोबारा कब भरती है?', 'Tanki dobara kab bharti hai?'],
      a: [['Every month', 'हर महीने', 'हर महीने', 'Har mahine'], ['When the next policy year starts', 'अगला पॉलिसी वर्ष शुरू होने पर', 'पॉलिसी का अगला साल शुरू होने पर', 'Policy ka agla saal shuru hone par'], ['After every claim', 'हर दावे के बाद', 'हर क्लेम के बाद', 'Har claim ke baad']], right: 1,
      why: ['Sum insured is for one policy year. Some policies also refill once during the year. That is a separate feature called restoration.', 'बीमा राशि एक पॉलिसी वर्ष के लिए होती है। कुछ पॉलिसियाँ वर्ष के बीच में भी इसे भर देती हैं। उस अलग सुविधा को रिस्टोरेशन कहते हैं।', 'सम इंश्योर्ड एक पॉलिसी साल के लिए होता है। कुछ पॉलिसी साल के बीच में भी टंकी भर देती हैं। वो अलग फीचर है, नाम है रिस्टोरेशन।', 'Sum insured ek policy saal ke liye hota hai. Kuch policy saal ke beech mein bhi tanki bhar deti hain. Woh alag feature hai, naam hai restoration.'] },
  ],
} satisfies Term;
