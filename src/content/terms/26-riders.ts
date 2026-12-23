import type { Term } from '../../data/schema';
export default {
  id: 'riders', level: 2, order: 12, visual: 'riders', checked: '2026-12-23', sources: ['irdai2024', 'paperC'],
  name: ['Riders and add-ons', 'राइडर और ऐड-ऑन', 'राइडर और ऐड-ऑन', 'Rider aur add-on'],
  line: ['Extra cover that you can add to a basic policy by paying a little more.', 'अतिरिक्त कवर, जिसे थोड़ा अधिक भुगतान करके मूल पॉलिसी में जोड़ा जा सकता है।', 'एक्स्ट्रा कवर, जो थोड़े ज़्यादा पैसे देकर बेसिक पॉलिसी में जोड़ सकते हो।', 'Extra cover, jo thode zyada paise dekar basic policy mein jod sakte ho.'],
  story: [
    'You order a thali for ₹150. The waiter asks, "Extra paneer? Sweet? Lassi?" Each one looks cheap. The bill comes to ₹390. Some extras you enjoyed, some you did not even finish. Add-ons are those extras.',
    'आपने ₹150 की थाली मँगाई। वेटर पूछता है, "अतिरिक्त पनीर? मिठाई? लस्सी?" हर चीज़ सस्ती लगती है। बिल ₹390 आता है। कुछ चीज़ें अच्छी लगीं, कुछ पूरी खाई भी नहीं। ऐड-ऑन वही अतिरिक्त चीज़ें हैं।',
    'आपने ₹150 की थाली मंगाई। वेटर पूछता है, "एक्स्ट्रा पनीर? मिठाई? लस्सी?" अलग-अलग सब सस्ता लगता है। बिल आया ₹390 का। कुछ चीज़ें मस्त थीं, कुछ पूरी खाई भी नहीं। ऐड-ऑन वही एक्स्ट्रा हैं।',
    'Aapne ₹150 ki thali mangayi. Waiter poochhta hai, "Extra paneer? Mithai? Lassi?" Alag-alag sab sasta lagta hai. Bill aaya ₹390 ka. Kuch cheezein mast thi, kuch poori khaayi bhi nahi. Add-on wahi extra hain.'],
  number: [
    'Example: the basic policy is ₹14,000 a year. Cover for gloves and small items adds ₹900, so ₹14,900. An OPD add-on of ₹5,500 takes it to ₹20,400, but it can give back at most ₹5,000.',
    'उदाहरण: मूल पॉलिसी ₹14,000 प्रति वर्ष है। दस्ताने और छोटी वस्तुओं का कवर ₹900 जोड़ता है, यानी ₹14,900। ₹5,500 का OPD ऐड-ऑन इसे ₹20,400 कर देता है, पर वह अधिकतम ₹5,000 ही लौटा सकता है।',
    'मान लो बेसिक पॉलिसी साल की ₹14,000 की है। दस्ताने और छोटे सामान का कवर ₹900 का, यानी ₹14,900। ₹5,500 का OPD ऐड-ऑन लिया तो ₹20,400, पर वो ज़्यादा से ज़्यादा ₹5,000 ही वापस देगा।',
    'Maan lo basic policy saal ki ₹14,000 ki hai. Dastane aur chhote saamaan ka cover ₹900 ka, yaani ₹14,900. ₹5,500 ka OPD add-on liya toh ₹20,400, par woh zyada se zyada ₹5,000 hi wapas dega.'],
  clause: { text: 'We will cover non-payable items mentioned in ‘List I – Expenses not covered’ of Annexure I’.', source: 'paperA',
    said: [
      'हम परिशिष्ट I की "सूची I: ख़र्च जो शामिल नहीं हैं" में लिखी उन वस्तुओं का भुगतान करेंगे जिनका पैसा सामान्यतः नहीं मिलता।',
      'एनेक्सचर I की "लिस्ट I: जो खर्चे कवर नहीं हैं" में लिखी जिन चीज़ों का पैसा वैसे नहीं मिलता, वो हम देंगे।',
      'Annexure I ki "List I: jo kharche cover nahi hain" mein likhi jin cheezon ka paisa waise nahi milta, woh hum denge.'],
    plain: ['This add-on pays for gloves, masks and other small things that the normal policy leaves out.', 'यह ऐड-ऑन दस्ताने, मास्क और ऐसी छोटी वस्तुओं का भुगतान करता है जो सामान्य पॉलिसी छोड़ देती है।', 'ये ऐड-ऑन दस्ताने, मास्क जैसी छोटी चीज़ों का पैसा देता है, जो नॉर्मल पॉलिसी में नहीं मिलता।', 'Ye add-on dastane, mask jaisi chhoti cheezon ka paisa deta hai, jo normal policy mein nahi milta.'] },
  trap: [
    'Sometimes the "add-on" only removes a problem that the basic plan has. For example, you pay extra to remove a low room limit or a co-pay. Another plan may not have that problem at all. Compare the full price of both, with the same benefits.',
    'कभी-कभी "ऐड-ऑन" केवल मूल प्लान की कमी हटाता है। जैसे कम कमरा सीमा या को-पे हटाने के लिए आप अधिक देते हैं। किसी दूसरे प्लान में वह कमी हो ही नहीं सकती है। समान लाभ के साथ दोनों का पूरा मूल्य मिलाइए।',
    'कई बार "ऐड-ऑन" बस बेसिक प्लान की कमी हटाता है। जैसे छोटी रूम लिमिट या को-पे हटाने के एक्स्ट्रा पैसे। हो सकता है दूसरे प्लान में वो कमी हो ही नहीं। एक जैसे फायदों के साथ दोनों का पूरा दाम मिलाओ।',
    'Kai baar "add-on" bas basic plan ki kami hatata hai. Jaise chhoti room limit ya co-pay hatane ke extra paise. Ho sakta hai doosre plan mein woh kami ho hi nahi. Ek jaise faydon ke saath dono ka poora daam milao.'],
  ask: [
    'What does the policy cost without any add-on? What does each one cost, and what is the most it can give me? Can I remove it next year?',
    'बिना ऐड-ऑन पॉलिसी का मूल्य क्या है? हर एक का मूल्य क्या है और वह अधिकतम कितना दे सकता है? क्या अगले वर्ष हटा सकते हैं?',
    'बिना ऐड-ऑन के पॉलिसी कितने की है? हर एक का दाम कितना है, और ज़्यादा से ज़्यादा कितना देगा? अगले साल हटा सकते हैं क्या?',
    'Bina add-on ke policy kitne ki hai? Har ek ka daam kitna hai, aur zyada se zyada kitna dega? Agle saal hata sakte hain kya?'],
  quiz: [
    { q: ['An agent adds 4 add-ons to your quote. What do you do first?', 'एजेंट आपके मूल्य में 4 ऐड-ऑन जोड़ देता है। आप सबसे पहले क्या करेंगे?', 'एजेंट ने आपके दाम में 4 ऐड-ऑन जोड़ दिए। सबसे पहले क्या करोगे?', 'Agent ne aapke daam mein 4 add-on jod diye. Sabse pehle kya karoge?'],
      a: [['Ask for the price of each one separately', 'हर एक का अलग मूल्य पूछेंगे', 'हर एक का दाम अलग-अलग पूछूँगा', 'Har ek ka daam alag-alag poochhunga'], ['Take them all to be safe', 'सुरक्षा के लिए सब ले लेंगे', 'सेफ रहने के लिए सब ले लूँगा', 'Safe rehne ke liye sab le lunga'], ['Say no to insurance', 'बीमा से मना कर देंगे', 'इंश्योरेंस को ही मना कर दूँगा', 'Insurance ko hi mana kar dunga']], right: 0,
      why: ['Then you can see which one is worth its price.', 'तब पता चलेगा कि कौन सा अपने मूल्य के योग्य है।', 'तब पता चलेगा कि किसमें फायदा है।', 'Tab pata chalega ki kisme fayda hai.'] },
    { q: ['Which add-on helps in almost every hospital stay?', 'कौन सा ऐड-ऑन लगभग हर भर्ती में काम आता है?', 'कौन सा ऐड-ऑन लगभग हर बार एडमिट होने पर काम आता है?', 'Kaun sa add-on lagbhag har baar admit hone par kaam aata hai?'],
      a: [['Birth cover for a 60-year-old', '60 वर्ष के व्यक्ति के लिए प्रसव कवर', '60 साल वाले के लिए डिलीवरी कवर', '60 saal wale ke liye delivery cover'], ['Cover for gloves, masks and small items', 'दस्ताने, मास्क और छोटी वस्तुओं का कवर', 'दस्ताने, मास्क और छोटे सामान का कवर', 'Dastane, mask aur chhote saamaan ka cover'], ['Treatment in another country', 'दूसरे देश में इलाज', 'दूसरे देश में इलाज', 'Doosre desh mein ilaaj']], right: 1,
      why: ['Such items are in almost every bill and are usually not paid.', 'ऐसी वस्तुएँ लगभग हर बिल में होती हैं और प्रायः उनका पैसा नहीं मिलता।', 'ये चीज़ें लगभग हर बिल में होती हैं और इनका पैसा अक्सर नहीं मिलता।', 'Ye cheezein lagbhag har bill mein hoti hain aur inka paisa aksar nahi milta.'] },
  ],
} satisfies Term;
