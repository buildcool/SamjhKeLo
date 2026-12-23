import type { Term } from '../../data/schema';
export default {
  id: 'five-year-rule', level: 3, order: 4, visual: 'fiveYear', checked: '2026-12-23', sources: ['irdai2024'],
  name: ['5-year rule (moratorium)', '5 वर्ष का नियम (मोरेटोरियम)', '5 साल वाला रूल (मोरेटोरियम)', '5 saal wala rule (moratorium)'],
  line: ['After 5 years without a break, the company cannot refuse a claim because of a mistake in your old form.', 'बिना रुकावट 5 वर्ष के बाद कंपनी पुराने फ़ॉर्म की भूल के कारण दावा अस्वीकार नहीं कर सकती।', 'बिना गैप के 5 साल हो गए, तो कंपनी पुराने फॉर्म की गलती पर क्लेम मना नहीं कर सकती।', 'Bina gap ke 5 saal ho gaye, toh company purane form ki galti par claim mana nahi kar sakti.'],
  story: [
    'A new tenant is checked again and again. After 5 good years nobody opens the old papers, unless there was real cheating. Your policy earns the same trust.',
    'नए किरायेदार की बार-बार जाँच होती है। 5 अच्छे वर्षों के बाद कोई पुराने काग़ज़ नहीं खोलता, जब तक असली धोखा न हो। आपकी पॉलिसी भी यही भरोसा कमाती है।',
    'नए किरायेदार की बार-बार जाँच होती है। 5 साल ठीक से निकल गए, तो पुराने पेपर कोई नहीं खोलता, जब तक असली धोखा न हो। पॉलिसी भी ऐसे ही भरोसा कमाती है।',
    'Naye kirayedaar ki baar-baar jaanch hoti hai. 5 saal theek se nikal gaye, toh purane paper koi nahi kholta, jab tak asli dhokha na ho. Policy bhi aise hi bharosa kamaati hai.'],
  number: [
    'You had ₹5 lakh for 5 years, then raised it to ₹10 lakh. The old ₹5 lakh is protected today. The new ₹5 lakh starts its own 5 years.',
    'आपके पास 5 वर्ष से ₹5 लाख थे, फिर ₹10 लाख किए। पुराने ₹5 लाख आज सुरक्षित हैं। नए ₹5 लाख के अपने 5 वर्ष शुरू होते हैं।',
    '5 साल से ₹5 लाख का कवर था, फिर ₹10 लाख किया। पुराने ₹5 लाख आज सेफ हैं। नए वाले ₹5 लाख के अपने 5 साल अब शुरू होंगे।',
    '5 saal se ₹5 lakh ka cover tha, phir ₹10 lakh kiya. Purane ₹5 lakh aaj safe hain. Naye wale ₹5 lakh ke apne 5 saal ab shuru honge.'],
  clause: { text: 'After completion of sixty continuous months of coverage (including portability and migration) in health insurance policy, no policy and claim shall be contestable by the insurer on the grounds of non-disclosure, misrepresentation, except on grounds of established fraud.', source: 'paperA',
    said: [
      'स्वास्थ्य बीमा पॉलिसी में लगातार साठ महीने का कवर पूरा होने पर (पोर्ट और माइग्रेशन सहित), बीमा कंपनी तथ्य न बताने या ग़लत बताने के आधार पर किसी पॉलिसी या दावे को चुनौती नहीं दे सकती, सिद्ध धोखाधड़ी को छोड़कर।',
      'हेल्थ पॉलिसी में लगातार साठ महीने का कवर पूरा हो गया (पोर्ट और माइग्रेशन मिलाकर), तो कंपनी ये बोलकर पॉलिसी या क्लेम पर सवाल नहीं उठा सकती कि बात नहीं बताई या गलत बताई। बस साबित हुए धोखे में उठा सकती है।',
      'Health policy mein lagataar saath mahine ka cover poora ho gaya (port aur migration milakar), toh company ye bolkar policy ya claim par sawaal nahi utha sakti ki baat nahi batayi ya galat batayi. Bas saabit hue dhokhe mein utha sakti hai.'],
    plain: ['Sixty months is 5 years. Years from your earlier company count too.', 'साठ महीने यानी 5 वर्ष। पिछली कंपनी के वर्ष भी गिने जाते हैं।', 'साठ महीने मतलब 5 साल। पिछली कंपनी वाले साल भी गिने जाते हैं।', 'Saath mahine matlab 5 saal. Pichhli company wale saal bhi gine jaate hain.'] },
  trap: [
    'This rule does not remove limits. Co-pay, room limit and things the policy never covers stay the same after 5 years. And one missed renewal starts the count from zero.',
    'यह नियम सीमाएँ नहीं हटाता। को-पे, कमरे की सीमा और जो कभी शामिल नहीं है, 5 वर्ष बाद भी वैसे ही रहते हैं। एक नवीनीकरण छूटा, तो गिनती फिर शून्य से।',
    'ये रूल लिमिट नहीं हटाता। को-पे, रूम लिमिट और जो चीज़ कभी कवर ही नहीं है, वो 5 साल बाद भी वैसी ही रहेगी। और एक रिन्यूअल छूटा, तो गिनती फिर ज़ीरो से।',
    'Ye rule limit nahi hatata. Co-pay, room limit aur jo cheez kabhi cover hi nahi hai, woh 5 saal baad bhi waisi hi rahegi. Aur ek renewal chhoota, toh ginti phir zero se.'],
  ask: [
    'How many months have I completed for this rule? Are my years from the old company counted? Is it written on my policy?',
    'इस नियम के लिए मेरे कितने महीने पूरे हुए? क्या पुरानी कंपनी के वर्ष गिने गए हैं? क्या यह मेरी पॉलिसी पर लिखा है?',
    'इस रूल के लिए मेरे कितने महीने पूरे हुए? पुरानी कंपनी वाले साल गिने हैं क्या? पॉलिसी पर लिखा है क्या?',
    'Is rule ke liye mere kitne mahine poore hue? Purani company wale saal gine hain kya? Policy par likha hai kya?'],
  quiz: [
    { q: ['3 years in company 1, then ported and 2 years in company 2. Is the 5-year rule complete?', 'कंपनी 1 में 3 वर्ष, फिर पोर्ट करके कंपनी 2 में 2 वर्ष। क्या 5 वर्ष का नियम पूरा हुआ?', 'कंपनी 1 में 3 साल, फिर पोर्ट करके कंपनी 2 में 2 साल। 5 साल वाला रूल पूरा हुआ क्या?', 'Company 1 mein 3 saal, phir port karke company 2 mein 2 saal. 5 saal wala rule poora hua kya?'],
      a: [['Yes, ported years count', 'हाँ, पोर्ट के वर्ष गिने जाते हैं', 'हाँ, पोर्ट वाले साल गिने जाते हैं', 'Haan, port wale saal gine jaate hain'], ['No, only the new company counts', 'नहीं, केवल नई कंपनी गिनी जाती है', 'नहीं, बस नई कंपनी वाले गिनते हैं', 'Nahi, bas nayi company wale ginte hain']], right: 0,
      why: ['The rule says "including portability and migration".', 'नियम में "पोर्ट और माइग्रेशन सहित" लिखा है।', 'रूल में "पोर्ट और माइग्रेशन मिलाकर" लिखा है।', 'Rule mein "port aur migration milakar" likha hai.'] },
    { q: ['After 5 years, does the 20% co-pay go away?', '5 वर्ष बाद क्या 20% को-पे हट जाता है?', '5 साल बाद 20% को-पे हट जाता है क्या?', '5 saal baad 20% co-pay hat jaata hai kya?'],
      a: [['Yes', 'हाँ', 'हाँ', 'Haan'], ['No, limits stay', 'नहीं, सीमाएँ रहती हैं', 'नहीं, लिमिट वैसी ही रहती है', 'Nahi, limit waisi hi rehti hai'], ['Only half of it', 'केवल आधा', 'बस आधा', 'Bas aadha']], right: 1,
      why: ['The rule is only about old facts in the form.', 'यह नियम केवल फ़ॉर्म की पुरानी जानकारी के बारे में है।', 'ये रूल सिर्फ फॉर्म की पुरानी बातों के लिए है।', 'Ye rule sirf form ki purani baaton ke liye hai.'] },
  ],
} satisfies Term;
