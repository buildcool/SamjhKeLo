import type { Term } from '../../data/schema';
export default {
  id: 'not-covered', level: 1, order: 13, visual: 'items', checked: '2026-12-22', sources: ['irdai2024'],
  name: ['What is not covered (exclusions)', 'क्या शामिल नहीं है (अपवर्जन)', 'क्या कवर नहीं है', 'Kya cover nahi hai'],
  line: ['Treatments and items for which the policy does not pay.', 'वे इलाज और वस्तुएँ जिनके लिए पॉलिसी भुगतान नहीं करती।', 'वो इलाज और चीज़ें जिनका पैसा पॉलिसी नहीं देती।', 'Woh ilaaj aur cheezein jinka paisa policy nahi deti.'],
  story: [
    'You buy a train ticket with a meal. The meal is included, but the chips and cold drink from the seller are not. In hospital also, the operation can be included while gloves, masks and food for visitors are extra.',
    'आप भोजन सहित रेल टिकट लेते हैं। भोजन शामिल है, पर फेरीवाले के चिप्स और ठंडा पेय नहीं। अस्पताल में भी ऑपरेशन शामिल हो सकता है, जबकि दस्ताने, मास्क और आगंतुकों का भोजन अलग।',
    'आपने खाने वाली ट्रेन टिकट ली। खाना शामिल है, पर वेंडर के चिप्स और कोल्ड ड्रिंक नहीं। हॉस्पिटल में भी ऑपरेशन कवर हो सकता है, पर ग्लव्स, मास्क और घरवालों का खाना अलग से।',
    'Aapne khaane wali train ticket li. Khaana shaamil hai, par vendor ke chips aur cold drink nahi. Hospital mein bhi operation cover ho sakta hai, par gloves, mask aur gharwalon ka khaana alag se.'],
  number: [
    'Example: a bill of ₹2,00,000 has ₹12,000 of gloves, masks, visitor food and phone charges. The policy looks at ₹1,88,000. The ₹12,000 is yours, even with cashless.',
    'उदाहरण: ₹2,00,000 के बिल में ₹12,000 दस्ताने, मास्क, आगंतुकों का भोजन और फ़ोन शुल्क है। पॉलिसी ₹1,88,000 पर विचार करेगी। ₹12,000 आपको देने होंगे, कैशलेस में भी।',
    'मान लो ₹2,00,000 के बिल में ₹12,000 के ग्लव्स, मास्क, घरवालों का खाना और फोन चार्ज हैं। पॉलिसी ₹1,88,000 ही देखेगी। ₹12,000 आपके, कैशलेस में भी।',
    'Maan lo ₹2,00,000 ke bill mein ₹12,000 ke gloves, mask, gharwalon ka khaana aur phone charge hain. Policy ₹1,88,000 hi dekhegi. ₹12,000 aapke, cashless mein bhi.'],
  clause: { text: 'List I – Expenses not covered: BABY FOOD … LAUNDRY CHARGES … MINERAL WATER … TELEPHONE CHARGES … GLOVES … MASK', source: 'paperA',
    said: [
      'सूची I – जो ख़र्च शामिल नहीं हैं: शिशु आहार … कपड़ों की धुलाई … मिनरल वाटर … टेलीफ़ोन शुल्क … दस्ताने … मास्क',
      'लिस्ट I – जो खर्चे कवर नहीं हैं: बेबी फूड … कपड़े धुलाई … मिनरल वॉटर … टेलीफोन का चार्ज … ग्लव्स … मास्क',
      'List I – jo kharche cover nahi hain: baby food … kapde dhulai … mineral water … telephone ka charge … gloves … mask'],
    plain: ['The policy has a printed list of items it does not pay for. This is a small part of it.', 'पॉलिसी में उन वस्तुओं की छपी सूची होती है जिनका भुगतान नहीं होता। यह उसका छोटा भाग है।', 'पॉलिसी में एक छपी हुई लिस्ट होती है कि किन चीज़ों का पैसा नहीं मिलेगा। ये उसका छोटा सा हिस्सा है।', 'Policy mein ek chhapi hui list hoti hai ki kin cheezon ka paisa nahi milega. Ye uska chhota sa hissa hai.'] },
  trap: [
    'Many people read only "what is covered". The page with "what is not covered" decides if a claim is refused. If a claim is refused, the company must tell you the exact line in the policy.',
    'कई लोग केवल "क्या शामिल है" पढ़ते हैं। "क्या शामिल नहीं है" वाला पृष्ठ तय करता है कि दावा अस्वीकार होगा या नहीं। अस्वीकार होने पर कंपनी को पॉलिसी की सटीक पंक्ति बतानी होती है।',
    'ज़्यादातर लोग सिर्फ़ "क्या कवर है" पढ़ते हैं। पर "क्या कवर नहीं है" वाला पेज तय करता है कि क्लेम रिजेक्ट होगा या नहीं। रिजेक्ट हुआ, तो कंपनी को पॉलिसी की वही लाइन बतानी पड़ेगी।',
    'Zyadatar log sirf "kya cover hai" padhte hain. Par "kya cover nahi hai" wala page tay karta hai ki claim reject hoga ya nahi. Reject hua, toh company ko policy ki wahi line batani padegi.'],
  ask: [
    'Can you show me the page called "Exclusions"? Is there an add-on that pays for gloves and such items?',
    '"Exclusions" वाला पृष्ठ दिखा सकते हैं? क्या दस्ताने जैसी वस्तुओं के लिए कोई ऐड-ऑन है?',
    '"Exclusions" वाला पेज दिखाइए। ग्लव्स जैसी चीज़ों का पैसा देने वाला कोई ऐड-ऑन है क्या?',
    '"Exclusions" wala page dikhaiye. Gloves jaisi cheezon ka paisa dene wala koi add-on hai kya?'],
  quiz: [
    { q: ['Which one is usually NOT paid by a health policy?', 'सामान्यतः स्वास्थ्य पॉलिसी किसका भुगतान नहीं करती?', 'आम तौर पर हेल्थ पॉलिसी किसका पैसा नहीं देती?', 'Aam taur par health policy kiska paisa nahi deti?'],
      a: [['Operation theatre', 'ऑपरेशन थिएटर', 'ऑपरेशन थिएटर', 'Operation theatre'], ['Food for visitors', 'आगंतुकों का भोजन', 'मिलने आए घरवालों का खाना', 'Milne aaye gharwalon ka khaana'], ['Surgeon', 'सर्जन', 'सर्जन', 'Surgeon']], right: 1,
      why: ['Food other than the patient\'s own hospital diet is on the not-paid list.', 'रोगी के अस्पताल वाले आहार के अलावा भोजन भुगतान न होने वाली सूची में है।', 'मरीज़ के हॉस्पिटल वाले खाने के अलावा बाकी खाना, पैसा न मिलने वाली लिस्ट में है।', 'Mareez ke hospital wale khaane ke alawa baaki khaana, paisa na milne wali list mein hai.'] },
    { q: ['The company refuses a part of your claim. What must it give you?', 'कंपनी आपके दावे का एक भाग अस्वीकार करती है। उसे आपको क्या देना होगा?', 'कंपनी ने क्लेम का कुछ हिस्सा काट दिया। उसे आपको क्या देना पड़ेगा?', 'Company ne claim ka kuch hissa kaat diya. Use aapko kya dena padega?'],
      a: [['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi'], ['Only a phone call', 'केवल फ़ोन', 'बस एक फोन', 'Bas ek phone'], ['The reason, with the exact policy condition', 'कारण, पॉलिसी की सटीक शर्त के साथ', 'वजह, पॉलिसी की उसी शर्त के साथ', 'Wajah, policy ki usi shart ke saath']], right: 2,
      why: ['The official rule asks for full details and the specific policy condition.', 'आधिकारिक नियम पूरे विवरण और विशिष्ट शर्त की माँग करता है।', 'नियम कहता है कि पूरी डिटेल और पॉलिसी की वही शर्त बतानी होगी।', 'Niyam kehta hai ki poori detail aur policy ki wahi shart batani hogi.'] },
  ],
} satisfies Term;
