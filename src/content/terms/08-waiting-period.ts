import type { Term } from '../../data/schema';
export default {
  id: 'waiting-period', level: 1, order: 8, visual: 'waiting', checked: '2026-12-22',
  name: ['Waiting period', 'प्रतीक्षा अवधि', 'वेटिंग पीरियड', 'Waiting period'],
  line: ['The time after buying when some treatments are not paid yet.', 'पॉलिसी लेने के बाद का वह समय जब कुछ इलाजों का भुगतान अभी नहीं होता।', 'पॉलिसी लेने के बाद का वो टाइम, जब कुछ इलाज का पैसा अभी नहीं मिलता।', 'Policy lene ke baad ka woh time, jab kuch ilaaj ka paisa abhi nahi milta.'],
  story: [
    'You plant a mango tree today. You do not get mangoes tomorrow. Some fruit comes early and some takes years. A health policy also opens slowly, one door after another.',
    'आप आज आम का पेड़ लगाते हैं। कल आम नहीं मिलते। कुछ फल जल्दी आते हैं और कुछ में वर्षों लगते हैं। स्वास्थ्य पॉलिसी भी धीरे-धीरे, एक के बाद एक द्वार खोलती है।',
    'आज आम का पेड़ लगाया, तो कल आम नहीं मिलेंगे। कुछ फल जल्दी आते हैं, कुछ में सालों लगते हैं। हेल्थ पॉलिसी भी धीरे-धीरे खुलती है, एक के बाद एक दरवाज़ा।',
    'Aaj aam ka ped lagaya, toh kal aam nahi milenge. Kuch fal jaldi aate hain, kuch mein saalon lagte hain. Health policy bhi dheere dheere khulti hai, ek ke baad ek darwaza.'],
  number: [
    'In one real policy: an accident is covered from day 1, a new illness after 30 days, listed operations such as cataract or hernia after 24 months, and old illnesses after 12, 24 or 36 months, as chosen.',
    'एक वास्तविक पॉलिसी में: दुर्घटना पहले दिन से, नई बीमारी 30 दिन बाद, मोतियाबिंद या हर्निया जैसे सूचीबद्ध ऑपरेशन 24 महीने बाद, और पुरानी बीमारियाँ चुने गए विकल्प के अनुसार 12, 24 या 36 महीने बाद।',
    'एक असली पॉलिसी में: एक्सीडेंट पहले दिन से कवर, नई बीमारी 30 दिन बाद, मोतियाबिंद या हर्निया जैसे लिस्ट वाले ऑपरेशन 24 महीने बाद, और पुरानी बीमारी 12, 24 या 36 महीने बाद, जो आपने चुना हो।',
    'Ek asli policy mein: accident pehle din se cover, nayi bimari 30 din baad, motiyabind ya hernia jaise list wale operation 24 mahine baad, aur purani bimari 12, 24 ya 36 mahine baad, jo aapne chuna ho.'],
  clause: { text: 'Expenses related to the treatment of any Illness within 30 days from the first Policy commencement date shall be excluded except claims arising due to an Accident, provided the same are covered.', source: 'paperA',
    said: [
      'पहली पॉलिसी शुरू होने की तारीख़ से 30 दिनों के भीतर किसी भी बीमारी के इलाज का ख़र्च शामिल नहीं होगा। दुर्घटना से हुए दावे इसका अपवाद हैं, यदि वे पॉलिसी में शामिल हों।',
      'पहली पॉलिसी शुरू होने की तारीख से 30 दिन के अंदर किसी भी बीमारी के इलाज का खर्चा कवर नहीं होगा। एक्सीडेंट वाले क्लेम पर ये रोक नहीं है, बशर्ते वो पॉलिसी में कवर हों।',
      'Pehli policy shuru hone ki tareekh se 30 din ke andar kisi bhi bimari ke ilaaj ka kharcha cover nahi hoga. Accident wale claim par ye rok nahi hai, basharte woh policy mein cover hon.'],
    plain: ['In the first 30 days only accidents are paid.', 'पहले 30 दिनों में केवल दुर्घटना का भुगतान होता है।', 'पहले 30 दिन में सिर्फ़ एक्सीडेंट का पैसा मिलता है।', 'Pehle 30 din mein sirf accident ka paisa milta hai.'] },
  trap: [
    'If you increase your cover later, the wait starts again for the added part. And if you buy only after the doctor says "operation", it is usually too late.',
    'बाद में बीमा राशि बढ़ाने पर बढ़े हुए भाग के लिए प्रतीक्षा फिर शुरू होती है। और डॉक्टर के "ऑपरेशन" कहने के बाद पॉलिसी लेने पर प्रायः देर हो चुकी होती है।',
    'बाद में कवर बढ़ाया, तो बढ़े हुए हिस्से की वेटिंग फिर से शुरू होती है। और डॉक्टर ने "ऑपरेशन" बोल दिया, उसके बाद पॉलिसी ली, तो अक्सर देर हो चुकी होती है।',
    'Baad mein cover badhaya, toh badhe hue hisse ki waiting phir se shuru hoti hai. Aur doctor ne "operation" bol diya, uske baad policy li, toh aksar der ho chuki hoti hai.'],
  ask: [
    'Please show me the list of operations with a wait. How many months is each one?',
    'कृपया प्रतीक्षा वाले ऑपरेशनों की सूची दिखाइए। हर एक के लिए कितने महीने हैं?',
    'वेटिंग वाले ऑपरेशन की लिस्ट दिखाइए। किसमें कितने महीने हैं?',
    'Waiting wale operation ki list dikhaiye. Kismein kitne mahine hain?'],
  quiz: [
    { q: ['You bought a policy 10 days ago and broke your leg in a road accident. Is it covered?', '10 दिन पहले पॉलिसी ली और सड़क दुर्घटना में पैर टूट गया। क्या भुगतान होगा?', '10 दिन पहले पॉलिसी ली और रोड एक्सीडेंट में पैर टूट गया। पैसा मिलेगा?', '10 din pehle policy li aur road accident mein pair toot gaya. Paisa milega?'],
      a: [['Yes, accidents are covered from day 1', 'हाँ, दुर्घटना पहले दिन से शामिल है', 'हाँ, एक्सीडेंट पहले दिन से कवर है', 'Haan, accident pehle din se cover hai'], ['No, wait 30 days', 'नहीं, 30 दिन रुकना होगा', 'नहीं, 30 दिन रुकना पड़ेगा', 'Nahi, 30 din rukna padega'], ['No, wait 2 years', 'नहीं, 2 वर्ष रुकना होगा', 'नहीं, 2 साल रुकना पड़ेगा', 'Nahi, 2 saal rukna padega']], right: 0,
      why: ['The 30-day wait is for illness, not for accidents.', '30 दिन की प्रतीक्षा बीमारी के लिए है, दुर्घटना के लिए नहीं।', '30 दिन की वेटिंग बीमारी के लिए है, एक्सीडेंट के लिए नहीं।', '30 din ki waiting bimari ke liye hai, accident ke liye nahi.'] },
    { q: ['A policy has a 24-month wait for cataract. You need the operation in month 14. What happens?', 'पॉलिसी में मोतियाबिंद के लिए 24 महीने की प्रतीक्षा है। 14वें महीने में ऑपरेशन चाहिए। क्या होगा?', 'पॉलिसी में मोतियाबिंद की 24 महीने की वेटिंग है। 14वें महीने में ऑपरेशन कराना है। क्या होगा?', 'Policy mein motiyabind ki 24 mahine ki waiting hai. 14ve mahine mein operation karana hai. Kya hoga?'],
      a: [['The company pays all', 'कंपनी पूरा भुगतान करेगी', 'कंपनी पूरा देगी', 'Company poora degi'], ['The company pays half', 'कंपनी आधा देगी', 'कंपनी आधा देगी', 'Company aadha degi'], ['The company does not pay for it yet', 'कंपनी अभी इसका भुगतान नहीं करेगी', 'कंपनी अभी इसका पैसा नहीं देगी', 'Company abhi iska paisa nahi degi']], right: 2,
      why: ['The door for listed operations opens after 24 months. 10 months are left.', 'सूचीबद्ध ऑपरेशन का द्वार 24 महीने बाद खुलता है। 10 महीने शेष हैं।', 'लिस्ट वाले ऑपरेशन का दरवाज़ा 24 महीने बाद खुलता है। अभी 10 महीने बाकी हैं।', 'List wale operation ka darwaza 24 mahine baad khulta hai. Abhi 10 mahine baaki hain.'] },
  ],
} satisfies Term;
