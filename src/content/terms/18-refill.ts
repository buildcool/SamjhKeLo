import type { Term } from '../../data/schema';
export default {
  id: 'refill', level: 2, order: 4, visual: 'refill', checked: '2026-12-23', sources: ['paperA', 'paperC'],
  name: ['Refill of cover', 'बीमा राशि का पुनर्भरण', 'कवर दोबारा भरना (रीफिल)', 'Cover dobara bharna (refill)'],
  line: ['When the year\'s cover is used up, the company fills it again for the next claim.', 'वर्ष की बीमा राशि समाप्त होने पर कंपनी अगले दावे के लिए उसे फिर भर देती है।', 'साल का कवर ख़त्म हो गया, तो कंपनी अगले क्लेम के लिए उसे फिर से भर देती है।', 'Saal ka cover khatam ho gaya, toh company agle claim ke liye use phir se bhar deti hai.'],
  story: [
    'The water tank on your roof is empty by afternoon. You call a tanker and it is full again. Refill works like that tanker. Companies give it different names: restore, reinstatement, recharge. The idea is the same.',
    'छत की पानी की टंकी दोपहर तक ख़ाली हो गई। आपने टैंकर बुलाया और वह फिर भर गई। पुनर्भरण उसी टैंकर जैसा है। कंपनियाँ इसे अलग नाम देती हैं: रिस्टोर, रीइंस्टेटमेंट, रिचार्ज। बात एक ही है।',
    'छत की पानी की टंकी दोपहर तक ख़ाली। आपने टैंकर बुलाया, टंकी फिर फुल। रीफिल वही टैंकर है। कंपनियाँ इसके अलग-अलग नाम रखती हैं: रिस्टोर, रीइंस्टेटमेंट, रिचार्ज। बात एक ही है।',
    'Chhat ki paani ki tanki dopahar tak khaali. Aapne tanker bulaya, tanki phir full. Refill wahi tanker hai. Companiyaan iske alag naam rakhti hain: restore, reinstatement, recharge. Baat ek hi hai.'],
  number: [
    'Your cover is ₹5,00,000. The first bill of ₹4,00,000 is paid. Then comes another bill of ₹4,00,000. Only ₹1,00,000 is left. With refill, the other ₹3,00,000 is also paid. Without it, you pay ₹3,00,000.',
    'आपकी बीमा राशि ₹5,00,000 है। ₹4,00,000 का पहला बिल चुक गया। फिर ₹4,00,000 का एक और बिल आया। केवल ₹1,00,000 बचे हैं। पुनर्भरण हो तो शेष ₹3,00,000 भी मिलेंगे। न हो तो ₹3,00,000 आप देंगे।',
    'आपका कवर ₹5,00,000 का है। ₹4,00,000 का पहला बिल भर दिया गया। फिर ₹4,00,000 का एक और बिल आ गया। बचे हैं बस ₹1,00,000। रीफिल है तो बाकी ₹3,00,000 भी मिलेंगे। नहीं है तो ₹3,00,000 आपकी जेब से।',
    'Aapka cover ₹5,00,000 ka hai. ₹4,00,000 ka pehla bill bhar diya gaya. Phir ₹4,00,000 ka ek aur bill aa gaya. Bache hain bas ₹1,00,000. Refill hai toh baaki ₹3,00,000 bhi milenge. Nahi hai toh ₹3,00,000 aapki jeb se.'],
  clause: { text: 'This benefit is triggered with the first paid claim itself and is available for all subsequent claims in a Policy Year. a. The maximum liability under a single claim under this benefit shall not be more than Base Sum Insured.', source: 'paperB',
    said: [
      'यह लाभ पहले चुकाए गए दावे से ही शुरू हो जाता है और उस पॉलिसी वर्ष के बाद के सभी दावों के लिए उपलब्ध रहता है। (क) इस लाभ के अंतर्गत एक दावे में अधिकतम ज़िम्मेदारी मूल बीमा राशि से अधिक नहीं होगी।',
      'पहला क्लेम पास होते ही ये फायदा चालू हो जाता है और उस पॉलिसी साल के बाद वाले सारे क्लेम में मिलता है। (क) इस फायदे में एक क्लेम पर बेस सम इंश्योर्ड से ज़्यादा पैसा नहीं मिलेगा।',
      'Pehla claim paas hote hi ye fayda chaalu ho jaata hai aur us policy saal ke baad wale saare claim mein milta hai. (a) Is fayde mein ek claim par base sum insured se zyada paisa nahi milega.'],
    plain: ['Refill helps from the second claim. For one claim it never gives more than your basic cover.', 'पुनर्भरण दूसरे दावे से काम आता है। एक दावे में यह मूल बीमा राशि से अधिक कभी नहीं देता।', 'रीफिल दूसरे क्लेम से काम आता है। एक क्लेम में ये आपके बेसिक कवर से ज़्यादा कभी नहीं देता।', 'Refill doosre claim se kaam aata hai. Ek claim mein ye aapke basic cover se zyada kabhi nahi deta.'] },
  trap: [
    '"Unlimited" sounds as if any bill will be paid. It is not so. If your very first bill is ₹8,00,000 and the cover is ₹5,00,000, the refill has not started yet and ₹3,00,000 is yours. Refill is for many claims, not for one very big bill. Also check if the same illness can use it again.',
    '"अनलिमिटेड" सुनकर लगता है कि कोई भी बिल मिल जाएगा। ऐसा नहीं है। पहला ही बिल ₹8,00,000 का हो और बीमा राशि ₹5,00,000 हो, तो पुनर्भरण अभी शुरू नहीं हुआ और ₹3,00,000 आप देंगे। यह कई दावों के लिए है, एक बहुत बड़े बिल के लिए नहीं। यह भी देखिए कि उसी बीमारी में यह दोबारा मिलता है या नहीं।',
    '"अनलिमिटेड" सुनकर लगता है कि कोई भी बिल भर देंगे। ऐसा नहीं है। पहला ही बिल ₹8,00,000 का आ गया और कवर ₹5,00,000 का है, तो रीफिल अभी चालू ही नहीं हुआ, ₹3,00,000 आपकी जेब से। ये बहुत सारे क्लेम के लिए है, एक बहुत बड़े बिल के लिए नहीं। ये भी पूछो कि उसी बीमारी में दोबारा मिलेगा क्या।',
    '"Unlimited" sunkar lagta hai ki koi bhi bill bhar denge. Aisa nahi hai. Pehla hi bill ₹8,00,000 ka aa gaya aur cover ₹5,00,000 ka hai, toh refill abhi chaalu hi nahi hua, ₹3,00,000 aapki jeb se. Ye bahut saare claim ke liye hai, ek bahut bade bill ke liye nahi. Ye bhi poochho ki usi bimari mein dobara milega kya.'],
  ask: [
    'When does the refill start? How much can it give for one claim? Does it work for the same illness and the same person again?',
    'पुनर्भरण कब शुरू होता है? एक दावे में यह कितना दे सकता है? क्या उसी बीमारी और उसी व्यक्ति के लिए फिर मिलता है?',
    'रीफिल कब चालू होता है? एक क्लेम में कितना मिलेगा? उसी बीमारी और उसी बंदे के लिए दोबारा मिलेगा क्या?',
    'Refill kab chaalu hota hai? Ek claim mein kitna milega? Usi bimari aur usi bande ke liye dobara milega kya?'],
  quiz: [
    { q: ['Cover ₹5,00,000 with refill. The first bill of the year is ₹7,00,000. How much do you pay?', 'पुनर्भरण सहित बीमा राशि ₹5,00,000। वर्ष का पहला बिल ₹7,00,000 है। आप कितना देंगे?', 'रीफिल वाला कवर ₹5,00,000। साल का पहला ही बिल ₹7,00,000 का। आप कितना देंगे?', 'Refill wala cover ₹5,00,000. Saal ka pehla hi bill ₹7,00,000 ka. Aap kitna denge?'],
      a: [['₹0', '₹0', '₹0', '₹0'], ['₹2,00,000', '₹2,00,000', '₹2,00,000', '₹2,00,000'], ['₹7,00,000', '₹7,00,000', '₹7,00,000', '₹7,00,000']], right: 1,
      why: ['In these papers the refill starts after the first paid claim. It does not make the first bill\'s cover bigger.', 'इन दस्तावेज़ों में पुनर्भरण पहले चुकाए गए दावे के बाद शुरू होता है। पहले बिल का कवर नहीं बढ़ता।', 'इन पेपर में रीफिल पहला क्लेम पास होने के बाद चालू होता है। पहले बिल का कवर नहीं बढ़ता।', 'In paper mein refill pehla claim paas hone ke baad chaalu hota hai. Pehle bill ka cover nahi badhta.'] },
    { q: ['For whom is a refill most useful?', 'पुनर्भरण किसके लिए सबसे उपयोगी है?', 'रीफिल सबसे ज़्यादा किसके काम का है?', 'Refill sabse zyada kiske kaam ka hai?'],
      a: [['A family sharing one cover, where two people may fall ill in one year', 'एक ही बीमा राशि साझा करने वाला परिवार, जहाँ एक वर्ष में दो लोग बीमार हो सकते हैं', 'एक ही कवर शेयर करने वाली फैमिली, जहाँ एक साल में दो लोग बीमार पड़ सकते हैं', 'Ek hi cover share karne wali family, jahan ek saal mein do log bimar pad sakte hain'], ['A person who wants one ₹50 lakh operation covered', 'जिसे एक ₹50 लाख का ऑपरेशन कवर चाहिए', 'जिसे ₹50 लाख का एक ऑपरेशन कवर चाहिए', 'Jise ₹50 lakh ka ek operation cover chahiye'], ['Nobody', 'किसी के लिए नहीं', 'किसी के नहीं', 'Kisi ke nahi']], right: 0,
      why: ['It helps when there is more than one claim in the year.', 'यह वर्ष में एक से अधिक दावे होने पर सहायता करता है।', 'साल में एक से ज़्यादा क्लेम हों, तब ये काम आता है।', 'Saal mein ek se zyada claim hon, tab ye kaam aata hai.'] },
  ],
} satisfies Term;
