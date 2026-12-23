import type { Term } from '../../data/schema';
export default {
  id: 'disclosure', level: 1, order: 10, visual: 'disclosure', checked: '2026-12-22', sources: ['irdai2024'],
  name: ['Telling everything (disclosure)', 'सब कुछ बताना (डिस्क्लोज़र)', 'सब सच बताना (डिस्क्लोज़र)', 'Sab sach batana (disclosure)'],
  line: ['Answer every health question in the form truthfully, even the small ones.', 'फ़ॉर्म में स्वास्थ्य से जुड़े हर प्रश्न का सच्चा उत्तर दीजिए, छोटी बात भी।', 'फॉर्म में हेल्थ के हर सवाल का सच जवाब दीजिए, छोटी बात भी।', 'Form mein health ke har sawaal ka sach jawab dijiye, chhoti baat bhi.'],
  story: [
    'Someone says, "Do not write about sugar. The policy will be costly." So you save a little today. Three years later you are in hospital, and the old prescription is in the file. Now the company can say no to the whole bill.',
    'कोई कहता है, "शुगर मत लिखिए, पॉलिसी महँगी हो जाएगी।" आज थोड़ी बचत हो गई। तीन वर्ष बाद आप अस्पताल में हैं और फ़ाइल में पुराना पर्चा है। अब कंपनी पूरे बिल के लिए मना कर सकती है।',
    'कोई बोलता है, "शुगर मत लिखो, पॉलिसी महंगी हो जाएगी।" आज थोड़ा पैसा बच गया। तीन साल बाद आप हॉस्पिटल में हैं, और फाइल में पुराना पर्चा रखा है। अब कंपनी पूरे बिल को ना बोल सकती है।',
    'Koi bolta hai, "Sugar mat likho, policy mehngi ho jayegi." Aaj thoda paisa bach gaya. Teen saal baad aap hospital mein hain, aur file mein purana parcha rakha hai. Ab company poore bill ko na bol sakti hai.'],
  number: [
    'Example: hiding an illness saves ₹3,000 a year. After 3 years you saved ₹9,000. One refused bill of ₹4,00,000 is more than 44 times that.',
    'उदाहरण: बीमारी छिपाने से प्रति वर्ष ₹3,000 बचे। 3 वर्ष में ₹9,000। एक अस्वीकृत बिल ₹4,00,000 का, यानी बचत का 44 गुना से अधिक।',
    'मान लो बीमारी छुपाकर साल के ₹3,000 बचाए। 3 साल में ₹9,000। एक बिल रिजेक्ट हुआ ₹4,00,000 का, मतलब बचत का 44 गुना से भी ज़्यादा।',
    'Maan lo bimari chhupakar saal ke ₹3,000 bachaye. 3 saal mein ₹9,000. Ek bill reject hua ₹4,00,000 ka, matlab bachat ka 44 guna se bhi zyada.'],
  clause: { text: 'The Policy shall be void and all premium paid thereon shall be forfeited to the Company in the event of misrepresentation, mis-description or nondisclosure of any material fact by the policyholder.', source: 'paperA',
    said: [
      'यदि पॉलिसीधारक किसी महत्वपूर्ण तथ्य को ग़लत बताए, उसका ग़लत वर्णन करे या उसे न बताए, तो पॉलिसी अमान्य हो जाएगी और दिया गया पूरा प्रीमियम कंपनी ज़ब्त कर लेगी।',
      'अगर पॉलिसी लेने वाले ने कोई ज़रूरी बात गलत बताई, घुमाकर बताई या बताई ही नहीं, तो पॉलिसी कैंसल मानी जाएगी और भरा हुआ पूरा प्रीमियम कंपनी रख लेगी।',
      'Agar policy lene wale ne koi zaroori baat galat batayi, ghumakar batayi ya batayi hi nahi, toh policy cancel maani jayegi aur bhara hua poora premium company rakh legi.'],
    plain: ['If you hide an important fact, the policy can be cancelled and the money you paid is not returned.', 'महत्वपूर्ण तथ्य छिपाने पर पॉलिसी रद्द हो सकती है और दिया हुआ प्रीमियम वापस नहीं मिलता।', 'ज़रूरी बात छुपाई, तो पॉलिसी कैंसल हो सकती है और भरा हुआ पैसा भी वापस नहीं मिलेगा।', 'Zaroori baat chhupayi, toh policy cancel ho sakti hai aur bhara hua paisa bhi wapas nahi milega.'] },
  trap: [
    'Sometimes another person fills the form and writes "no" everywhere. You sign it, so it becomes your answer. Read the filled form before you say yes.',
    'कभी-कभी फ़ॉर्म कोई और भरता है और हर जगह "नहीं" लिख देता है। हस्ताक्षर आपके हैं, इसलिए उत्तर भी आपका माना जाता है। स्वीकृति से पहले भरा हुआ फ़ॉर्म पढ़िए।',
    'कई बार फॉर्म कोई और भरता है और हर जगह "नहीं" लिख देता है। साइन आपका है, तो जवाब भी आपका माना जाएगा। हाँ बोलने से पहले भरा हुआ फॉर्म पढ़ लीजिए।',
    'Kai baar form koi aur bharta hai aur har jagah "nahi" likh deta hai. Sign aapka hai, toh jawab bhi aapka maana jayega. Haan bolne se pehle bhara hua form padh lijiye.'],
  ask: [
    'Please send me the filled form. I want to check the health answers before I pay.',
    'कृपया भरा हुआ फ़ॉर्म भेजिए। भुगतान से पहले मैं स्वास्थ्य वाले उत्तर जाँचना चाहता/चाहती हूँ।',
    'भरा हुआ फॉर्म मुझे भेजिए। पैसे देने से पहले हेल्थ वाले जवाब चेक करने हैं।',
    'Bhara hua form mujhe bhejiye. Paise dene se pehle health wale jawab check karne hain.'],
  quiz: [
    { q: ['You take a small thyroid tablet every day. Should you write it in the form?', 'आप रोज़ थायरॉइड की छोटी गोली लेते हैं। क्या फ़ॉर्म में लिखना चाहिए?', 'आप रोज़ थायरॉइड की छोटी सी गोली लेते हैं। फॉर्म में लिखना चाहिए?', 'Aap roz thyroid ki chhoti si goli lete hain. Form mein likhna chahiye?'],
      a: [['No, it is a small thing', 'नहीं, यह छोटी बात है', 'नहीं, छोटी बात है', 'Nahi, chhoti baat hai'], ['Yes, always', 'हाँ, हमेशा', 'हाँ, हमेशा', 'Haan, hamesha'], ['Only if someone asks later', 'केवल बाद में पूछने पर', 'सिर्फ़ बाद में पूछें तो', 'Sirf baad mein poochhein toh']], right: 1,
      why: ['Any regular medicine matters. Let the company decide, in writing.', 'हर नियमित दवा महत्वपूर्ण है। निर्णय कंपनी को लिखित में लेने दीजिए।', 'रोज़ की हर दवा मायने रखती है। फैसला कंपनी को करने दीजिए, लिखित में।', 'Roz ki har dawa maayne rakhti hai. Faisla company ko karne dijiye, likhit mein.'] },
    { q: ['After 60 months of cover without a break, what changes?', 'बिना रुकावट 60 महीने की सुरक्षा के बाद क्या बदलता है?', 'बिना ब्रेक के 60 महीने कवर चलने के बाद क्या बदलता है?', 'Bina break ke 60 mahine cover chalne ke baad kya badalta hai?'],
      a: [['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi'], ['The company can refuse for hidden facts only if it proves fraud', 'छिपे तथ्यों पर कंपनी केवल धोखाधड़ी सिद्ध करके ही मना कर सकती है', 'छुपी बात पर कंपनी तभी मना कर सकती है जब फ्रॉड साबित करे', 'Chhupi baat par company tabhi mana kar sakti hai jab fraud saabit kare'], ['You get all the money back', 'सारा पैसा वापस मिलता है', 'सारा पैसा वापस मिलता है', 'Saara paisa wapas milta hai']], right: 1,
      why: ['This is the 5-year rule, also called moratorium. It is a safety net, not a reason to hide things.', 'यह 5 वर्ष का नियम है, जिसे मोरेटोरियम कहते हैं। यह सुरक्षा के लिए है, छिपाने के लिए नहीं।', 'ये 5 साल वाला नियम है, इसे मोरेटोरियम कहते हैं। ये सेफ्टी के लिए है, छुपाने की छूट नहीं।', 'Ye 5 saal wala niyam hai, ise moratorium kehte hain. Ye safety ke liye hai, chhupane ki chhoot nahi.'] },
  ],
} satisfies Term;
