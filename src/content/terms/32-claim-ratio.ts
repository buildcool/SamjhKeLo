import type { Term } from '../../data/schema';
export default {
  id: 'claim-ratio', level: 3, order: 1, visual: 'claimRate', checked: '2026-12-23',
  name: ['Claim settlement ratio', 'दावा निपटान अनुपात', 'क्लेम सेटलमेंट रेश्यो', 'Claim settlement ratio'],
  line: ['Out of 100 claims, how many were paid. It counts papers, not rupees.', '100 में से कितने दावों का भुगतान हुआ। यह काग़ज़ गिनता है, रुपये नहीं।', '100 में से कितने क्लेम पास हुए। ये पेपर गिनता है, रुपये नहीं।', '100 mein se kitne claim pass hue. Ye paper ginta hai, rupaye nahi.'],
  story: [
    'A student says, "I answered 95 of 100 questions!" But the 5 left out carried half the marks. A claim ratio can hide the same thing.',
    'एक छात्र कहता है, "मैंने 100 में से 95 प्रश्न किए!" पर छूटे हुए 5 प्रश्नों के आधे अंक थे। दावा अनुपात भी यही बात छिपा सकता है।',
    'एक स्टूडेंट बोला, "मैंने 100 में से 95 सवाल कर दिए!" पर जो 5 छूटे, आधे नंबर उन्हीं के थे। क्लेम रेश्यो में भी यही बात छुपी हो सकती है।',
    'Ek student bola, "Maine 100 mein se 95 sawaal kar diye!" Par jo 5 chhoote, aadhe number unhi ke the. Claim ratio mein bhi yahi baat chhupi ho sakti hai.'],
  number: [
    'In 2024-25, Indian companies paid about 87 of every 100 health claims. In money they paid about ₹71 of every ₹100 asked. Same year, same claims, two very different numbers.',
    '2024-25 में भारतीय कंपनियों ने हर 100 में से लगभग 87 स्वास्थ्य दावे चुकाए। राशि में, माँगे गए हर ₹100 में से लगभग ₹71 दिए। वही वर्ष, वही दावे, दो बहुत अलग संख्याएँ।',
    '2024-25 में इंडिया की कंपनियों ने हर 100 में से करीब 87 हेल्थ क्लेम पास किए। पैसों में देखो, तो मांगे गए हर ₹100 में से करीब ₹71 दिए। वही साल, वही क्लेम, दो एकदम अलग नंबर।',
    '2024-25 mein India ki companiyon ne har 100 mein se kareeb 87 health claim pass kiye. Paison mein dekho, toh maange gaye har ₹100 mein se kareeb ₹71 diye. Wahi saal, wahi claim, do ekdum alag number.'],
  clause: { text: 'In case, the claim is repudiated or disallowed partially, details shall be conveyed to the claimant along with full details giving reference to the specific terms and conditions of the policy document.', source: 'irdai2024',
    said: [
      'यदि दावा अस्वीकार किया जाता है या उसका कुछ भाग नहीं दिया जाता, तो दावा करने वाले को पूरा विवरण बताया जाएगा, पॉलिसी दस्तावेज़ की संबंधित शर्त का उल्लेख करते हुए।',
      'अगर क्लेम रिजेक्ट हुआ या उसका कुछ हिस्सा काटा गया, तो क्लेम करने वाले को पूरी डिटेल बतानी होगी, और ये भी कि पॉलिसी के पेपर की कौन सी शर्त की वजह से ऐसा हुआ।',
      'Agar claim reject hua ya uska kuch hissa kaata gaya, toh claim karne wale ko poori detail batani hogi, aur ye bhi ki policy ke paper ki kaun si shart ki wajah se aisa hua.'],
    plain: ['The company must tell you exactly which line of your policy it used to cut or refuse.', 'कंपनी को बताना होगा कि उसने पॉलिसी की किस पंक्ति के आधार पर कटौती या अस्वीकृति की।', 'कंपनी को बताना पड़ेगा कि पॉलिसी की कौन सी लाइन देखकर पैसा काटा या मना किया।', 'Company ko batana padega ki policy ki kaun si line dekhkar paisa kaata ya mana kiya.'] },
  trap: [
    'Advertisements often show a number like 98% without saying what it counts. It may leave out claims still waiting, count part payment as paid, or come from a different year.',
    'विज्ञापनों में प्रायः 98% जैसी संख्या होती है, पर यह नहीं बताते कि गिना क्या गया। हो सकता है लंबित दावे छोड़े गए हों, आंशिक भुगतान को पूरा माना हो, या वर्ष दूसरा हो।',
    'ऐड में अक्सर 98% जैसा नंबर दिखाते हैं, पर ये नहीं बताते कि गिना क्या है। हो सकता है पेंडिंग क्लेम छोड़ दिए हों, आधे पैसे को भी पास मान लिया हो, या साल ही दूसरा हो।',
    'Ad mein aksar 98% jaisa number dikhate hain, par ye nahi batate ki gina kya hai. Ho sakta hai pending claim chhod diye hon, aadhe paise ko bhi pass maan liya ho, ya saal hi doosra ho.'],
  ask: [
    'What is your claim record by number, and also by money? For which year? Are part-paid and pending claims counted?',
    'संख्या के आधार पर आपका दावा रिकॉर्ड क्या है, और राशि के आधार पर? किस वर्ष का? क्या आंशिक और लंबित दावे गिने गए हैं?',
    'क्लेम का रिकॉर्ड गिनती में कितना है, और पैसों में कितना? कौन से साल का? आधे मिले और पेंडिंग वाले क्लेम गिने हैं क्या?',
    'Claim ka record ginti mein kitna hai, aur paison mein kitna? Kaun se saal ka? Aadhe mile aur pending wale claim gine hain kya?'],
  quiz: [
    { q: ['A company pays 95 of 100 claims. Does it mean it paid 95% of the money asked?', 'कंपनी 100 में से 95 दावे चुकाती है। क्या इसका अर्थ है कि माँगी गई राशि का 95% दिया?', 'कंपनी ने 100 में से 95 क्लेम पास किए। मतलब मांगे गए पैसे का 95% दे दिया?', 'Company ne 100 mein se 95 claim pass kiye. Matlab maange gaye paise ka 95% de diya?'],
      a: [['Yes, always', 'हाँ, हमेशा', 'हाँ, हमेशा', 'Haan, hamesha'], ['No, the refused ones may be the big ones', 'नहीं, अस्वीकृत दावे बड़े हो सकते हैं', 'नहीं, जो रिजेक्ट हुए वो बड़े हो सकते हैं', 'Nahi, jo reject hue woh bade ho sakte hain']], right: 1,
      why: ['The ratio counts papers. One big paper weighs the same as one small paper.', 'अनुपात काग़ज़ गिनता है। बड़ा और छोटा काग़ज़ बराबर गिने जाते हैं।', 'रेश्यो पेपर गिनता है। बड़ा पेपर हो या छोटा, गिनती एक ही।', 'Ratio paper ginta hai. Bada paper ho ya chhota, ginti ek hi.'] },
    { q: ['Your claim was cut. What must the company give you?', 'आपके दावे में कटौती हुई। कंपनी को क्या देना होगा?', 'आपके क्लेम में से पैसा कट गया। कंपनी को क्या बताना होगा?', 'Aapke claim mein se paisa kat gaya. Company ko kya batana hoga?'],
      a: [['The exact policy condition it used', 'पॉलिसी की वह शर्त जिसका उपयोग हुआ', 'पॉलिसी की वो शर्त जिससे पैसा काटा', 'Policy ki woh shart jisse paisa kaata'], ['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi'], ['Only a phone call', 'केवल एक फ़ोन कॉल', 'बस एक फोन कॉल', 'Bas ek phone call']], right: 0,
      why: ['This is an official rule. Ask for it in writing.', 'यह आधिकारिक नियम है। इसे लिखित में माँगिए।', 'ये सरकारी नियम है। लिखकर मांगो।', 'Ye official rule hai. Likhkar maango.'] },
  ],
} satisfies Term;
