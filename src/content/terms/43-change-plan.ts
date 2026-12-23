import type { Term } from '../../data/schema';
export default {
  id: 'change-plan', level: 3, order: 12, visual: 'changePlan', checked: '2026-12-23',
  name: ['Changing plan in the same company', 'उसी कंपनी में योजना बदलना', 'उसी कंपनी में प्लान बदलना', 'Usi company mein plan badalna'],
  line: ['Move to a better plan of the same company and keep your finished waiting. The paper calls it "migration".', 'उसी कंपनी की बेहतर योजना में जाइए और पूरी की प्रतीक्षा साथ रखिए। दस्तावेज़ इसे "माइग्रेशन" कहता है।', 'उसी कंपनी के अच्छे प्लान में जाओ और कटी हुई वेटिंग साथ रखो। पेपर में इसे "माइग्रेशन" बोलते हैं।', 'Usi company ke achhe plan mein jao aur kati hui waiting saath rakho. Paper mein ise "migration" bolte hain.'],
  story: [
    'You move from class A to class B in the same school. Your finished exams still count. But if you leave and take admission as a new student, you start again.',
    'आप उसी स्कूल में सेक्शन A से B में जाते हैं। दी हुई परीक्षाएँ गिनी जाती हैं। पर स्कूल छोड़कर नए छात्र की तरह प्रवेश लें, तो फिर शुरू से।',
    'आप उसी स्कूल में सेक्शन A से B में गए। दिए हुए एग्ज़ाम गिने जाएँगे। पर स्कूल छोड़कर नए स्टूडेंट की तरह एडमिशन लिया, तो फिर शुरू से।',
    'Aap usi school mein section A se B mein gaye. Diye hue exam gine jayenge. Par school chhodkar naye student ki tarah admission liya, toh phir shuru se.'],
  number: [
    'You finished 24 of 36 months of waiting for diabetes. With migration 12 months are left. If you buy the new plan as a new customer, all 36 months start again.',
    'मधुमेह की 36 में से 24 महीने की प्रतीक्षा पूरी हुई। माइग्रेशन से 12 महीने शेष हैं। नई योजना नए ग्राहक की तरह लें, तो पूरे 36 महीने फिर से।',
    'शुगर की 36 में से 24 महीने की वेटिंग कट गई। माइग्रेशन किया, तो 12 महीने बाकी। नया प्लान नए कस्टमर की तरह लिया, तो पूरे 36 महीने फिर से।',
    'Sugar ki 36 mein se 24 mahine ki waiting kat gayi. Migration kiya, toh 12 mahine baaki. Naya plan naye customer ki tarah liya, toh poore 36 mahine phir se.'],
  clause: { text: 'In case of migration of one policy to another with the same Insurer, the policyholder (including all members under family cover and group insurance policies) can transfer the credits gained to the extent of the Sum Insured, No Claim Bonus, Specific Waiting periods, waiting period for pre-existing diseases, Moratorium period etc. in the previous policy to the migrated policy.', source: 'paperA',
    said: [
      'उसी बीमा कंपनी में एक पॉलिसी से दूसरी में माइग्रेशन पर पॉलिसीधारक (पारिवारिक कवर और समूह बीमा पॉलिसियों के सभी सदस्यों सहित) पिछली पॉलिसी में अर्जित लाभ, बीमा राशि की सीमा तक, नई पॉलिसी में ले जा सकता है: नो क्लेम बोनस, विशिष्ट प्रतीक्षा अवधि, पुरानी बीमारियों की प्रतीक्षा अवधि, मोरेटोरियम अवधि आदि।',
      'उसी कंपनी में एक पॉलिसी से दूसरी में जाओ, तो पॉलिसी वाला (फैमिली कवर और ग्रुप पॉलिसी के सारे मेंबर भी) पिछली पॉलिसी में कमाई हुई चीज़ें, कवर जितनी हद तक, नई पॉलिसी में ले जा सकता है: नो क्लेम बोनस, खास बीमारियों की वेटिंग, पुरानी बीमारी की वेटिंग, मोरेटोरियम के साल वगैरह।',
      'Usi company mein ek policy se doosri mein jao, toh policy wala (family cover aur group policy ke saare member bhi) pichhli policy mein kamaayi hui cheezein, cover jitni had tak, nayi policy mein le ja sakta hai: no claim bonus, khaas bimariyon ki waiting, purani bimari ki waiting, moratorium ke saal vagairah.'],
    plain: ['Your years come along, but only for the old amount of cover. Extra cover starts fresh.', 'आपके वर्ष साथ आते हैं, पर केवल पुरानी बीमा राशि तक। बढ़ी हुई राशि नए सिरे से।', 'आपके साल साथ आते हैं, पर पुराने कवर जितने पर ही। बढ़ाया हुआ कवर नए सिरे से शुरू।', 'Aapke saal saath aate hain, par purane cover jitne par hi. Badhaya hua cover naye sire se shuru.'] },
  trap: [
    'If you are covered for less than 36 months, paper A lets the company check your health again before the move. Never cancel the old policy until the new one is in your hand.',
    '36 महीने से कम कवर हो, तो दस्तावेज़ A के अनुसार कंपनी बदलने से पहले स्वास्थ्य की फिर जाँच कर सकती है। नई पॉलिसी हाथ में आने तक पुरानी रद्द न कीजिए।',
    '36 महीने से कम हुए हैं, तो पेपर A में कंपनी बदलने से पहले सेहत दोबारा चेक कर सकती है। नई पॉलिसी हाथ में आने से पहले पुरानी कैंसिल मत करना।',
    '36 mahine se kam hue hain, toh paper A mein company badalne se pehle sehat dobara check kar sakti hai. Nayi policy haath mein aane se pehle purani cancel mat karna.'],
  ask: [
    'Which newer plans can I move to by migration? Will all my months be written on the new policy? How many days before renewal should I apply?',
    'माइग्रेशन से मैं किन नई योजनाओं में जा सकता/सकती हूँ? क्या मेरे सभी महीने नई पॉलिसी पर लिखे होंगे? नवीनीकरण से कितने दिन पहले आवेदन करना है?',
    'माइग्रेशन से कौन से नए प्लान में जा सकते हैं? मेरे सारे महीने नई पॉलिसी पर लिखे होंगे क्या? रिन्यूअल से कितने दिन पहले अप्लाई करना है?',
    'Migration se kaun se naye plan mein ja sakte hain? Mere saare mahine nayi policy par likhe honge kya? Renewal se kitne din pehle apply karna hai?'],
  quiz: [
    { q: ['You finished 18 of 36 months and migrate in the same company. How much waiting is left?', '36 में से 18 महीने पूरे हुए और उसी कंपनी में माइग्रेशन किया। कितनी प्रतीक्षा शेष है?', '36 में से 18 महीने कट गए, और उसी कंपनी में माइग्रेशन किया। कितनी वेटिंग बाकी?', '36 mein se 18 mahine kat gaye, aur usi company mein migration kiya. Kitni waiting baaki?'],
      a: [['36 months', '36 महीने', '36 महीने', '36 mahine'], ['18 months', '18 महीने', '18 महीने', '18 mahine'], ['Zero', 'शून्य', 'ज़ीरो', 'Zero']], right: 1,
      why: ['36 minus 18. The finished part comes along.', '36 में से 18 घटाइए। पूरा हुआ भाग साथ आता है।', '36 में से 18 घटाओ। कटा हुआ हिस्सा साथ आता है।', '36 mein se 18 ghatao. Kata hua hissa saath aata hai.'] },
    { q: ['When do you cancel the old policy?', 'पुरानी पॉलिसी कब रद्द करें?', 'पुरानी पॉलिसी कब बंद करें?', 'Purani policy kab band karein?'],
      a: [['Only after the new one is given', 'नई मिलने के बाद ही', 'नई मिल जाने के बाद ही', 'Nayi mil jaane ke baad hi'], ['On the day you apply', 'आवेदन के दिन', 'जिस दिन अप्लाई करो', 'Jis din apply karo']], right: 0,
      why: ['A gap can take away all your finished months.', 'बीच का ख़ाली समय आपके सारे महीने मिटा सकता है।', 'बीच में गैप आया, तो सारे महीने जा सकते हैं।', 'Beech mein gap aaya, toh saare mahine ja sakte hain.'] },
  ],
} satisfies Term;
