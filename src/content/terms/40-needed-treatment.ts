import type { Term } from '../../data/schema';
export default {
  id: 'needed-treatment', level: 3, order: 9, visual: 'needed', checked: '2026-12-23',
  name: ['"Medically necessary"', '"चिकित्सकीय रूप से आवश्यक"', '"मेडिकली ज़रूरी"', '"Medically zaroori"'],
  line: ['The stay and the treatment must be really needed, and a doctor must have ordered them.', 'भर्ती और इलाज वास्तव में आवश्यक हों, और डॉक्टर ने लिखे हों।', 'एडमिट होना और इलाज सच में ज़रूरी हो, और डॉक्टर ने लिखा हो।', 'Admit hona aur ilaaj sach mein zaroori ho, aur doctor ne likha ho.'],
  story: [
    'The car needs a new tyre. The garage changes all four and polishes the car. The insurance pays for the one tyre. In hospital the question is the same: what was needed, and what was extra?',
    'कार को एक नया टायर चाहिए था। गैराज ने चारों बदले और पॉलिश भी की। बीमा एक टायर का देगा। अस्पताल में भी यही प्रश्न है: क्या आवश्यक था, क्या अतिरिक्त?',
    'कार को एक नया टायर चाहिए था। गैराज वाले ने चारों बदल दिए और पॉलिश भी कर दी। इंश्योरेंस एक टायर का देगा। हॉस्पिटल में भी यही सवाल है: क्या ज़रूरी था, क्या एक्स्ट्रा?',
    'Car ko ek naya tyre chahiye tha. Garage wale ne chaaron badal diye aur polish bhi kar di. Insurance ek tyre ka dega. Hospital mein bhi yahi sawaal hai: kya zaroori tha, kya extra?'],
  number: [
    'Example: a dengue stay of 4 days was needed, and the family stayed 7 days "to be safe". At ₹8,000 a day, the 3 extra days are ₹24,000. The company may cut that part.',
    'उदाहरण: डेंगू में 4 दिन की भर्ती आवश्यक थी, परिवार "सावधानी" में 7 दिन रुका। ₹8,000 प्रतिदिन से 3 अतिरिक्त दिन ₹24,000 के हुए। कंपनी यह भाग काट सकती है।',
    'मान लो डेंगू में 4 दिन एडमिट रहना ज़रूरी था, फैमिली "सेफ्टी के लिए" 7 दिन रुकी। ₹8,000 रोज़ के हिसाब से 3 एक्स्ट्रा दिन ₹24,000 के हुए। कंपनी इतना काट सकती है।',
    'Maan lo dengue mein 4 din admit rehna zaroori tha, family "safety ke liye" 7 din ruki. ₹8,000 roz ke hisaab se 3 extra din ₹24,000 ke hue. Company itna kaat sakti hai.'],
  clause: { text: 'Medically Necessary Treatment means any treatment, tests, medication, or stay in Hospital or part of a stay in Hospital which: a. is required for the medical management of the Illness or Injury suffered by the insured; b. must not exceed the level of care necessary to provide safe, adequate and appropriate medical care in scope, duration, or intensity; c. must have been prescribed by a Medical Practitioner; d. must conform to the professional standards widely accepted in international medical practice or by the medical community in India.', source: 'paperA',
    said: [
      'चिकित्सकीय रूप से आवश्यक इलाज का अर्थ है ऐसा इलाज, जाँच, दवा, अस्पताल में भर्ती या भर्ती का कोई भाग जो: a. बीमित व्यक्ति की बीमारी या चोट के इलाज के लिए आवश्यक हो; b. दायरे, अवधि या तीव्रता में सुरक्षित, पर्याप्त और उचित देखभाल के आवश्यक स्तर से अधिक न हो; c. डॉक्टर द्वारा लिखा गया हो; d. अंतरराष्ट्रीय चिकित्सा पद्धति या भारत के चिकित्सा समुदाय में व्यापक रूप से मान्य पेशेवर मानकों के अनुरूप हो।',
      'मेडिकली ज़रूरी इलाज मतलब ऐसा इलाज, टेस्ट, दवाई, हॉस्पिटल में रहना या उसका कोई हिस्सा जो: a. पॉलिसी वाले की बीमारी या चोट ठीक करने के लिए ज़रूरी हो; b. कितना, कितने दिन और कितना तगड़ा, इन सब में सेफ, पूरी और ठीक देखभाल जितना ही हो, उससे ज़्यादा नहीं; c. डॉक्टर ने लिखा हो; d. दुनिया भर के या इंडिया के डॉक्टरों में आमतौर पर माने जाने वाले तरीके के हिसाब से हो।',
      'Medically zaroori ilaaj matlab aisa ilaaj, test, dawai, hospital mein rehna ya uska koi hissa jo: a. policy wale ki bimari ya chot theek karne ke liye zaroori ho; b. kitna, kitne din aur kitna tagda, in sab mein safe, poori aur theek dekhbhaal jitna hi ho, usse zyada nahi; c. doctor ne likha ho; d. duniya bhar ke ya India ke doctoron mein aam taur par maane jaane wale tareeke ke hisaab se ho.'],
    plain: ['Four checks: needed for this illness, not more than needed, written by a doctor, and done in an accepted way.', 'चार जाँच: इस बीमारी के लिए आवश्यक, आवश्यकता से अधिक नहीं, डॉक्टर का लिखा, और मान्य तरीक़े से।', 'चार चीज़ें: इसी बीमारी के लिए ज़रूरी, ज़रूरत से ज़्यादा नहीं, डॉक्टर का लिखा हुआ, और सही माने हुए तरीके से।', 'Chaar cheezein: isi bimari ke liye zaroori, zaroorat se zyada nahi, doctor ka likha hua, aur sahi maane hue tareeke se.'] },
  trap: [
    'The most common problem is a thin paper file, not a wrong treatment. "Patient admitted for observation" is weak. "Admitted because oxygen was low and medicine had to go through a drip" is strong.',
    'सबसे आम समस्या ग़लत इलाज नहीं, कमज़ोर काग़ज़ हैं। "निगरानी के लिए भर्ती" कमज़ोर है। "ऑक्सीजन कम थी और ड्रिप से दवा देनी थी, इसलिए भर्ती" मज़बूत है।',
    'सबसे आम दिक्कत गलत इलाज नहीं, कमज़ोर पेपर हैं। "ऑब्ज़र्वेशन के लिए एडमिट" कमज़ोर है। "ऑक्सीजन कम थी और ड्रिप से दवाई देनी थी, इसलिए एडमिट" मज़बूत है।',
    'Sabse aam dikkat galat ilaaj nahi, kamzor paper hain. "Observation ke liye admit" kamzor hai. "Oxygen kam thi aur drip se dawai deni thi, isliye admit" mazboot hai.'],
  ask: [
    'To the doctor: please write why I must be admitted and why for so many days. To the company: is my admission approved for all these days?',
    'डॉक्टर से: कृपया लिखिए कि भर्ती क्यों आवश्यक है और इतने दिन क्यों। कंपनी से: क्या इन सभी दिनों की मंज़ूरी है?',
    'डॉक्टर से: लिख दीजिए कि एडमिट होना क्यों ज़रूरी है और इतने दिन क्यों। कंपनी से: इन सारे दिनों की मंज़ूरी है क्या?',
    'Doctor se: likh dijiye ki admit hona kyun zaroori hai aur itne din kyun. Company se: in saare dinon ki manzoori hai kya?'],
  quiz: [
    { q: ['You want to be admitted for a full body check-up. Will a normal claim be paid?', 'आप पूरे शरीर की जाँच के लिए भर्ती होना चाहते हैं। क्या सामान्य दावा मिलेगा?', 'फुल बॉडी चेकअप के लिए एडमिट होना है। नॉर्मल क्लेम मिलेगा क्या?', 'Full body check-up ke liye admit hona hai. Normal claim milega kya?'],
      a: [['Yes', 'हाँ', 'हाँ', 'Haan'], ['Usually no, tests do not need a bed', 'प्रायः नहीं, जाँच के लिए बिस्तर आवश्यक नहीं', 'आमतौर पर नहीं, टेस्ट के लिए बेड नहीं चाहिए', 'Aam taur par nahi, test ke liye bed nahi chahiye']], right: 1,
      why: ['A stay only for tests fails the "needed" check.', 'केवल जाँच के लिए भर्ती "आवश्यक" नहीं मानी जाती।', 'सिर्फ टेस्ट के लिए एडमिट होना "ज़रूरी" में नहीं आता।', 'Sirf test ke liye admit hona "zaroori" mein nahi aata.'] },
    { q: ['What makes your claim strongest?', 'आपका दावा सबसे मज़बूत किससे होता है?', 'क्लेम सबसे मज़बूत किससे होता है?', 'Claim sabse mazboot kisse hota hai?'],
      a: [['A doctor\'s note with the reason', 'कारण लिखा डॉक्टर का नोट', 'डॉक्टर का नोट, जिसमें कारण लिखा हो', 'Doctor ka note, jismein kaaran likha ho'], ['An expensive room', 'महँगा कमरा', 'महंगा रूम', 'Mehnga room'], ['A longer stay', 'लंबी भर्ती', 'ज़्यादा दिन रुकना', 'Zyada din rukna']], right: 0,
      why: ['The company reads papers. The reason must be on paper.', 'कंपनी काग़ज़ पढ़ती है। कारण काग़ज़ पर होना चाहिए।', 'कंपनी पेपर पढ़ती है। कारण पेपर पर होना चाहिए।', 'Company paper padhti hai. Kaaran paper par hona chahiye.'] },
  ],
} satisfies Term;
