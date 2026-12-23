import type { Term } from '../../data/schema';
export default {
  id: 'old-illness', level: 1, order: 9, visual: 'lookback', checked: '2026-12-22',
  name: ['Old illness (pre-existing disease, PED)', 'पहले से मौजूद बीमारी (PED)', 'पुरानी बीमारी (PED)', 'Purani bimari (PED)'],
  line: ['An illness found or treated in the 36 months before your policy started.', 'वह बीमारी जिसका पता या इलाज पॉलिसी शुरू होने से पहले के 36 महीनों में हुआ।', 'जो बीमारी पॉलिसी शुरू होने से पहले के 36 महीनों में पता चली या जिसका इलाज हुआ।', 'Jo bimari policy shuru hone se pehle ke 36 mahino mein pata chali ya jiska ilaaj hua.'],
  story: [
    'You sell your old scooter. The buyer asks, "Any problem with the engine?" You say it honestly, and both agree on the terms. Sugar and blood pressure are the same for a health policy. They do not always stop you from buying. They usually mean a wait.',
    'आप पुराना स्कूटर बेचते हैं। ख़रीदार पूछता है, "इंजन में कोई समस्या?" आप सच बताते हैं और दोनों शर्तें तय कर लेते हैं। शुगर और रक्तचाप भी स्वास्थ्य पॉलिसी के लिए ऐसे ही हैं। ये हमेशा ख़रीदने से नहीं रोकते, प्रायः प्रतीक्षा जोड़ते हैं।',
    'आप पुराना स्कूटर बेच रहे हैं। सामने वाला पूछता है, "इंजन में कोई दिक्कत?" आप सच बता देते हैं, और बात तय हो जाती है। शुगर और बीपी भी हेल्थ पॉलिसी में ऐसे ही हैं। इनसे हमेशा पॉलिसी रुकती नहीं, अक्सर बस वेटिंग लगती है।',
    'Aap purana scooter bech rahe hain. Saamne wala poochta hai, "Engine mein koi dikkat?" Aap sach bata dete hain, aur baat tay ho jaati hai. Sugar aur BP bhi health policy mein aise hi hain. Inse hamesha policy rukti nahi, aksar bas waiting lagti hai.'],
  number: [
    'Your sugar was found 20 months before the policy. That is inside 36 months, so it counts as an old illness. A fever treated 50 months ago and fully gone does not.',
    'शुगर का पता पॉलिसी से 20 महीने पहले चला। यह 36 महीनों के भीतर है, इसलिए यह पहले से मौजूद बीमारी है। 50 महीने पहले ठीक हो चुका बुख़ार नहीं।',
    'शुगर पॉलिसी से 20 महीने पहले पता चली। ये 36 महीने के अंदर है, तो पुरानी बीमारी मानी जाएगी। 50 महीने पहले ठीक हो चुका बुखार नहीं माना जाएगा।',
    'Sugar policy se 20 mahine pehle pata chali. Ye 36 mahine ke andar hai, toh purani bimari maani jayegi. 50 mahine pehle theek ho chuka bukhaar nahi maana jayega.'],
  clause: { text: 'Pre-existing Disease means any condition, ailment, injury or disease that is/are diagnosed by a physician not more than 36 months prior to the date of commencement of the policy issued by the insurer, or for which medical advice or treatment was recommended by, or received from, a physician, not more than 36 months prior to the date of commencement of the policy.', source: 'paperA',
    said: [
      'पहले से मौजूद बीमारी का अर्थ ऐसी कोई भी स्थिति, रोग, चोट या बीमारी है जिसका पता डॉक्टर ने बीमा कंपनी की पॉलिसी शुरू होने से पहले के 36 महीनों के भीतर लगाया हो, या जिसके लिए उन्हीं 36 महीनों के भीतर डॉक्टर ने सलाह या इलाज बताया हो या दिया हो।',
      'पुरानी बीमारी मतलब ऐसी कोई भी तकलीफ, बीमारी या चोट, जो पॉलिसी शुरू होने से पहले के 36 महीनों के अंदर डॉक्टर ने पकड़ी हो, या जिसके लिए उन्हीं 36 महीनों के अंदर डॉक्टर ने सलाह या इलाज बताया हो या किया हो।',
      'Purani bimari matlab aisi koi bhi takleef, bimari ya chot, jo policy shuru hone se pehle ke 36 mahino ke andar doctor ne pakdi ho, ya jiske liye unhi 36 mahino ke andar doctor ne salah ya ilaaj bataya ho ya kiya ho.'],
    plain: ['The company looks back 36 months. Found, advised or treated in that time counts as old.', 'कंपनी 36 महीने पीछे देखती है। उस समय में पता चली, सलाह मिली या इलाज हुआ, तो वह पुरानी मानी जाती है।', 'कंपनी 36 महीने पीछे तक देखती है। उस टाइम में पता चली, सलाह मिली या इलाज हुआ, तो पुरानी बीमारी है।', 'Company 36 mahine peeche tak dekhti hai. Us time mein pata chali, salah mili ya ilaaj hua, toh purani bimari hai.'] },
  trap: [
    'After the wait, the old illness is covered only if you told the company about it when buying and it was accepted. If you hid it, the wait does not help you.',
    'प्रतीक्षा के बाद भी पुरानी बीमारी तभी शामिल होती है जब आपने ख़रीदते समय उसे बताया हो और कंपनी ने स्वीकार किया हो। छिपाने पर प्रतीक्षा पूरी करने से लाभ नहीं होता।',
    'वेटिंग काटने के बाद भी पुरानी बीमारी तभी कवर होगी जब आपने लेते टाइम बताई हो और कंपनी ने मानी हो। छुपाई थी, तो वेटिंग काटने का फायदा नहीं।',
    'Waiting kaatne ke baad bhi purani bimari tabhi cover hogi jab aapne lete time batayi ho aur company ne maani ho. Chhupayi thi, toh waiting kaatne ka fayda nahi.'],
  ask: [
    'I have sugar and blood pressure. After how many months are problems from them covered? Please show it in writing.',
    'मुझे शुगर और रक्तचाप है। इनसे जुड़ी समस्याएँ कितने महीने बाद शामिल होंगी? कृपया लिखित में दिखाइए।',
    'मुझे शुगर और बीपी है। इनसे जुड़ी दिक्कत कितने महीने बाद कवर होगी? लिखा हुआ दिखाइए।',
    'Mujhe sugar aur BP hai. Inse judi dikkat kitne mahine baad cover hogi? Likha hua dikhaiye.'],
  quiz: [
    { q: ['A doctor gave you blood pressure tablets 1 year before you bought the policy. What is it for the company?', 'पॉलिसी लेने से 1 वर्ष पहले डॉक्टर ने रक्तचाप की गोली दी थी। कंपनी के लिए यह क्या है?', 'पॉलिसी लेने से 1 साल पहले डॉक्टर ने बीपी की गोली दी थी। कंपनी के लिए ये क्या है?', 'Policy lene se 1 saal pehle doctor ne BP ki goli di thi. Company ke liye ye kya hai?'],
      a: [['A new illness', 'नई बीमारी', 'नई बीमारी', 'Nayi bimari'], ['An old illness', 'पहले से मौजूद बीमारी', 'पुरानी बीमारी', 'Purani bimari'], ['An accident', 'दुर्घटना', 'एक्सीडेंट', 'Accident']], right: 1,
      why: ['It was treated inside the 36 months before the policy.', 'इलाज पॉलिसी से पहले के 36 महीनों के भीतर हुआ था।', 'इलाज पॉलिसी से पहले के 36 महीनों के अंदर हुआ था।', 'Ilaaj policy se pehle ke 36 mahino ke andar hua tha.'] },
    { q: ['When is an old illness paid for?', 'पुरानी बीमारी का भुगतान कब होता है?', 'पुरानी बीमारी का पैसा कब मिलता है?', 'Purani bimari ka paisa kab milta hai?'],
      a: [['From the first day', 'पहले दिन से', 'पहले दिन से', 'Pehle din se'], ['After the wait, if you told them at the start', 'प्रतीक्षा के बाद, यदि आपने शुरू में बताया हो', 'वेटिंग के बाद, अगर शुरू में बताया हो', 'Waiting ke baad, agar shuru mein bataya ho'], ['Never', 'कभी नहीं', 'कभी नहीं', 'Kabhi nahi']], right: 1,
      why: ['Both are needed: the wait is over, and it was declared and accepted.', 'दोनों आवश्यक हैं: प्रतीक्षा पूरी हो, और बीमारी बताई व स्वीकार की गई हो।', 'दोनों चाहिए: वेटिंग पूरी हो, और बीमारी बताई हुई और मानी हुई हो।', 'Dono chahiye: waiting poori ho, aur bimari batayi hui aur maani hui ho.'] },
  ],
} satisfies Term;
