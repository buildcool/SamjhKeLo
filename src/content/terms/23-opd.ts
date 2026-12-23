import type { Term } from '../../data/schema';
export default {
  id: 'opd', level: 2, order: 9, visual: 'opd', checked: '2026-12-23', sources: ['paperC'],
  name: ['Doctor visits (OPD)', 'डॉक्टर परामर्श (OPD)', 'डॉक्टर को दिखाना (OPD)', 'Doctor ko dikhana (OPD)'],
  line: ['Doctor visits, tests and medicines when you are not admitted.', 'डॉक्टर की फ़ीस, जाँच और दवाएँ, जब आप भर्ती नहीं हुए हों।', 'डॉक्टर की फीस, टेस्ट और दवाई, जब आप एडमिट नहीं हुए।', 'Doctor ki fees, test aur dawai, jab aap admit nahi hue.'],
  story: [
    'Your car insurance pays after an accident. It does not pay for petrol or washing. A normal health policy is the same. It is for the hospital, not for every cough and cold.',
    'कार का बीमा दुर्घटना होने पर पैसा देता है। पेट्रोल और धुलाई का नहीं। सामान्य स्वास्थ्य पॉलिसी भी ऐसी ही है। वह अस्पताल के लिए है, हर सर्दी-खाँसी के लिए नहीं।',
    'कार का इंश्योरेंस एक्सीडेंट पर पैसा देता है, पेट्रोल और धुलाई का नहीं। नॉर्मल हेल्थ पॉलिसी भी वैसी ही है। वो हॉस्पिटल के लिए है, हर सर्दी-खांसी के लिए नहीं।',
    'Car ka insurance accident par paisa deta hai, petrol aur dhulai ka nahi. Normal health policy bhi waisi hi hai. Woh hospital ke liye hai, har sardi-khaansi ke liye nahi.'],
  number: [
    'Example: 6 doctor visits a year at ₹1,000 cost ₹6,000. An OPD add-on with a limit of ₹5,000 pays ₹5,000 and you pay ₹1,000. Now ask the price of the add-on. If it costs ₹5,000 or more, it saves you nothing.',
    'उदाहरण: वर्ष में 6 बार डॉक्टर, हर बार ₹1,000, कुल ₹6,000। ₹5,000 की सीमा वाला OPD ऐड-ऑन ₹5,000 देगा और ₹1,000 आप। अब ऐड-ऑन का मूल्य पूछिए। वह ₹5,000 या अधिक का है, तो कोई बचत नहीं।',
    'मान लो साल में 6 बार डॉक्टर को दिखाया, हर बार ₹1,000, टोटल ₹6,000। ₹5,000 की लिमिट वाला OPD ऐड-ऑन ₹5,000 देगा, ₹1,000 आप। अब ऐड-ऑन का दाम पूछो। वो ₹5,000 या ज़्यादा का है, तो फायदा कुछ नहीं हुआ।',
    'Maan lo saal mein 6 baar doctor ko dikhaya, har baar ₹1,000, total ₹6,000. ₹5,000 ki limit wala OPD add-on ₹5,000 dega, ₹1,000 aap. Ab add-on ka daam poochho. Woh ₹5,000 ya zyada ka hai, toh fayda kuch nahi hua.'],
  clause: { text: 'OPD Treatment means the one in which the Insured visits a clinic / Hospital or associated facility like a consultation room for diagnosis and treatment based on the advice of a Medical Practitioner. The Insured is not admitted as a day care or In-patient.', source: 'paperA',
    said: [
      'OPD इलाज का अर्थ वह इलाज है जिसमें बीमित व्यक्ति डॉक्टर की सलाह पर जाँच और इलाज के लिए क्लिनिक, अस्पताल या परामर्श कक्ष जैसी संबंधित जगह जाता है। बीमित व्यक्ति डे केयर या भर्ती रोगी के रूप में भर्ती नहीं होता।',
      'OPD मतलब जब पॉलिसी वाला डॉक्टर की सलाह पर जाँच और इलाज के लिए क्लिनिक, हॉस्पिटल या डॉक्टर के केबिन जैसी जगह जाता है। वो डे केयर या मरीज़ के तौर पर एडमिट नहीं होता।',
      'OPD matlab jab policy wala doctor ki salah par jaanch aur ilaaj ke liye clinic, hospital ya doctor ke cabin jaisi jagah jaata hai. Woh day care ya mareez ke taur par admit nahi hota.'],
    plain: ['You went, showed the doctor and came home. No bed was given to you.', 'आप गए, डॉक्टर को दिखाया और लौट आए। आपको बिस्तर नहीं दिया गया।', 'गए, डॉक्टर को दिखाया, घर आ गए। बेड नहीं लिया।', 'Gaye, doctor ko dikhaya, ghar aa gaye. Bed nahi liya.'] },
  trap: [
    'OPD bills can still be paid in one case: when they belong to a hospital stay. Doctor visits and tests a few days before being admitted, and after going home, count as "before and after" bills. Many people throw these papers away because they think OPD is never paid.',
    'एक स्थिति में OPD के बिल भी मिलते हैं: जब वे अस्पताल की भर्ती से जुड़े हों। भर्ती से कुछ दिन पहले और छुट्टी के बाद की डॉक्टर फ़ीस और जाँच "पहले और बाद" के बिल गिने जाते हैं। बहुत से लोग यह सोचकर काग़ज़ फेंक देते हैं कि OPD का पैसा कभी नहीं मिलता।',
    'एक केस में OPD के बिल भी मिल जाते हैं: जब वो हॉस्पिटल में एडमिट होने से जुड़े हों। एडमिट होने से कुछ दिन पहले और छुट्टी के बाद की फीस और टेस्ट "पहले और बाद" वाले बिल में आते हैं। बहुत लोग ये सोचकर पेपर फेंक देते हैं कि OPD का पैसा तो मिलता ही नहीं।',
    'Ek case mein OPD ke bill bhi mil jaate hain: jab woh hospital mein admit hone se jude hon. Admit hone se kuch din pehle aur chhutti ke baad ki fees aur test "pehle aur baad" wale bill mein aate hain. Bahut log ye sochkar paper phenk dete hain ki OPD ka paisa toh milta hi nahi.'],
  ask: [
    'Does the OPD add-on include medicines and tests? What is the yearly limit, and what does the add-on cost? Is it only at your listed clinics?',
    'क्या OPD ऐड-ऑन में दवाएँ और जाँच शामिल हैं? वार्षिक सीमा कितनी है और ऐड-ऑन का मूल्य क्या है? क्या यह केवल आपके सूचीबद्ध क्लिनिक में चलता है?',
    'OPD ऐड-ऑन में दवाई और टेस्ट भी आते हैं क्या? साल की लिमिट कितनी है और ऐड-ऑन कितने का है? सिर्फ आपकी लिस्ट वाले क्लिनिक में चलेगा क्या?',
    'OPD add-on mein dawai aur test bhi aate hain kya? Saal ki limit kitni hai aur add-on kitne ka hai? Sirf aapki list wale clinic mein chalega kya?'],
  quiz: [
    { q: ['You have a fever and see a doctor. You are not admitted. Does a normal health policy pay?', 'आपको बुख़ार है और आपने डॉक्टर को दिखाया। भर्ती नहीं हुए। क्या सामान्य स्वास्थ्य पॉलिसी भुगतान करेगी?', 'बुखार हुआ, डॉक्टर को दिखाया, एडमिट नहीं हुए। नॉर्मल हेल्थ पॉलिसी पैसा देगी क्या?', 'Bukhaar hua, doctor ko dikhaya, admit nahi hue. Normal health policy paisa degi kya?'],
      a: [['Usually no, unless you took OPD cover', 'प्रायः नहीं, जब तक OPD कवर न लिया हो', 'आमतौर पर नहीं, जब तक OPD कवर न लिया हो', 'Aam taur par nahi, jab tak OPD cover na liya ho'], ['Yes, always', 'हाँ, हमेशा', 'हाँ, हमेशा', 'Haan, hamesha'], ['Yes, but only half', 'हाँ, पर आधा', 'हाँ, पर आधा', 'Haan, par aadha']], right: 0,
      why: ['A normal policy starts with being admitted.', 'सामान्य पॉलिसी भर्ती होने से शुरू होती है।', 'नॉर्मल पॉलिसी एडमिट होने पर चालू होती है।', 'Normal policy admit hone par chaalu hoti hai.'] },
    { q: ['An OPD add-on costs ₹6,000 a year and pays at most ₹5,000. Is it worth it?', 'OPD ऐड-ऑन का मूल्य ₹6,000 प्रति वर्ष है और वह अधिकतम ₹5,000 देता है। क्या यह लाभदायक है?', 'OPD ऐड-ऑन साल का ₹6,000 का है और ज़्यादा से ज़्यादा ₹5,000 देता है। लेना चाहिए क्या?', 'OPD add-on saal ka ₹6,000 ka hai aur zyada se zyada ₹5,000 deta hai. Lena chahiye kya?'],
      a: [['Yes, it pays for the doctor', 'हाँ, डॉक्टर की फ़ीस मिलती है', 'हाँ, डॉक्टर की फीस मिलती है', 'Haan, doctor ki fees milti hai'], ['No, you pay more than you can get back', 'नहीं, आप जितना पा सकते हैं उससे अधिक देते हैं', 'नहीं, जितना मिल सकता है उससे ज़्यादा तो भर रहे हो', 'Nahi, jitna mil sakta hai usse zyada toh bhar rahe ho']], right: 1,
      why: ['Always compare the price of an add-on with its limit.', 'ऐड-ऑन के मूल्य की तुलना उसकी सीमा से अवश्य कीजिए।', 'ऐड-ऑन का दाम और उसकी लिमिट, दोनों मिलाकर देखो।', 'Add-on ka daam aur uski limit, dono milakar dekho.'] },
  ],
} satisfies Term;
