import type { Term } from '../../data/schema';
export default {
  id: 'health-check', level: 2, order: 18, visual: 'checkup', checked: '2026-12-25', sources: ['paperF', 'irdai2024'],
  name: ['Health check-up', 'स्वास्थ्य जाँच', 'हेल्थ चेक-अप', 'Health check-up'],
  line: ['Tests once a year, even when you are not ill. Many policies pay for them.', 'वर्ष में एक बार की जाँच, भले ही आप बीमार न हों। कई पॉलिसियाँ इसका भुगतान करती हैं।', 'साल में एक बार के टेस्ट, बीमार न हों तब भी। कई पॉलिसी इनका पैसा देती हैं।', 'Saal mein ek baar ke test, bimar na hon tab bhi. Kai policy inka paisa deti hain.'],
  story: [
    'A new bike comes with one free service a year. You must take it to the company\'s workshop, and in that same year. Forgot? Then it is gone. The check-up in a policy works the same way.',
    'नई बाइक के साथ वर्ष में एक मुफ़्त सर्विस मिलती है। उसे कंपनी की वर्कशॉप में, उसी वर्ष के भीतर ले जाना होता है। भूल गए? तो वह समाप्त। पॉलिसी की स्वास्थ्य जाँच भी ऐसे ही काम करती है।',
    'नई बाइक के साथ साल की एक फ्री सर्विस मिलती है। बाइक कंपनी की वर्कशॉप में ही ले जानी पड़ती है, और उसी साल में। भूल गए? तो गई। पॉलिसी का हेल्थ चेक-अप भी बिल्कुल वैसा ही है।',
    'Nayi bike ke saath saal ki ek free service milti hai. Bike company ki workshop mein hi le jaani padti hai, aur usi saal mein. Bhool gaye? Toh gayi. Policy ka health check-up bhi bilkul waisa hi hai.'],
  number: [
    'Example: the tests cost ₹2,500. You book them in the company\'s app and pay ₹0. If you go to your own lab and send the bill, this policy gives ₹0 back. Over 3 years that is ₹7,500 from your own pocket.',
    'उदाहरण: जाँचों का मूल्य ₹2,500 है। कंपनी के ऐप से बुक करने पर आप ₹0 देते हैं। अपनी पसंद की लैब में जाकर बिल भेजने पर यह पॉलिसी ₹0 लौटाती है। 3 वर्षों में आपकी जेब से ₹7,500 गए।',
    'मान लो टेस्ट ₹2,500 के हैं। कंपनी के ऐप से बुक किए, तो आपका ₹0 लगा। अपनी लैब में जाकर बिल भेजा, तो इस पॉलिसी में ₹0 वापस मिला। 3 साल में आपकी जेब से ₹7,500 गए।',
    'Maan lo test ₹2,500 ke hain. Company ke app se book kiye, toh aapka ₹0 laga. Apni lab mein jaakar bill bheja, toh is policy mein ₹0 wapas mila. 3 saal mein aapki jeb se ₹7,500 gaye.'],
  clause: { text: 'Available once every Policy Year, from day 1 of the policy. You can choose any test(s) from the list specified below. The tests MUST be booked through digital assets (e.g. Mobile App). This benefit is available ONLY on cashless basis and no reimbursement is allowed.', source: 'paperA',
    said: [
      'पॉलिसी के दिन 1 से, हर पॉलिसी वर्ष में एक बार उपलब्ध। आप नीचे दी गई सूची में से कोई भी जाँच चुन सकते हैं। जाँचें डिजिटल माध्यमों (जैसे मोबाइल ऐप) से ही बुक करनी होंगी। यह लाभ केवल कैशलेस आधार पर उपलब्ध है और प्रतिपूर्ति की अनुमति नहीं है।',
      'पॉलिसी के दिन 1 से, हर पॉलिसी साल में एक बार मिलेगा। नीचे वाली लिस्ट में से कोई भी टेस्ट चुन सकते हो। टेस्ट डिजिटल तरीके से (जैसे मोबाइल ऐप से) ही बुक करने होंगे। ये फायदा सिर्फ कैशलेस में मिलता है, बाद में पैसा वापस लेने की इजाज़त नहीं है।',
      'Policy ke day 1 se, har policy saal mein ek baar milega. Neeche wali list mein se koi bhi test chun sakte ho. Test digital tareeke se (jaise mobile app se) hi book karne honge. Ye fayda sirf cashless mein milta hai, baad mein paisa wapas lene ki ijaazat nahi hai.'],
    plain: ['Book in the app, or you pay for the tests yourself. Another policy may pay you back up to a limit, so read this line in yours.', 'ऐप से बुक कीजिए, नहीं तो जाँच का मूल्य आप देंगे। कोई दूसरी पॉलिसी एक सीमा तक पैसे लौटा सकती है, इसलिए अपनी पॉलिसी में यह पंक्ति पढ़िए।', 'ऐप से बुक करो, नहीं तो टेस्ट का पैसा आपका। कोई दूसरी पॉलिसी एक लिमिट तक पैसा वापस भी दे सकती है, तो अपनी पॉलिसी में ये लाइन पढ़ो।', 'App se book karo, nahi toh test ka paisa aapka. Koi doosri policy ek limit tak paisa wapas bhi de sakti hai, toh apni policy mein ye line padho.'] },
  trap: [
    'Some policies give it only after 1, 2 or 3 years. Some sell it as an extra cover. Some do not have it at all. And a hospital\'s "free check-up camp" is something else. If a camp says you need an operation, first ask a second doctor.',
    'कुछ पॉलिसियाँ इसे 1, 2 या 3 वर्ष बाद ही देती हैं। कुछ इसे अतिरिक्त कवर के रूप में बेचती हैं। कुछ में यह है ही नहीं। और अस्पताल का "मुफ़्त जाँच शिविर" अलग बात है। शिविर में ऑपरेशन बताया जाए, तो पहले दूसरे डॉक्टर से पूछिए।',
    'कुछ पॉलिसी ये 1, 2 या 3 साल बाद ही देती हैं। कुछ इसे अलग से बेचती हैं। कुछ में ये होता ही नहीं। और हॉस्पिटल का "फ्री चेक-अप कैंप" अलग चीज़ है। कैंप में ऑपरेशन बता दें, तो पहले दूसरे डॉक्टर से पूछो।',
    'Kuchh policy ye 1, 2 ya 3 saal baad hi deti hain. Kuchh ise alag se bechti hain. Kuchh mein ye hota hi nahi. Aur hospital ka "free check-up camp" alag cheez hai. Camp mein operation bata dein, toh pehle doosre doctor se poochho.'],
  ask: [
    'Is the yearly check-up inside this policy, or an extra with its own price? From which year? Which tests, and at which labs? If I use my own lab, how much do I get back?',
    'वार्षिक जाँच इस पॉलिसी के भीतर है या अलग मूल्य पर? किस वर्ष से? कौन-सी जाँचें, और किन लैब में? अपनी पसंद की लैब में जाऊँ, तो कितना वापस मिलेगा?',
    'साल का चेक-अप इसी पॉलिसी में है या अलग से लेना है? किस साल से? कौन-से टेस्ट, और कौन-सी लैब में? अपनी लैब में कराऊँ, तो कितना वापस मिलेगा?',
    'Saal ka check-up isi policy mein hai ya alag se lena hai? Kis saal se? Kaun-se test, aur kaun-si lab mein? Apni lab mein karaun, toh kitna wapas milega?'],
  quiz: [
    { q: ['You missed the check-up this year. How many do you get next year?', 'इस वर्ष आपकी जाँच छूट गई। अगले वर्ष कितनी जाँचें मिलेंगी?', 'इस साल चेक-अप छूट गया। अगले साल कितने मिलेंगे?', 'Is saal check-up chhoot gaya. Agle saal kitne milenge?'],
      a: [['2, they add up', '2, दोनों जुड़ जाती हैं', '2, दोनों जुड़ जाते हैं', '2, dono jud jaate hain'], ['1, the old one is gone', '1, पुरानी समाप्त हो गई', '1, पुराना वाला गया', '1, purana wala gaya'], ['None', 'एक भी नहीं', 'एक भी नहीं', 'Ek bhi nahi']], right: 1,
      why: ['A check-up ends with its policy year. It does not move to the next one.', 'जाँच अपने पॉलिसी वर्ष के साथ समाप्त हो जाती है। अगले वर्ष में नहीं जुड़ती।', 'चेक-अप अपने पॉलिसी साल के साथ ख़त्म हो जाता है। अगले साल में नहीं जुड़ता।', 'Check-up apne policy saal ke saath khatam ho jaata hai. Agle saal mein nahi judta.'] },
    { q: ['Your policy is running and the tests find sugar for the first time. Can the company refuse renewal because of that?', 'आपकी पॉलिसी चालू है और जाँच में पहली बार मधुमेह निकला। क्या कंपनी इसी कारण नवीनीकरण से मना कर सकती है?', 'पॉलिसी चल रही है और टेस्ट में पहली बार शुगर निकली। क्या कंपनी इसी वजह से रिन्यूअल मना कर सकती है?', 'Policy chal rahi hai aur test mein pehli baar sugar nikli. Kya company isi wajah se renewal mana kar sakti hai?'],
      a: [['No', 'नहीं', 'नहीं', 'Nahi'], ['Yes', 'हाँ', 'हाँ', 'Haan']], right: 0,
      why: ['The official rule: no new health check at renewal, unless you ask for more cover. So do not skip the tests out of fear.', 'आधिकारिक नियम: नवीनीकरण पर स्वास्थ्य की नई जाँच-परख नहीं, जब तक आप अधिक बीमा राशि न माँगें। इसलिए डर से जाँच न टालें।', 'सरकारी नियम: रिन्यूअल पर हेल्थ की नई जाँच-परख नहीं, जब तक आप ज़्यादा कवर न मांगो। तो डर के मारे टेस्ट मत टालो।', 'Sarkari niyam: renewal par health ki nayi jaanch-parakh nahi, jab tak aap zyada cover na maango. Toh darr ke maare test mat taalo.'] },
  ],
} satisfies Term;
