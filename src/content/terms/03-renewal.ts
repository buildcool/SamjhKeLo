import type { Term } from '../../data/schema';
export default {
  id: 'renewal', level: 1, order: 3, visual: 'renewal', checked: '2026-12-22', sources: ['irdai2024'],
  name: ['Tenure and renewal', 'अवधि और नवीनीकरण', 'पॉलिसी का टाइम और रिन्यूअल', 'Policy ka time aur renewal'],
  line: ['Tenure is how long your policy runs. Renewal is paying again before it ends.', 'अवधि यानी पॉलिसी कितने समय चलेगी। नवीनीकरण यानी समाप्त होने से पहले फिर भुगतान करना।', 'टेन्योर मतलब पॉलिसी कितने टाइम चलेगी। रिन्यूअल मतलब ख़त्म होने से पहले दोबारा पैसे भरना।', 'Tenure matlab policy kitne time chalegi. Renewal matlab khatam hone se pehle dobara paise bharna.'],
  story: [
    'If your phone recharge ends, calls stop, but you can recharge again tomorrow. A health policy is stricter. If you stay late for too long, you do not only lose the cover. The years you waited are also lost.',
    'फ़ोन का रिचार्ज समाप्त होने पर कॉल रुक जाती है, पर कल फिर रिचार्ज हो सकता है। स्वास्थ्य पॉलिसी अधिक कठोर है। बहुत देर करने पर केवल सुरक्षा ही नहीं जाती, प्रतीक्षा के पूरे किए हुए वर्ष भी चले जाते हैं।',
    'फोन का रिचार्ज ख़त्म हुआ तो कॉल बंद, पर कल फिर रिचार्ज कर लो। हेल्थ पॉलिसी में इतनी छूट नहीं है। ज़्यादा लेट किया तो कवर भी गया, और जितने साल वेटिंग काटी थी वो भी गई।',
    'Phone ka recharge khatam hua toh call band, par kal phir recharge kar lo. Health policy mein itni chhoot nahi hai. Zyada late kiya toh cover bhi gaya, aur jitne saal waiting kaati thi woh bhi gayi.'],
  number: [
    'If you pay once a year, you get 30 extra days to renew. If you pay monthly, you get 15. Renew inside these days and your waiting credit and bonus stay safe.',
    'वार्षिक भुगतान पर नवीनीकरण के लिए 30 अतिरिक्त दिन मिलते हैं। मासिक भुगतान पर 15 दिन। इन दिनों में नवीनीकरण करने पर प्रतीक्षा अवधि का लाभ और बोनस सुरक्षित रहते हैं।',
    'साल में एक बार पैसे भरते हैं, तो रिन्यू के लिए 30 दिन एक्स्ट्रा मिलते हैं। हर महीने भरते हैं, तो 15 दिन। इतने दिन में रिन्यू कर लिया, तो काटी हुई वेटिंग और बोनस दोनों बचे रहेंगे।',
    'Saal mein ek baar paise bharte hain, toh renew ke liye 30 din extra milte hain. Har mahine bharte hain, toh 15 din. Itne din mein renew kar liya, toh kaati hui waiting aur bonus dono bache rahenge.'],
  clause: { text: 'If the policy is renewed during grace period, all the credits (sum insured, No Claim Bonus, Specific Waiting periods, waiting periods for pre-existing diseases, Moratorium period etc.) accrued under the policy shall be protected.', source: 'irdai2024',
    said: [
      'यदि पॉलिसी का नवीनीकरण अनुग्रह अवधि में हो जाए, तो पॉलिसी में जमा सभी लाभ सुरक्षित रहेंगे: बीमा राशि, नो क्लेम बोनस, विशेष बीमारियों की प्रतीक्षा अवधि, पहले से मौजूद बीमारियों की प्रतीक्षा अवधि, मोरेटोरियम अवधि आदि।',
      'अगर पॉलिसी ग्रेस पीरियड (एक्स्ट्रा दिनों) के अंदर रिन्यू हो गई, तो पॉलिसी में जमा सब कुछ सेफ रहेगा: सम इंश्योर्ड, नो क्लेम बोनस, लिस्ट वाली बीमारियों की वेटिंग, पुरानी बीमारी की वेटिंग, मोरेटोरियम का टाइम वगैरह।',
      'Agar policy grace period (extra dino) ke andar renew ho gayi, toh policy mein jama sab kuch safe rahega: sum insured, no claim bonus, list wali bimariyon ki waiting, purani bimari ki waiting, moratorium ka time vagairah.'],
    plain: ['Renew inside the extra days and nothing you earned is lost.', 'अतिरिक्त दिनों में नवीनीकरण करने पर कोई संचित लाभ नहीं खोता।', 'एक्स्ट्रा दिनों के अंदर रिन्यू किया, तो आपका जमा किया हुआ कुछ भी नहीं जाएगा।', 'Extra dino ke andar renew kiya, toh aapka jama kiya hua kuch bhi nahi jayega.'] },
  trap: [
    'The extra days save your credits, but they may not cover a hospital bill. If you pay yearly and fall ill after the end date and before you renew, the claim can be refused.',
    'अतिरिक्त दिन आपके लाभ बचाते हैं, पर ज़रूरी नहीं कि उन दिनों का अस्पताल बिल भी मिले। वार्षिक भुगतान में समाप्ति के बाद और नवीनीकरण से पहले बीमार पड़ने पर दावा अस्वीकार हो सकता है।',
    'एक्स्ट्रा दिन आपका जमा किया हुआ बचाते हैं, पर उन दिनों का हॉस्पिटल बिल शायद न मिले। साल वाला पेमेंट है, और डेट निकलने के बाद, रिन्यू से पहले बीमार पड़े, तो क्लेम रिजेक्ट हो सकता है।',
    'Extra din aapka jama kiya hua bachate hain, par un dino ka hospital bill shayad na mile. Saal wala payment hai, aur date nikalne ke baad, renew se pehle bimar pade, toh claim reject ho sakta hai.'],
  ask: [
    'What is my last date? If I am 10 days late, will a hospital bill in those days be paid?',
    'मेरी अंतिम तिथि क्या है? यदि मैं 10 दिन देर करूँ, तो क्या उन दिनों का अस्पताल बिल मिलेगा?',
    'मेरी लास्ट डेट क्या है? अगर 10 दिन लेट हुआ, तो उन दिनों का हॉस्पिटल बिल मिलेगा क्या?',
    'Meri last date kya hai? Agar 10 din late hua, toh un dino ka hospital bill milega kya?'],
  quiz: [
    { q: ['You pay yearly and renew 20 days after the end date. What happens to your waiting credit?', 'आप वार्षिक भुगतान करते हैं और समाप्ति के 20 दिन बाद नवीनीकरण किया। प्रतीक्षा अवधि के लाभ का क्या होगा?', 'आप साल का पेमेंट करते हैं और डेट के 20 दिन बाद रिन्यू किया। काटी हुई वेटिंग का क्या होगा?', 'Aap saal ka payment karte hain aur date ke 20 din baad renew kiya. Kaati hui waiting ka kya hoga?'],
      a: [['It stays safe', 'सुरक्षित रहेगा', 'बची रहेगी', 'Bachi rahegi'], ['It starts from zero', 'शून्य से शुरू होगा', 'ज़ीरो से शुरू होगी', 'Zero se shuru hogi'], ['Half is lost', 'आधा चला जाएगा', 'आधी चली जाएगी', 'Aadhi chali jayegi']], right: 0,
      why: ['20 days is inside the 30 extra days.', '20 दिन 30 अतिरिक्त दिनों के भीतर हैं।', '20 दिन, 30 एक्स्ट्रा दिनों के अंदर है।', '20 din, 30 extra dino ke andar hai.'] },
    { q: ['You made a big claim this year. Can the company refuse to renew because of it?', 'इस वर्ष आपने बड़ा दावा किया। क्या इस कारण कंपनी नवीनीकरण से मना कर सकती है?', 'इस साल आपने बड़ा क्लेम लिया। क्या इस वजह से कंपनी रिन्यू करने से मना कर सकती है?', 'Is saal aapne bada claim liya. Kya is wajah se company renew karne se mana kar sakti hai?'],
      a: [['Yes, any time', 'हाँ, कभी भी', 'हाँ, कभी भी', 'Haan, kabhi bhi'], ['No, that is not allowed', 'नहीं, इसकी अनुमति नहीं है', 'नहीं, ऐसा नहीं कर सकती', 'Nahi, aisa nahi kar sakti'], ['Only after 2 claims', 'केवल 2 दावों के बाद', 'सिर्फ़ 2 क्लेम के बाद', 'Sirf 2 claim ke baad']], right: 1,
      why: ['The official rules do not allow refusing renewal because you claimed. Fraud and hiding facts are different.', 'आधिकारिक नियम दावे के कारण नवीनीकरण रोकने की अनुमति नहीं देते। धोखाधड़ी या तथ्य छिपाना अलग बात है।', 'नियम के हिसाब से क्लेम लेने की वजह से रिन्यूअल नहीं रोक सकते। फ्रॉड या बात छुपाना अलग मामला है।', 'Niyam ke hisaab se claim lene ki wajah se renewal nahi rok sakte. Fraud ya baat chhupana alag maamla hai.'] },
  ],
} satisfies Term;
