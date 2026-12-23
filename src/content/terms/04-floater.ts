import type { Term } from '../../data/schema';
export default {
  id: 'floater', level: 1, order: 4, visual: 'family', checked: '2026-12-22',
  name: ['Individual or family floater', 'व्यक्तिगत या पारिवारिक फ़्लोटर', 'अपना-अपना या फैमिली फ्लोटर', 'Apna apna ya family floater'],
  line: ['Individual: each person has their own cover. Floater: the whole family shares one cover.', 'व्यक्तिगत: हर सदस्य की अपनी बीमा राशि। फ़्लोटर: पूरे परिवार की एक साझा बीमा राशि।', 'इंडिविजुअल: सबका अपना-अपना कवर। फ्लोटर: पूरी फैमिली का एक ही कवर।', 'Individual: sabka apna apna cover. Floater: poori family ka ek hi cover.'],
  story: [
    'You can give each child a small lunch box, or put one big pot on the table. With the big pot, a hungry child can eat more. But if everyone is very hungry on the same day, the pot becomes empty.',
    'आप हर बच्चे को छोटा डिब्बा दे सकते हैं या मेज़ पर एक बड़ा पतीला रख सकते हैं। पतीले से अधिक भूखा बच्चा अधिक खा सकता है। पर एक ही दिन सब बहुत भूखे हों, तो पतीला ख़ाली हो जाता है।',
    'या तो हर बच्चे को छोटा टिफिन दे दो, या टेबल पर एक बड़ा पतीला रख दो। पतीले में जिसको ज़्यादा भूख है वो ज़्यादा खा लेगा। पर एक ही दिन सब को ज़ोर की भूख लगी, तो पतीला ख़ाली।',
    'Ya toh har bachche ko chhota tiffin de do, ya table par ek bada pateela rakh do. Pateele mein jisko zyada bhookh hai woh zyada kha lega. Par ek hi din sabko zor ki bhookh lagi, toh pateela khaali.'],
  number: [
    'One family has a shared cover of ₹10 lakh. Another has ₹3 lakh for each person. One person gets a ₹4 lakh bill. The shared cover pays all of it. The separate cover pays ₹3 lakh, and ₹1 lakh comes from the pocket.',
    'एक परिवार की साझा बीमा राशि ₹10 लाख है। दूसरे में हर व्यक्ति की ₹3 लाख है। एक व्यक्ति का बिल ₹4 लाख आया। साझा बीमा पूरा भुगतान करेगा। अलग बीमा ₹3 लाख देगा और ₹1 लाख जेब से जाएगा।',
    'एक फैमिली का शेयरिंग वाला कवर ₹10 लाख है। दूसरी में हर एक का ₹3 लाख। किसी एक का बिल ₹4 लाख आया। शेयरिंग वाला पूरा दे देगा। अलग वाला ₹3 लाख देगा, और ₹1 लाख जेब से जाएगा।',
    'Ek family ka sharing wala cover ₹10 lakh hai. Doosri mein har ek ka ₹3 lakh. Kisi ek ka bill ₹4 lakh aaya. Sharing wala poora de dega. Alag wala ₹3 lakh dega, aur ₹1 lakh jeb se jayega.'],
  clause: { text: 'Our maximum, total and cumulative liability for all claims during the Policy Year in respect of all Insured Persons taken together will be Sum Insured', source: 'paperB',
    said: [
      'पॉलिसी वर्ष के दौरान सभी बीमित व्यक्तियों के सभी दावों को मिलाकर हमारी अधिकतम, कुल और संयुक्त ज़िम्मेदारी बीमा राशि जितनी होगी।',
      'पॉलिसी के एक साल में, पॉलिसी के सब लोगों के सारे क्लेम मिलाकर, हम ज़्यादा से ज़्यादा टोटल सम इंश्योर्ड जितना ही देंगे।',
      'Policy ke ek saal mein, policy ke sab logon ke saare claim milakar, hum zyada se zyada total sum insured jitna hi denge.'],
    plain: ['In a floater, everybody together gets one cover for the year.', 'फ़्लोटर में सभी सदस्यों को मिलाकर वर्ष में एक ही बीमा राशि मिलती है।', 'फ्लोटर में सब लोग मिलाकर साल का एक ही कवर मिलता है।', 'Floater mein sab log milakar saal ka ek hi cover milta hai.'] },
  trap: [
    'Adding parents over 60 to your floater can change the rules for everyone. In one real policy, if the oldest member is 61 or more when you first buy, the whole family pays 20% of every claim.',
    '60 से अधिक आयु के माता-पिता को फ़्लोटर में जोड़ने से सबके नियम बदल सकते हैं। एक वास्तविक पॉलिसी में पहली ख़रीद के समय सबसे बड़ा सदस्य 61 या अधिक का हो, तो पूरा परिवार हर दावे का 20% देता है।',
    '60 से ऊपर के मम्मी-पापा को फ्लोटर में जोड़ा, तो सबके रूल बदल सकते हैं। एक असली पॉलिसी में पहली बार लेते टाइम सबसे बड़ा मेंबर 61 या ऊपर का है, तो पूरी फैमिली हर क्लेम का 20% देती है।',
    '60 se upar ke mummy papa ko floater mein joda, toh sabke rule badal sakte hain. Ek asli policy mein pehli baar lete time sabse bada member 61 ya upar ka hai, toh poori family har claim ka 20% deti hai.'],
  ask: [
    'If I add my parents to this policy, does any rule change for my children and me?',
    'यदि मैं माता-पिता को इस पॉलिसी में जोड़ूँ, तो क्या मेरे और बच्चों के लिए कोई नियम बदलेगा?',
    'मम्मी-पापा को इसी पॉलिसी में जोड़ा, तो मेरे और बच्चों के लिए कोई रूल बदलेगा क्या?',
    'Mummy papa ko isi policy mein joda, toh mere aur bachchon ke liye koi rule badlega kya?'],
  quiz: [
    { q: ['A family of 4 shares ₹10 lakh. Three members get bills of ₹4 lakh each in one year. How much comes from their pocket?', '4 लोगों का परिवार ₹10 लाख साझा करता है। एक वर्ष में 3 सदस्यों के ₹4 लाख के बिल आए। जेब से कितना जाएगा?', '4 लोगों की फैमिली का एक ही ₹10 लाख का कवर है। एक साल में 3 लोगों के ₹4 लाख के बिल आए। जेब से कितना जाएगा?', '4 logon ki family ka ek hi ₹10 lakh ka cover hai. Ek saal mein 3 logon ke ₹4 lakh ke bill aaye. Jeb se kitna jayega?'],
      a: [['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi'], ['₹2 lakh', '₹2 लाख', '₹2 लाख', '₹2 lakh'], ['₹12 lakh', '₹12 लाख', '₹12 लाख', '₹12 lakh']], right: 1,
      why: ['The bills are ₹12 lakh and the shared pot has ₹10 lakh.', 'बिल ₹12 लाख के हैं और साझा राशि ₹10 लाख है।', 'बिल ₹12 लाख के हैं और पतीले में ₹10 लाख।', 'Bill ₹12 lakh ke hain aur pateele mein ₹10 lakh.'] },
    { q: ['When is a floater most useful?', 'फ़्लोटर सबसे उपयोगी कब है?', 'फ्लोटर सबसे ज़्यादा काम का कब है?', 'Floater sabse zyada kaam ka kab hai?'],
      a: [['A young family where all rarely fall ill together', 'युवा परिवार, जहाँ सब एक साथ कम ही बीमार पड़ते हैं', 'यंग फैमिली, जहाँ सब एक साथ कम ही बीमार पड़ते हैं', 'Young family, jahan sab ek saath kam hi bimar padte hain'], ['When all members are over 60', 'जब सभी सदस्य 60 से ऊपर हों', 'जब सब मेंबर 60 से ऊपर हों', 'Jab sab member 60 se upar hon'], ['It is always better', 'यह हमेशा बेहतर है', 'ये हमेशा बेहतर है', 'Ye hamesha behtar hai']], right: 0,
      why: ['Then one person can use the big pot. For older parents, a separate policy is often easier to manage.', 'तब एक व्यक्ति बड़ी राशि उपयोग कर सकता है। बुज़ुर्ग माता-पिता के लिए अलग पॉलिसी अक्सर सरल रहती है।', 'तब एक बंदे को बड़ा कवर मिल जाता है। बुज़ुर्ग मम्मी-पापा के लिए अलग पॉलिसी अक्सर आसान रहती है।', 'Tab ek bande ko bada cover mil jata hai. Buzurg mummy papa ke liye alag policy aksar aasaan rehti hai.'] },
  ],
} satisfies Term;
