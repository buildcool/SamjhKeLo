import type { Term } from '../../data/schema';
export default {
  id: 'before-after', level: 1, order: 14, visual: 'timeline', checked: '2026-12-22',
  name: ['Bills before and after hospital', 'अस्पताल से पहले और बाद के बिल', 'हॉस्पिटल से पहले और बाद के बिल', 'Hospital se pehle aur baad ke bill'],
  line: ['Tests, doctor visits and medicines for the same illness, for some days before and after the hospital stay.', 'उसी बीमारी की जाँच, डॉक्टर और दवाओं का ख़र्च, भर्ती से कुछ दिन पहले और छुट्टी के कुछ दिन बाद तक।', 'उसी बीमारी के टेस्ट, डॉक्टर और दवाई का खर्चा, एडमिट होने से कुछ दिन पहले और छुट्टी के कुछ दिन बाद तक।', 'Usi bimari ke test, doctor aur dawai ka kharcha, admit hone se kuch din pehle aur chhutti ke kuch din baad tak.'],
  story: [
    'A wedding is one day, but the spending starts weeks before and goes on after it. A hospital stay is the same: first tests, then the stay, then medicines and check-ups. Many policies pay for all three parts, if you kept the bills.',
    'विवाह एक दिन का होता है, पर ख़र्च हफ़्तों पहले शुरू होकर बाद तक चलता है। अस्पताल भी ऐसा ही है: पहले जाँच, फिर भर्ती, फिर दवा और जाँच। कई पॉलिसियाँ तीनों भाग देती हैं, यदि बिल सँभालकर रखे हों।',
    'शादी एक दिन की होती है, पर खर्चा हफ्तों पहले शुरू होता है और बाद तक चलता है। हॉस्पिटल भी ऐसा ही है: पहले टेस्ट, फिर एडमिट, फिर दवाई और चेकअप। कई पॉलिसी तीनों का पैसा देती हैं, अगर बिल संभाल कर रखे हों।',
    'Shaadi ek din ki hoti hai, par kharcha hafton pehle shuru hota hai aur baad tak chalta hai. Hospital bhi aisa hi hai: pehle test, phir admit, phir dawai aur checkup. Kai policy teeno ka paisa deti hain, agar bill sambhal kar rakhe hon.'],
  number: [
    'One real policy pays 60 days before and 180 days after. A test 40 days before is inside. A check-up 200 days after is outside. Another real policy stops at 90 days after.',
    'एक वास्तविक पॉलिसी 60 दिन पहले और 180 दिन बाद तक देती है। 40 दिन पहले की जाँच शामिल है। 200 दिन बाद की जाँच नहीं। एक दूसरी वास्तविक पॉलिसी 90 दिन बाद रुक जाती है।',
    'एक असली पॉलिसी 60 दिन पहले और 180 दिन बाद तक देती है। 40 दिन पहले का टेस्ट अंदर है। 200 दिन बाद का चेकअप बाहर। एक दूसरी असली पॉलिसी 90 दिन पर ही रुक जाती है।',
    'Ek asli policy 60 din pehle aur 180 din baad tak deti hai. 40 din pehle ka test andar hai. 200 din baad ka checkup bahar. Ek doosri asli policy 90 din par hi ruk jaati hai.'],
  clause: { text: 'We will pay expenses incurred on consultations, medicines, physiotherapy, diagnostic tests for 60 days before the date of admission and 180 days after date of discharge IF these are related to the condition for which hospitalization claim is paid.', source: 'paperA',
    said: [
      'हम भर्ती की तारीख़ से 60 दिन पहले तक और छुट्टी की तारीख़ के 180 दिन बाद तक डॉक्टर के परामर्श, दवाओं, फ़िज़ियोथेरेपी और जाँचों का ख़र्च देंगे, यदि ये उसी बीमारी से जुड़े हों जिसके लिए अस्पताल में भर्ती होने का दावा चुकाया गया है।',
      'एडमिट होने की तारीख से 60 दिन पहले तक और छुट्टी की तारीख के 180 दिन बाद तक, हम डॉक्टर की फीस, दवाई, फिज़ियोथेरेपी और टेस्ट का खर्चा देंगे, अगर ये उसी बीमारी के हैं जिसका हॉस्पिटल वाला क्लेम दिया गया है।',
      'Admit hone ki tareekh se 60 din pehle tak aur chhutti ki tareekh ke 180 din baad tak, hum doctor ki fees, dawai, physiotherapy aur test ka kharcha denge, agar ye usi bimari ke hain jiska hospital wala claim diya gaya hai.'],
    plain: ['Same illness only, and only if the hospital claim itself was paid.', 'केवल वही बीमारी, और केवल तब जब अस्पताल का दावा स्वयं स्वीकृत हुआ हो।', 'सिर्फ़ वही बीमारी, और तभी जब हॉस्पिटल वाला क्लेम पास हुआ हो।', 'Sirf wahi bimari, aur tabhi jab hospital wala claim pass hua ho.'] },
  trap: [
    'Read the big "IF". If the hospital claim is refused, the bills before and after are refused too. And a tooth bill during those days is not part of a heart claim.',
    'बड़े "यदि" पर ध्यान दीजिए। अस्पताल का दावा अस्वीकार हुआ, तो पहले और बाद के बिल भी अस्वीकार होंगे। और उन दिनों का दाँत का बिल हृदय के दावे का भाग नहीं है।',
    'बड़े वाले "IF" को देखिए। हॉस्पिटल वाला क्लेम रिजेक्ट हुआ, तो पहले और बाद के बिल भी गए। और उन्हीं दिनों का दाँत का बिल, दिल वाले क्लेम में नहीं जुड़ेगा।',
    'Bade wale "IF" ko dekhiye. Hospital wala claim reject hua, toh pehle aur baad ke bill bhi gaye. Aur unhi dino ka daant ka bill, dil wale claim mein nahi judega.'],
  ask: [
    'How many days before and after are covered? By which date must I send the last bill?',
    'कितने दिन पहले और बाद तक शामिल है? अंतिम बिल किस तारीख़ तक भेजना है?',
    'कितने दिन पहले और बाद तक कवर है? आखिरी बिल किस तारीख तक भेजना है?',
    'Kitne din pehle aur baad tak cover hai? Aakhri bill kis taareekh tak bhejna hai?'],
  quiz: [
    { q: ['The policy says 60 days before and 180 days after. Which bill is paid?', 'पॉलिसी 60 दिन पहले और 180 दिन बाद कहती है। किस बिल का भुगतान होगा?', 'पॉलिसी में 60 दिन पहले और 180 दिन बाद लिखा है। कौन सा बिल मिलेगा?', 'Policy mein 60 din pehle aur 180 din baad likha hai. Kaunsa bill milega?'],
      a: [['A test 75 days before', '75 दिन पहले की जाँच', '75 दिन पहले का टेस्ट', '75 din pehle ka test'], ['Medicine for the same illness 120 days after', 'उसी बीमारी की दवा, 120 दिन बाद', 'उसी बीमारी की दवाई, 120 दिन बाद', 'Usi bimari ki dawai, 120 din baad'], ['A tooth filling 20 days after a heart operation', 'हृदय ऑपरेशन के 20 दिन बाद दाँत भरवाना', 'दिल के ऑपरेशन के 20 दिन बाद दाँत भरवाना', 'Dil ke operation ke 20 din baad daant bharwana']], right: 1,
      why: ['It is the same illness and inside 180 days.', 'बीमारी वही है और 180 दिनों के भीतर है।', 'बीमारी वही है और 180 दिन के अंदर है।', 'Bimari wahi hai aur 180 din ke andar hai.'] },
    { q: ['What is the simplest habit that saves this money?', 'यह पैसा बचाने की सबसे सरल आदत क्या है?', 'ये पैसा बचाने की सबसे आसान आदत क्या है?', 'Ye paisa bachane ki sabse aasaan aadat kya hai?'],
      a: [['Take a photo of every bill the same day', 'हर बिल की उसी दिन फ़ोटो लेना', 'हर बिल की उसी दिन फोटो खींच लेना', 'Har bill ki usi din photo kheench lena'], ['Throw small bills away', 'छोटे बिल फेंक देना', 'छोटे बिल फेंक देना', 'Chhote bill phenk dena'], ['Wait for the company to ask', 'कंपनी के पूछने की प्रतीक्षा', 'कंपनी के पूछने का इंतज़ार', 'Company ke poochne ka intezaar']], right: 0,
      why: ['Keep the original paper too. Many companies ask for it.', 'मूल काग़ज़ भी रखिए। कई कंपनियाँ उसे माँगती हैं।', 'ओरिजिनल पेपर भी रखिए। कई कंपनी वही मांगती हैं।', 'Original paper bhi rakhiye. Kai company wahi maangti hain.'] },
  ],
} satisfies Term;
