import type { Term } from '../../data/schema';
export default {
  id: 'loading', level: 3, order: 5, visual: 'loading', checked: '2026-12-23', sources: ['paperA'],
  name: ['Extra premium (loading)', 'अतिरिक्त प्रीमियम (लोडिंग)', 'एक्स्ट्रा प्रीमियम (लोडिंग)', 'Extra premium (loading)'],
  line: ['Extra price because the company sees a higher health risk.', 'अतिरिक्त मूल्य, क्योंकि कंपनी को स्वास्थ्य का जोखिम अधिक दिखता है।', 'एक्स्ट्रा दाम, क्योंकि कंपनी को सेहत का रिस्क ज़्यादा लगता है।', 'Extra daam, kyunki company ko sehat ka risk zyada lagta hai.'],
  story: [
    'A courier charges more for a glass vase than for a book. The box may never break, but the risk is higher. Loading is the "fragile" sticker on a policy.',
    'कूरियर वाला काँच के फूलदान के लिए किताब से अधिक लेता है। डिब्बा शायद कभी न टूटे, पर जोखिम अधिक है। लोडिंग पॉलिसी पर लगा "नाज़ुक" स्टिकर है।',
    'कूरियर वाला कांच के सामान का किताब से ज़्यादा लेता है। शायद कभी न टूटे, पर रिस्क तो ज़्यादा है। लोडिंग पॉलिसी पर लगा "संभालकर रखें" वाला स्टिकर है।',
    'Courier wala kaanch ke saamaan ka kitaab se zyada leta hai. Shayad kabhi na toote, par risk toh zyada hai. Loading policy par laga "sambhalkar rakhein" wala sticker hai.'],
  number: [
    'Normal price ₹15,000 a year. The company asks 25% extra for diabetes. You pay ₹18,750. In 10 years that is at least ₹37,500 more.',
    'सामान्य मूल्य ₹15,000 प्रति वर्ष। मधुमेह के लिए कंपनी 25% अतिरिक्त माँगती है। आप ₹18,750 देते हैं। 10 वर्ष में यह कम से कम ₹37,500 अधिक है।',
    'नॉर्मल दाम ₹15,000 साल का। शुगर की वजह से कंपनी 25% एक्स्ट्रा मांगती है। आप ₹18,750 भरोगे। 10 साल में कम से कम ₹37,500 ज़्यादा।',
    'Normal daam ₹15,000 saal ka. Sugar ki wajah se company 25% extra maangti hai. Aap ₹18,750 bharoge. 10 saal mein kam se kam ₹37,500 zyada.'],
  clause: { text: 'The maximum risk loading applicable shall not exceed more than 100% of the premium per diagnosis / medical condition and an overall risk loading shall not exceed more than 150% of the premium per Insured Person.', source: 'paperB',
    said: [
      'एक निदान या बीमारी के लिए जोखिम लोडिंग प्रीमियम के 100% से अधिक नहीं होगी, और एक बीमित व्यक्ति के लिए कुल जोखिम लोडिंग प्रीमियम के 150% से अधिक नहीं होगी।',
      'एक बीमारी पर ज़्यादा से ज़्यादा प्रीमियम का 100% एक्स्ट्रा लग सकता है, और एक बंदे पर सब मिलाकर प्रीमियम का 150% से ज़्यादा नहीं।',
      'Ek bimari par zyada se zyada premium ka 100% extra lag sakta hai, aur ek bande par sab milakar premium ka 150% se zyada nahi.'],
    plain: ['Even in the worst case the price has a ceiling. Papers A and B have the same numbers.', 'सबसे बुरी स्थिति में भी मूल्य की एक सीमा है। दस्तावेज़ A और B में यही संख्याएँ हैं।', 'सबसे खराब केस में भी दाम की एक हद है। पेपर A और B में यही नंबर हैं।', 'Sabse kharab case mein bhi daam ki ek had hai. Paper A aur B mein yahi number hain.'] },
  trap: [
    'Loading is not a one-time fee. In papers A and B it comes back at every renewal. But it cannot be added later because you made a claim: the paper says no loading at renewal for your own claims.',
    'लोडिंग एक बार का शुल्क नहीं है। दस्तावेज़ A और B में यह हर नवीनीकरण पर लगती है। पर दावा करने के कारण बाद में नहीं जोड़ी जा सकती: दस्तावेज़ A कहता है कि व्यक्तिगत दावों पर नवीनीकरण में लोडिंग नहीं लगेगी।',
    'लोडिंग एक बार का चार्ज नहीं है। पेपर A और B में हर रिन्यूअल पर लगेगी। पर आपने क्लेम लिया, इस वजह से बाद में नहीं जोड़ सकते: पेपर A में लिखा है कि अपने क्लेम की वजह से रिन्यूअल पर लोडिंग नहीं लगेगी।',
    'Loading ek baar ka charge nahi hai. Paper A aur B mein har renewal par lagegi. Par aapne claim liya, is wajah se baad mein nahi jod sakte: paper A mein likha hai ki apne claim ki wajah se renewal par loading nahi lagegi.'],
  ask: [
    'Exactly which illness is this extra for, and how much? If my reports improve, can it be reduced? What would it be in writing?',
    'यह अतिरिक्त राशि ठीक किस बीमारी के लिए है और कितनी? मेरी रिपोर्ट सुधरे, तो क्या यह घट सकती है? कृपया लिखित में दीजिए।',
    'ये एक्स्ट्रा किस बीमारी के लिए है और कितना? रिपोर्ट सुधर गई, तो कम होगा क्या? लिखकर दे दो।',
    'Ye extra kis bimari ke liye hai aur kitna? Report sudhar gayi, toh kam hoga kya? Likhkar de do.'],
  quiz: [
    { q: ['Price ₹20,000, loading 50%. What do you pay?', 'मूल्य ₹20,000, लोडिंग 50%। आप कितना देंगे?', 'दाम ₹20,000, लोडिंग 50%। कितना भरोगे?', 'Daam ₹20,000, loading 50%. Kitna bharoge?'],
      a: [['₹20,050', '₹20,050', '₹20,050', '₹20,050'], ['₹25,000', '₹25,000', '₹25,000', '₹25,000'], ['₹30,000', '₹30,000', '₹30,000', '₹30,000']], right: 2,
      why: ['50% of ₹20,000 is ₹10,000. Add it to the price.', '₹20,000 का 50% ₹10,000 है। इसे मूल्य में जोड़िए।', '₹20,000 का 50% हुआ ₹10,000। दाम में जोड़ दो।', '₹20,000 ka 50% hua ₹10,000. Daam mein jod do.'] },
    { q: ['Should you hide diabetes to avoid the extra price?', 'अतिरिक्त मूल्य से बचने के लिए मधुमेह छिपाना चाहिए?', 'एक्स्ट्रा दाम से बचने के लिए शुगर छुपा लें?', 'Extra daam se bachne ke liye sugar chhupa lein?'],
      a: [['No, a big claim can be refused', 'नहीं, बड़ा दावा अस्वीकार हो सकता है', 'नहीं, बड़ा क्लेम रिजेक्ट हो सकता है', 'Nahi, bada claim reject ho sakta hai'], ['Yes, it saves money', 'हाँ, पैसे बचते हैं', 'हाँ, पैसे बचेंगे', 'Haan, paise bachenge']], right: 0,
      why: ['Saving ₹3,750 a year is not worth losing a ₹5 lakh claim.', 'वर्ष के ₹3,750 बचाने के लिए ₹5 लाख का दावा खोना ठीक नहीं।', 'साल के ₹3,750 बचाने के चक्कर में ₹5 लाख का क्लेम मत खोओ।', 'Saal ke ₹3,750 bachane ke chakkar mein ₹5 lakh ka claim mat khoo.'] },
  ],
} satisfies Term;
