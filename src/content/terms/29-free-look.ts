import type { Term } from '../../data/schema';
export default {
  id: 'free-look', level: 2, order: 15, visual: 'freeLook', checked: '2026-12-23', sources: ['paperA'],
  name: ['30-day free look', '30 दिन की फ़्री लुक अवधि', '30 दिन का फ्री लुक', '30 din ka free look'],
  line: ['You have 30 days after getting the policy paper to read it and return it.', 'पॉलिसी का काग़ज़ मिलने के बाद उसे पढ़ने और लौटाने के लिए आपके पास 30 दिन हैं।', 'पॉलिसी का पेपर मिलने के बाद 30 दिन हैं: पढ़ो, और पसंद न आए तो वापस कर दो।', 'Policy ka paper milne ke baad 30 din hain: padho, aur pasand na aaye toh wapas kar do.'],
  story: [
    'You buy shoes online. At home you wear them inside the house and return them if they do not fit. The free look is that same trial, but for a policy. Most people never open the box.',
    'आप ऑनलाइन जूते ख़रीदते हैं। घर में पहनकर देखते हैं और ठीक न हों तो लौटा देते हैं। फ़्री लुक पॉलिसी के लिए वही परख है। अधिकतर लोग डिब्बा खोलते ही नहीं।',
    'ऑनलाइन जूते मंगाए। घर में पहनकर देखे, फिट नहीं आए तो वापस कर दिए। फ्री लुक वही ट्रायल है, पर पॉलिसी का। ज़्यादातर लोग डिब्बा खोलते ही नहीं।',
    'Online joote mangaye. Ghar mein pehenkar dekhe, fit nahi aaye toh wapas kar diye. Free look wahi trial hai, par policy ka. Zyadatar log dibba kholte hi nahi.'],
  number: [
    'Example: you paid ₹15,000 and return the policy on day 10. Cut: ₹411 for 10 days of cover and ₹500 for a medical test. You get back ₹14,089. A stamp duty charge may also be cut.',
    'उदाहरण: आपने ₹15,000 दिए और 10वें दिन पॉलिसी लौटाई। कटौती: 10 दिन के कवर के ₹411 और मेडिकल जाँच के ₹500। आपको ₹14,089 वापस मिलेंगे। स्टांप शुल्क भी कट सकता है।',
    'मान लो ₹15,000 भरे और 10वें दिन पॉलिसी वापस की। कटेगा: 10 दिन के कवर का ₹411 और मेडिकल टेस्ट का ₹500। ₹14,089 वापस मिलेंगे। स्टाम्प ड्यूटी भी कट सकती है।',
    'Maan lo ₹15,000 bhare aur 10ve din policy wapas ki. Katega: 10 din ke cover ka ₹411 aur medical test ka ₹500. ₹14,089 wapas milenge. Stamp duty bhi kat sakti hai.'],
  clause: { text: 'A period of 30 days (from the date of receipt of the policy document) is available to the policyholder to review the terms and conditions of the policy. If he/she is not satisfied with any of the terms and conditions, he/she has the option to cancel his/her policy. This option is available in case of policies with a term of one year or more.', source: 'irdai2024',
    said: [
      'पॉलिसीधारक के पास पॉलिसी की शर्तें देखने के लिए (पॉलिसी दस्तावेज़ मिलने की तारीख़ से) 30 दिन का समय है। यदि वह किसी भी शर्त से संतुष्ट नहीं है, तो उसके पास पॉलिसी रद्द करने का विकल्प है। यह विकल्प एक वर्ष या अधिक अवधि वाली पॉलिसियों में उपलब्ध है।',
      'पॉलिसी का पेपर मिलने की तारीख से 30 दिन मिलते हैं, जिसमें पॉलिसी वाला सारी शर्तें देख सकता है। कोई भी शर्त पसंद न आए, तो पॉलिसी कैंसिल कर सकता है। ये ऑप्शन एक साल या उससे लंबी पॉलिसी में मिलता है।',
      'Policy ka paper milne ki taareekh se 30 din milte hain, jisme policy wala saari shartein dekh sakta hai. Koi bhi shart pasand na aaye, toh policy cancel kar sakta hai. Ye option ek saal ya usse lambi policy mein milta hai.'],
    plain: ['It is your right by official rule, not a favour by the company.', 'यह आधिकारिक नियम से आपका अधिकार है, कंपनी की कृपा नहीं।', 'ये सरकारी नियम से आपका हक है, कंपनी का एहसान नहीं।', 'Ye official niyam se aapka haq hai, company ka ehsaan nahi.'] },
  trap: [
    'This right is for a new policy, not for a renewal, and paper A gives it only if you have made no claim. The 30 days start when the paper reaches you, so keep the email or the envelope with the date. Check your name, age, illnesses and limits in the first week, not on day 29.',
    'यह अधिकार नई पॉलिसी के लिए है, नवीनीकरण के लिए नहीं, और दस्तावेज़ A में तभी है जब आपने कोई दावा न किया हो। 30 दिन काग़ज़ मिलने से शुरू होते हैं, इसलिए तारीख़ वाला ईमेल या लिफ़ाफ़ा रखिए। नाम, आयु, बीमारियाँ और सीमाएँ पहले सप्ताह में जाँचिए, 29वें दिन नहीं।',
    'ये हक नई पॉलिसी का है, रिन्यूअल का नहीं, और पेपर A में तभी है जब कोई क्लेम न लिया हो। 30 दिन पेपर मिलने से गिनते हैं, तो तारीख वाला ईमेल या लिफाफा रख लो। नाम, उम्र, बीमारी और लिमिट पहले हफ्ते में चेक करो, 29वें दिन नहीं।',
    'Ye haq nayi policy ka hai, renewal ka nahi, aur paper A mein tabhi hai jab koi claim na liya ho. 30 din paper milne se ginte hain, toh taareekh wala email ya lifafa rakh lo. Naam, umar, bimari aur limit pehle hafte mein check karo, 29ve din nahi.'],
  ask: [
    'On which date did the policy paper reach me, by your record? If I return it, how much is cut and in how many days is the money back?',
    'आपके रिकॉर्ड में पॉलिसी का काग़ज़ मुझे किस तारीख़ को मिला? लौटाऊँ तो कितना कटेगा और पैसा कितने दिनों में मिलेगा?',
    'आपके रिकॉर्ड में पॉलिसी का पेपर मुझे किस तारीख को मिला? वापस करूँ तो कितना कटेगा, और पैसा कितने दिन में आएगा?',
    'Aapke record mein policy ka paper mujhe kis taareekh ko mila? Wapas karun toh kitna katega, aur paisa kitne din mein aayega?'],
  quiz: [
    { q: ['You read the policy on day 12 and find a co-pay nobody told you about. What can you do?', '12वें दिन पॉलिसी पढ़ने पर आपको को-पे मिला, जिसके बारे में किसी ने नहीं बताया था। आप क्या कर सकते हैं?', '12वें दिन पॉलिसी पढ़ी और को-पे निकला, जो किसी ने बताया ही नहीं। क्या कर सकते हो?', '12ve din policy padhi aur co-pay nikla, jo kisi ne bataya hi nahi. Kya kar sakte ho?'],
      a: [['Nothing, I have already paid', 'कुछ नहीं, पैसे दे चुके हैं', 'कुछ नहीं, पैसे तो भर दिए', 'Kuch nahi, paise toh bhar diye'], ['Return the policy under free look', 'फ़्री लुक में पॉलिसी लौटा सकते हैं', 'फ्री लुक में पॉलिसी वापस कर दो', 'Free look mein policy wapas kar do'], ['Wait for next year', 'अगले वर्ष तक रुकें', 'अगले साल तक रुको', 'Agle saal tak ruko']], right: 1,
      why: ['Day 12 is inside the 30 days.', '12वाँ दिन 30 दिनों के भीतर है।', '12वाँ दिन 30 दिन के अंदर है।', '12va din 30 din ke andar hai.'] },
    { q: ['From when are the 30 days counted?', '30 दिन कब से गिने जाते हैं?', '30 दिन कब से गिनते हैं?', '30 din kab se ginte hain?'],
      a: [['From the day you got the policy paper', 'पॉलिसी का काग़ज़ मिलने के दिन से', 'जिस दिन पॉलिसी का पेपर मिला', 'Jis din policy ka paper mila'], ['From your birthday', 'आपके जन्मदिन से', 'आपके बर्थडे से', 'Aapke birthday se'], ['From the first claim', 'पहले दावे से', 'पहले क्लेम से', 'Pehle claim se']], right: 0,
      why: ['The official rule says from the date you receive the policy document.', 'आधिकारिक नियम कहता है: पॉलिसी दस्तावेज़ मिलने की तारीख़ से।', 'सरकारी नियम में लिखा है: पॉलिसी का पेपर मिलने की तारीख से।', 'Official niyam mein likha hai: policy ka paper milne ki taareekh se.'] },
  ],
} satisfies Term;
