import type { Term } from '../../data/schema';
export default {
  id: 'premium', level: 1, order: 2, visual: 'premium', checked: '2026-12-22',
  name: ['Premium', 'प्रीमियम', 'प्रीमियम', 'Premium'],
  line: ['The price you pay to keep your policy running.', 'पॉलिसी चालू रखने के लिए दिया जाने वाला मूल्य।', 'पॉलिसी चालू रखने के लिए जो पैसा आप भरते हैं।', 'Policy chaalu rakhne ke liye jo paisa aap bharte hain.'],
  story: [
    'In a housing society everyone pays a small amount every month. When the lift breaks, the society fund pays for it. A premium works the same way. Many people pay a little, and the person who falls ill gets the money.',
    'हाउसिंग सोसाइटी में सब लोग हर महीने थोड़ी राशि देते हैं। लिफ़्ट ख़राब होने पर उसी कोष से मरम्मत होती है। प्रीमियम भी ऐसा ही है। बहुत लोग थोड़ा-थोड़ा देते हैं और जो बीमार पड़ता है, उसे सहायता मिलती है।',
    'सोसाइटी में सब लोग हर महीने थोड़ा मेंटेनेंस देते हैं। लिफ्ट ख़राब हुई, तो उसी पैसे से ठीक होती है। प्रीमियम भी ऐसा ही है। सब थोड़ा-थोड़ा देते हैं, और जो बीमार पड़ता है उसके काम आता है।',
    'Society mein sab log har mahine thoda maintenance dete hain. Lift kharab hui, toh usi paise se theek hoti hai. Premium bhi aisa hi hai. Sab thoda thoda dete hain, aur jo bimar padta hai uske kaam aata hai.'],
  number: [
    'In one real price list, a ₹5 lakh policy costs about ₹12,800 a year at age 30 and about ₹47,000 a year at age 62. Same cover, higher age.',
    'एक वास्तविक मूल्य सूची में ₹5 लाख की पॉलिसी 30 वर्ष की आयु में लगभग ₹12,800 और 62 वर्ष की आयु में लगभग ₹47,000 प्रति वर्ष की है। बीमा राशि वही, आयु अधिक।',
    'एक असली प्राइस लिस्ट में ₹5 लाख की पॉलिसी 30 की उम्र में करीब ₹12,800 साल की है और 62 की उम्र में करीब ₹47,000 साल की। कवर वही, बस उम्र ज़्यादा।',
    'Ek asli price list mein ₹5 lakh ki policy 30 ki umar mein kareeb ₹12,800 saal ki hai aur 62 ki umar mein kareeb ₹47,000 saal ki. Cover wahi, bas umar zyada.'],
  clause: { text: 'The Company, with prior approval of IRDAI, may revise or modify the terms of the Policy including the premium rates.', source: 'paperB',
    said: [
      'कंपनी IRDAI की पूर्व स्वीकृति लेकर पॉलिसी की शर्तें बदल सकती है, जिनमें प्रीमियम की दरें भी शामिल हैं।',
      'कंपनी पहले IRDAI से मंज़ूरी लेकर पॉलिसी की शर्तें बदल सकती है। प्रीमियम के रेट भी इसमें आते हैं।',
      'Company pehle IRDAI se manzoori lekar policy ki shartein badal sakti hai. Premium ke rate bhi isme aate hain.'],
    plain: ['The price can go up later. The company can change it after official approval.', 'मूल्य बाद में बढ़ सकता है। आधिकारिक स्वीकृति के बाद कंपनी इसे बदल सकती है।', 'दाम आगे चलकर बढ़ सकता है। मंज़ूरी लेकर कंपनी इसे बदल सकती है।', 'Daam aage chalkar badh sakta hai. Manzoori lekar company ise badal sakti hai.'] },
  trap: [
    'The cheapest policy often has a cost-sharing condition, for example "you pay 20% of every bill". You save a little every year and may lose a lot in one hospital stay.',
    'सबसे सस्ती पॉलिसी में अक्सर ख़र्च बाँटने की शर्त होती है, जैसे "हर बिल का 20% आप देंगे"। हर वर्ष थोड़ी बचत होती है, पर एक बार अस्पताल जाने पर बड़ा नुक़सान हो सकता है।',
    'सबसे सस्ती पॉलिसी में अक्सर शर्त होती है, जैसे "हर बिल का 20% आप देंगे"। हर साल थोड़ा बचता है, पर एक बार हॉस्पिटल गए तो बड़ा झटका लग सकता है।',
    'Sabse sasti policy mein aksar shart hoti hai, jaise "har bill ka 20% aap denge". Har saal thoda bachta hai, par ek baar hospital gaye toh bada jhatka lag sakta hai.'],
  ask: [
    'Why is this policy cheaper than the other one? Which condition makes it cheaper?',
    'यह पॉलिसी दूसरी से सस्ती क्यों है? कौन सी शर्त इसे सस्ता बनाती है?',
    'ये पॉलिसी दूसरी वाली से सस्ती क्यों है? किस शर्त की वजह से सस्ती है?',
    'Ye policy doosri wali se sasti kyun hai? Kis shart ki wajah se sasti hai?'],
  quiz: [
    { q: ['What usually happens to the premium as you get older?', 'आयु बढ़ने पर प्रीमियम का सामान्यतः क्या होता है?', 'उम्र बढ़ने पर प्रीमियम का आम तौर पर क्या होता है?', 'Umar badhne par premium ka aam taur par kya hota hai?'],
      a: [['It goes down', 'घटता है', 'कम होता है', 'Kam hota hai'], ['It stays the same for life', 'जीवन भर समान रहता है', 'ज़िंदगी भर वही रहता है', 'Zindagi bhar wahi rehta hai'], ['It goes up', 'बढ़ता है', 'बढ़ता है', 'Badhta hai']], right: 2,
      why: ['The chance of a hospital stay grows with age, so the price grows too.', 'आयु के साथ अस्पताल जाने की संभावना बढ़ती है, इसलिए मूल्य भी बढ़ता है।', 'उम्र के साथ हॉस्पिटल जाने का चांस बढ़ता है, तो दाम भी बढ़ता है।', 'Umar ke saath hospital jaane ka chance badhta hai, toh daam bhi badhta hai.'] },
    { q: ['You did not fall ill this year. Is the premium wasted?', 'इस वर्ष आप बीमार नहीं हुए। क्या प्रीमियम व्यर्थ गया?', 'इस साल आप बीमार नहीं हुए। तो क्या प्रीमियम बेकार गया?', 'Is saal aap bimar nahi hue. Toh kya premium bekaar gaya?'],
      a: [['Yes, fully wasted', 'हाँ, पूरी तरह व्यर्थ', 'हाँ, पूरा बेकार', 'Haan, poora bekaar'], ['No, you were protected all year', 'नहीं, पूरे वर्ष आप सुरक्षित थे', 'नहीं, पूरे साल आप सेफ थे', 'Nahi, poore saal aap safe the'], ['The company returns it', 'कंपनी लौटा देती है', 'कंपनी वापस कर देती है', 'Company wapas kar deti hai']], right: 1,
      why: ['It is like a helmet. You do not want an accident just to use it. Many policies also give a bonus for a year without a claim.', 'यह हेलमेट जैसा है। उसे काम में लाने के लिए कोई दुर्घटना नहीं चाहता। कई पॉलिसियाँ बिना दावे वाले वर्ष पर बोनस भी देती हैं।', 'ये हेलमेट जैसा है। हेलमेट वसूल करने के लिए कोई एक्सीडेंट नहीं चाहता। कई पॉलिसी बिना क्लेम वाले साल पर बोनस भी देती हैं।', 'Ye helmet jaisa hai. Helmet vasool karne ke liye koi accident nahi chahta. Kai policy bina claim wale saal par bonus bhi deti hain.'] },
  ],
} satisfies Term;
