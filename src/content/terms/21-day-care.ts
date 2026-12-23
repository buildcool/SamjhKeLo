import type { Term } from '../../data/schema';
export default {
  id: 'day-care', level: 2, order: 7, visual: 'dayCare', checked: '2026-12-23', sources: ['paperB', 'paperC'],
  name: ['Day care', 'डे केयर इलाज', 'डे केयर', 'Day care'],
  line: ['A real treatment or operation in hospital that finishes in less than 24 hours.', 'अस्पताल में हुआ असली इलाज या ऑपरेशन, जो 24 घंटे से कम में पूरा हो जाए।', 'हॉस्पिटल में हुआ असली इलाज या ऑपरेशन, जो 24 घंटे से कम में हो जाए।', 'Hospital mein hua asli ilaaj ya operation, jo 24 ghante se kam mein ho jaye.'],
  story: [
    'Nani had her eye operation at 9 in the morning and was home for lunch. Years ago the same operation meant days in hospital. Doctors became faster, so policies added "day care" for such treatments.',
    'नानी का आँख का ऑपरेशन सुबह 9 बजे हुआ और दोपहर के खाने तक वे घर थीं। वर्षों पहले इसी ऑपरेशन में कई दिन अस्पताल में रुकना पड़ता था। इलाज तेज़ हुआ, इसलिए पॉलिसियों में ऐसे इलाज के लिए "डे केयर" जोड़ा गया।',
    'नानी का आँख का ऑपरेशन सुबह 9 बजे हुआ और लंच तक घर भी आ गईं। पहले इसी ऑपरेशन में कई दिन हॉस्पिटल में रुकना पड़ता था। अब इलाज फटाफट हो जाता है, इसलिए पॉलिसी में "डे केयर" जोड़ा गया।',
    'Nani ka aankh ka operation subah 9 baje hua aur lunch tak ghar bhi aa gayi. Pehle isi operation mein kai din hospital mein rukna padta tha. Ab ilaaj phataphat ho jaata hai, isliye policy mein "day care" joda gaya.'],
  number: [
    'Paper B covers day care if you were admitted for more than 2 hours, and it names dialysis, radiotherapy and chemotherapy. Paper A also starts from 2 hours. A normal stay in paper B needs more than 24 hours.',
    'दस्तावेज़ B में 2 घंटे से अधिक भर्ती रहने पर डे केयर शामिल है, और उसमें डायलिसिस, रेडियोथेरेपी और कीमोथेरेपी का नाम है। दस्तावेज़ A भी 2 घंटे से शुरू होता है। दस्तावेज़ B में सामान्य भर्ती 24 घंटे से अधिक की होनी चाहिए।',
    'पेपर B में 2 घंटे से ज़्यादा एडमिट रहे, तो डे केयर कवर है। उसमें डायलिसिस, रेडियोथेरेपी और कीमो का नाम भी लिखा है। पेपर A भी 2 घंटे से चालू हो जाता है। पेपर B में नॉर्मल एडमिट 24 घंटे से ज़्यादा का होना चाहिए।',
    'Paper B mein 2 ghante se zyada admit rahe, toh day care cover hai. Usme dialysis, radiotherapy aur chemo ka naam bhi likha hai. Paper A bhi 2 ghante se chaalu ho jaata hai. Paper B mein normal admit 24 ghante se zyada ka hona chahiye.'],
  clause: { text: 'Day Care Treatment refers to medical treatment, and/or Surgical Procedure which is: a. undertaken under General or Local Anaesthesia in a Hospital/Day Care Centre in less than 24 hrs because of technological advancement, and b. which would have otherwise required a Hospitalization of more than 24 hours. Treatment normally taken on an out patient basis is not included in the scope of this definition.', source: 'paperA',
    said: [
      'डे केयर इलाज का अर्थ वह चिकित्सा या शल्य क्रिया है जो: (क) तकनीकी प्रगति के कारण अस्पताल या डे केयर केंद्र में सामान्य या स्थानीय एनेस्थीसिया देकर 24 घंटे से कम में की जाए, और (ख) जिसके लिए अन्यथा 24 घंटे से अधिक भर्ती रहना पड़ता। जो इलाज सामान्यतः बिना भर्ती हुए किया जाता है, वह इस परिभाषा में शामिल नहीं है।',
      'डे केयर मतलब वो इलाज या ऑपरेशन जो: (क) नई टेक्नोलॉजी की वजह से हॉस्पिटल या डे केयर सेंटर में बेहोश या सुन्न करके 24 घंटे से कम में हो जाए, और (ख) जिसमें वैसे 24 घंटे से ज़्यादा एडमिट रहना पड़ता। जो इलाज आमतौर पर बिना एडमिट हुए होता है, वो इसमें नहीं आता।',
      'Day care matlab woh ilaaj ya operation jo: (a) nayi technology ki wajah se hospital ya day care centre mein behosh ya sunn karke 24 ghante se kam mein ho jaye, aur (b) jisme waise 24 ghante se zyada admit rehna padta. Jo ilaaj aam taur par bina admit hue hota hai, woh isme nahi aata.'],
    plain: ['A short stay is fine if it is a real procedure. A clinic visit is not day care.', 'असली प्रक्रिया हो तो कम समय की भर्ती भी मान्य है। क्लिनिक जाना डे केयर नहीं है।', 'असली इलाज हो तो थोड़ी देर का एडमिट भी चलेगा। क्लिनिक में दिखाना डे केयर नहीं है।', 'Asli ilaaj ho toh thodi der ka admit bhi chalega. Clinic mein dikhana day care nahi hai.'] },
  trap: [
    'Being admitted is not enough. Paper A says it will not pay if you were in hospital only for tests such as an MRI or endoscopy and no treatment was done. So before you are admitted, ask the doctor to write the reason and the planned treatment.',
    'केवल भर्ती होना पर्याप्त नहीं है। दस्तावेज़ A कहता है कि केवल MRI या एंडोस्कोपी जैसी जाँच के लिए भर्ती हुए और कोई इलाज नहीं हुआ, तो भुगतान नहीं होगा। इसलिए भर्ती से पहले डॉक्टर से कारण और तय इलाज लिखवाइए।',
    'बस एडमिट होना काफी नहीं है। पेपर A में लिखा है कि सिर्फ MRI या एंडोस्कोपी जैसे टेस्ट के लिए एडमिट हुए और इलाज नहीं हुआ, तो पैसा नहीं मिलेगा। इसलिए एडमिट होने से पहले डॉक्टर से वजह और इलाज लिखवा लो।',
    'Bas admit hona kaafi nahi hai. Paper A mein likha hai ki sirf MRI ya endoscopy jaise test ke liye admit hue aur ilaaj nahi hua, toh paisa nahi milega. Isliye admit hone se pehle doctor se wajah aur ilaaj likhwa lo.'],
  ask: [
    'Are all day care treatments covered or only a list? After how many hours does it count? Are dialysis and chemotherapy included?',
    'क्या सभी डे केयर इलाज शामिल हैं या केवल एक सूची? कितने घंटे बाद यह गिना जाता है? क्या डायलिसिस और कीमोथेरेपी शामिल हैं?',
    'सारे डे केयर इलाज कवर हैं या सिर्फ लिस्ट वाले? कितने घंटे के बाद गिनते हैं? डायलिसिस और कीमो इसमें हैं क्या?',
    'Saare day care ilaaj cover hain ya sirf list wale? Kitne ghante ke baad ginte hain? Dialysis aur chemo isme hain kya?'],
  quiz: [
    { q: ['Papa had a cataract operation and came home in 5 hours. What is this?', 'पिताजी का मोतियाबिंद का ऑपरेशन हुआ और वे 5 घंटे में घर आ गए। यह क्या है?', 'पापा का मोतियाबिंद का ऑपरेशन हुआ और 5 घंटे में घर आ गए। ये क्या है?', 'Papa ka motiyabind ka operation hua aur 5 ghante mein ghar aa gaye. Ye kya hai?'],
      a: [['OPD', 'OPD', 'OPD', 'OPD'], ['Day care', 'डे केयर', 'डे केयर', 'Day care'], ['Not a treatment', 'इलाज नहीं है', 'इलाज ही नहीं है', 'Ilaaj hi nahi hai']], right: 1,
      why: ['It is a real operation that finished in less than 24 hours.', 'यह असली ऑपरेशन है जो 24 घंटे से कम में पूरा हुआ।', 'असली ऑपरेशन है, बस 24 घंटे से कम में हो गया।', 'Asli operation hai, bas 24 ghante se kam mein ho gaya.'] },
    { q: ['You stayed one night only for an MRI and no treatment was done. In paper A, will it pay?', 'आप केवल MRI के लिए एक रात भर्ती रहे, कोई इलाज नहीं हुआ। क्या दस्तावेज़ A भुगतान करेगा?', 'आप सिर्फ MRI के लिए एक रात रुके, इलाज कुछ नहीं हुआ। पेपर A पैसा देगा क्या?', 'Aap sirf MRI ke liye ek raat ruke, ilaaj kuch nahi hua. Paper A paisa dega kya?'],
      a: [['Yes, one night is enough', 'हाँ, एक रात पर्याप्त है', 'हाँ, एक रात काफी है', 'Haan, ek raat kaafi hai'], ['No, tests alone are not paid', 'नहीं, केवल जाँच का भुगतान नहीं होता', 'नहीं, सिर्फ टेस्ट का पैसा नहीं मिलता', 'Nahi, sirf test ka paisa nahi milta'], ['Half of it', 'आधा', 'आधा', 'Aadha']], right: 1,
      why: ['There has to be a treatment, not only a test.', 'इलाज होना चाहिए, केवल जाँच नहीं।', 'इलाज होना चाहिए, सिर्फ टेस्ट नहीं।', 'Ilaaj hona chahiye, sirf test nahi.'] },
  ],
} satisfies Term;
