import type { Term } from '../../data/schema';
export default {
  id: 'network-hospital', level: 1, order: 7, visual: 'network', checked: '2026-12-22',
  name: ['Network hospital', 'नेटवर्क अस्पताल', 'नेटवर्क हॉस्पिटल', 'Network hospital'],
  line: ['A hospital that has an agreement with your company, so cashless works there.', 'वह अस्पताल जिसका आपकी कंपनी से समझौता है, इसलिए वहाँ कैशलेस चलता है।', 'वो हॉस्पिटल जिसका आपकी कंपनी से टाई-अप है, इसलिए वहाँ कैशलेस चलता है।', 'Woh hospital jiska aapki company se tie-up hai, isliye wahan cashless chalta hai.'],
  story: [
    'Your office gives you a lunch card. It works in some restaurants and not in others. You can still eat in the others, but there you pay first. Hospitals and your policy work the same way.',
    'आपका कार्यालय भोजन कार्ड देता है। वह कुछ होटलों में चलता है, कुछ में नहीं। दूसरों में भी खा सकते हैं, पर वहाँ पहले स्वयं भुगतान करना होगा। अस्पताल और पॉलिसी भी ऐसे ही हैं।',
    'ऑफिस ने फूड कार्ड दिया। वो कुछ होटल में चलता है, कुछ में नहीं। बाकी में भी खा सकते हो, पर पहले अपने पैसे देने पड़ेंगे। हॉस्पिटल और पॉलिसी का भी यही हिसाब है।',
    'Office ne food card diya. Woh kuch hotel mein chalta hai, kuch mein nahi. Baaki mein bhi kha sakte ho, par pehle apne paise dene padenge. Hospital aur policy ka bhi yahi hisaab hai.'],
  number: [
    'One real policy gives a discount if you use only its listed hospitals. In any other hospital you pay 20% of every bill. On a bill of ₹5,00,000 that is ₹1,00,000.',
    'एक वास्तविक पॉलिसी केवल सूचीबद्ध अस्पतालों के उपयोग पर छूट देती है। किसी अन्य अस्पताल में हर बिल का 20% आप देते हैं। ₹5,00,000 के बिल पर यह ₹1,00,000 है।',
    'एक असली पॉलिसी डिस्काउंट देती है, अगर आप सिर्फ़ उसकी लिस्ट वाले हॉस्पिटल में जाएँ। कहीं और गए, तो हर बिल का 20% आप देंगे। ₹5,00,000 के बिल पर ये ₹1,00,000 हुआ।',
    'Ek asli policy discount deti hai, agar aap sirf uski list wale hospital mein jaayein. Kahin aur gaye, toh har bill ka 20% aap denge. ₹5,00,000 ke bill par ye ₹1,00,000 hua.'],
  clause: { text: 'Network Provider means Hospital enlisted by an insurer, TPA or jointly by an insurer and TPA to provide medical services to an insured by a Cashless Facility.', source: 'paperA',
    said: [
      'नेटवर्क प्रदाता का अर्थ वह अस्पताल है जिसे बीमा कंपनी, TPA या दोनों ने मिलकर सूची में रखा है, ताकि बीमित व्यक्ति को कैशलेस सुविधा से चिकित्सा सेवाएँ मिलें।',
      'नेटवर्क प्रोवाइडर मतलब वो हॉस्पिटल जिसे बीमा कंपनी ने, TPA ने, या दोनों ने मिलकर लिस्ट में रखा है, ताकि पॉलिसी वाले को कैशलेस से इलाज मिल सके।',
      'Network provider matlab woh hospital jise insurance company ne, TPA ne, ya dono ne milkar list mein rakha hai, taaki policy wale ko cashless se ilaaj mil sake.'],
    plain: ['A hospital on the company\'s list, where cashless is possible.', 'कंपनी की सूची का अस्पताल, जहाँ कैशलेस संभव है।', 'कंपनी की लिस्ट वाला हॉस्पिटल, जहाँ कैशलेस हो सकता है।', 'Company ki list wala hospital, jahan cashless ho sakta hai.'] },
  trap: [
    'The list changes. A hospital that was on the list when you bought the policy may not be there today. Check again before a planned operation.',
    'सूची बदलती रहती है। पॉलिसी लेते समय जो अस्पताल सूची में था, वह आज शायद न हो। नियोजित ऑपरेशन से पहले फिर जाँचिए।',
    'लिस्ट बदलती रहती है। पॉलिसी लेते टाइम जो हॉस्पिटल लिस्ट में था, हो सकता है आज न हो। प्लान वाले ऑपरेशन से पहले दोबारा चेक करिए।',
    'List badalti rehti hai. Policy lete time jo hospital list mein tha, ho sakta hai aaj na ho. Plan wale operation se pehle dobara check kariye.'],
  ask: [
    'Are the 3 hospitals I would really go to on your list? Do I pay extra if I go somewhere else?',
    'जिन 3 अस्पतालों में मैं सचमुच जाऊँगा, क्या वे आपकी सूची में हैं? कहीं और जाने पर क्या अतिरिक्त देना होगा?',
    'जिन 3 हॉस्पिटल में मैं सच में जाऊँगा, वो आपकी लिस्ट में हैं क्या? कहीं और गया तो एक्स्ट्रा देना पड़ेगा क्या?',
    'Jin 3 hospital mein main sach mein jaunga, woh aapki list mein hain kya? Kahin aur gaya toh extra dena padega kya?'],
  quiz: [
    { q: ['In an emergency you go to a hospital that is not on the list. What usually happens?', 'आपात स्थिति में आप सूची से बाहर के अस्पताल जाते हैं। सामान्यतः क्या होता है?', 'इमरजेंसी में आप लिस्ट से बाहर वाले हॉस्पिटल गए। आम तौर पर क्या होता है?', 'Emergency mein aap list se bahar wale hospital gaye. Aam taur par kya hota hai?'],
      a: [['The policy becomes useless', 'पॉलिसी बेकार हो जाती है', 'पॉलिसी बेकार हो जाती है', 'Policy bekaar ho jaati hai'], ['You pay first and claim the money later', 'पहले आप भुगतान करते हैं, फिर दावा करते हैं', 'पहले आप पैसे देते हैं, फिर क्लेम करते हैं', 'Pehle aap paise dete hain, phir claim karte hain'], ['The police pays', 'पुलिस भुगतान करती है', 'पुलिस पैसे देती है', 'Police paise deti hai']], right: 1,
      why: ['This is reimbursement. Go to the nearest good hospital first and call the company soon.', 'यह प्रतिपूर्ति है। पहले पास के अच्छे अस्पताल जाइए और जल्दी कंपनी को सूचना दीजिए।', 'इसे रीइंबर्समेंट कहते हैं। पहले पास के अच्छे हॉस्पिटल जाइए, और जल्दी से कंपनी को कॉल कर दीजिए।', 'Ise reimbursement kehte hain. Pehle paas ke achhe hospital jaiye, aur jaldi se company ko call kar dijiye.'] },
    { q: ['When should you check the hospital list?', 'अस्पतालों की सूची कब जाँचनी चाहिए?', 'हॉस्पिटल की लिस्ट कब चेक करनी चाहिए?', 'Hospital ki list kab check karni chahiye?'],
      a: [['Only once, when buying', 'केवल एक बार, ख़रीदते समय', 'बस एक बार, लेते टाइम', 'Bas ek baar, lete time'], ['When buying, and again before a planned treatment', 'ख़रीदते समय और नियोजित इलाज से पहले फिर', 'लेते टाइम, और प्लान वाले इलाज से पहले फिर से', 'Lete time, aur plan wale ilaaj se pehle phir se'], ['Never', 'कभी नहीं', 'कभी नहीं', 'Kabhi nahi']], right: 1,
      why: ['Hospitals join and leave the list during the year.', 'वर्ष भर अस्पताल सूची में जुड़ते और हटते रहते हैं।', 'साल भर हॉस्पिटल लिस्ट में आते-जाते रहते हैं।', 'Saal bhar hospital list mein aate jaate rehte hain.'] },
  ],
} satisfies Term;
