import type { Term } from '../../data/schema';
export default {
  id: 'moving-company', level: 2, order: 16, visual: 'port', checked: '2026-12-23', sources: ['paperA', 'paperB'],
  name: ['Moving to another company (porting)', 'दूसरी कंपनी में जाना (पोर्ट)', 'कंपनी बदलना (पोर्ट)', 'Company badalna (port)'],
  line: ['Change your insurance company and keep the waiting years and bonus you have earned.', 'बीमा कंपनी बदलिए और अपने पूरे किए प्रतीक्षा वर्ष तथा बोनस साथ रखिए।', 'इंश्योरेंस कंपनी बदलो, और कटे हुए वेटिंग साल और बोनस साथ ले जाओ।', 'Insurance company badlo, aur kate hue waiting saal aur bonus saath le jao.'],
  story: [
    'You changed your mobile company, but your number stayed the same. Porting a policy is like that. The company changes. The years you have already waited, your "number", come with you.',
    'आपने मोबाइल कंपनी बदली, पर नंबर वही रहा। पॉलिसी पोर्ट करना भी ऐसा ही है। कंपनी बदलती है। आपके पूरे किए प्रतीक्षा वर्ष, यानी आपका "नंबर", साथ आते हैं।',
    'मोबाइल कंपनी बदली, पर नंबर वही रहा। पॉलिसी पोर्ट करना भी वैसा ही है। कंपनी बदलती है। जितने साल वेटिंग काट ली, यानी आपका "नंबर", वो साथ आता है।',
    'Mobile company badli, par number wahi raha. Policy port karna bhi waisa hi hai. Company badalti hai. Jitne saal waiting kaat li, yaani aapka "number", woh saath aata hai.'],
  number: [
    'You have finished 2 of 3 waiting years for diabetes. If you port, only 1 year is left. If you stop the old policy and buy a new one, all 3 years start again. The old company must send your details within 72 hours, and the new one must answer within 5 days after that.',
    'आपने मधुमेह की 3 में से 2 वर्ष की प्रतीक्षा पूरी की है। पोर्ट करने पर केवल 1 वर्ष शेष है। पुरानी बंद करके नई लेने पर पूरे 3 वर्ष फिर शुरू होते हैं। पुरानी कंपनी को 72 घंटे में आपकी जानकारी भेजनी होती है और नई को उसके बाद 5 दिन में उत्तर देना होता है।',
    'शुगर की 3 साल की वेटिंग में से 2 साल कट गए। पोर्ट किया तो बस 1 साल बाकी। पुरानी बंद करके नई ली तो पूरे 3 साल फिर से। पुरानी कंपनी को 72 घंटे में आपकी जानकारी भेजनी होती है, और नई को उसके बाद 5 दिन में जवाब देना होता है।',
    'Sugar ki 3 saal ki waiting mein se 2 saal kat gaye. Port kiya toh bas 1 saal baaki. Purani band karke nayi li toh poore 3 saal phir se. Purani company ko 72 ghante mein aapki jaankari bhejni hoti hai, aur nayi ko uske baad 5 din mein jawab dena hota hai.'],
  clause: { text: 'The policyholder is entitled to transfer the credits gained to the extent of the Sum Insured, No Claim Bonus, specific waiting periods, waiting period for pre-existing disease , Moratorium period etc from the Existing Insurer to the Acquiring Insurer in the previous policy.', source: 'irdai2024',
    said: [
      'पॉलिसीधारक को यह अधिकार है कि वह पिछली पॉलिसी में मिले लाभ, यानी बीमा राशि, नो क्लेम बोनस, विशिष्ट प्रतीक्षा अवधियाँ, पुरानी बीमारी की प्रतीक्षा अवधि, मोरेटोरियम अवधि आदि की सीमा तक, मौजूदा बीमाकर्ता से नए बीमाकर्ता के पास ले जाए।',
      'पॉलिसी वाले का हक है कि पिछली पॉलिसी में जो जमा हुआ, वो पुरानी कंपनी से नई कंपनी में ले जाए: सम इंश्योर्ड, नो क्लेम बोनस, खास बीमारियों की वेटिंग, पुरानी बीमारी की वेटिंग, मोरेटोरियम पीरियड वगैरह, जितना पहले था उतने तक।',
      'Policy wale ka haq hai ki pichhli policy mein jo jama hua, woh purani company se nayi company mein le jaye: sum insured, no claim bonus, khaas bimariyon ki waiting, purani bimari ki waiting, moratorium period vagairah, jitna pehle tha utne tak.'],
    plain: ['Your credit moves up to your old cover amount. For any extra cover, waiting starts fresh.', 'आपका लाभ पुरानी बीमा राशि तक ही जाता है। अतिरिक्त राशि के लिए प्रतीक्षा नई होती है।', 'आपका फायदा पुराने कवर जितने तक ही जाता है। जितना कवर बढ़ाओगे, उस पर वेटिंग नई लगेगी।', 'Aapka fayda purane cover jitne tak hi jaata hai. Jitna cover badhaoge, us par waiting nayi lagegi.'] },
  trap: [
    'The new company can still say no, or ask for more money, after looking at your health. So never let the old policy end while you wait for the answer. Start well before the renewal date, and first check that the new policy is really better.',
    'नई कंपनी आपका स्वास्थ्य देखकर मना कर सकती है या अधिक पैसे माँग सकती है। इसलिए उत्तर की प्रतीक्षा में पुरानी पॉलिसी कभी समाप्त न होने दें। नवीनीकरण की तारीख़ से काफ़ी पहले शुरू कीजिए, और पहले देखिए कि नई पॉलिसी सचमुच बेहतर है।',
    'नई कंपनी आपकी हेल्थ देखकर मना भी कर सकती है, या ज़्यादा पैसे मांग सकती है। इसलिए जवाब के इंतज़ार में पुरानी पॉलिसी कभी ख़त्म मत होने दो। रिन्यूअल की तारीख से काफी पहले शुरू करो, और पहले देखो कि नई पॉलिसी सच में बेहतर है क्या।',
    'Nayi company aapki health dekhkar mana bhi kar sakti hai, ya zyada paise maang sakti hai. Isliye jawab ke intezaar mein purani policy kabhi khatam mat hone do. Renewal ki taareekh se kaafi pehle shuru karo, aur pehle dekho ki nayi policy sach mein behtar hai kya.'],
  ask: [
    'Ask the new company: how many days before renewal must I apply? Will you write down how many waiting years and how much bonus you are giving me credit for?',
    'नई कंपनी से पूछिए: नवीनीकरण से कितने दिन पहले आवेदन करना है? क्या आप लिखकर देंगे कि कितने प्रतीक्षा वर्ष और कितना बोनस मान रहे हैं?',
    'नई कंपनी से पूछो: रिन्यूअल से कितने दिन पहले अप्लाई करना है? मेरे कितने वेटिंग साल और कितना बोनस मान रहे हो, लिखकर दोगे क्या?',
    'Nayi company se poochho: renewal se kitne din pehle apply karna hai? Mere kitne waiting saal aur kitna bonus maan rahe ho, likhkar doge kya?'],
  quiz: [
    { q: ['The wait is 3 years. You finished 2 years and ported. How long do you still wait?', 'प्रतीक्षा 3 वर्ष की है। 2 वर्ष पूरे करके आपने पोर्ट किया। अभी कितनी प्रतीक्षा शेष है?', 'वेटिंग 3 साल की है। 2 साल काटकर पोर्ट किया। अब कितना रुकना है?', 'Waiting 3 saal ki hai. 2 saal kaatkar port kiya. Ab kitna rukna hai?'],
      a: [['3 years', '3 वर्ष', '3 साल', '3 saal'], ['1 year', '1 वर्ष', '1 साल', '1 saal'], ['5 years', '5 वर्ष', '5 साल', '5 saal']], right: 1,
      why: ['The 2 finished years come with you.', 'पूरे किए 2 वर्ष आपके साथ आते हैं।', 'कटे हुए 2 साल साथ आते हैं।', 'Kate hue 2 saal saath aate hain.'] },
    { q: ['When should you stop the old policy?', 'पुरानी पॉलिसी कब बंद करनी चाहिए?', 'पुरानी पॉलिसी कब बंद करनी चाहिए?', 'Purani policy kab band karni chahiye?'],
      a: [['Only after the new company says yes in writing', 'नई कंपनी की लिखित स्वीकृति के बाद ही', 'नई कंपनी लिखकर हाँ कर दे, उसके बाद ही', 'Nayi company likhkar haan kar de, uske baad hi'], ['On the day you apply', 'आवेदन वाले दिन', 'जिस दिन अप्लाई किया', 'Jis din apply kiya'], ['A month before applying', 'आवेदन से एक महीने पहले', 'अप्लाई करने से एक महीना पहले', 'Apply karne se ek mahina pehle']], right: 0,
      why: ['If the new one says no, you must still have cover.', 'नई मना करे, तब भी आपके पास कवर होना चाहिए।', 'नई वाली ने मना किया, तब भी आपके पास कवर होना चाहिए।', 'Nayi wali ne mana kiya, tab bhi aapke paas cover hona chahiye.'] },
  ],
} satisfies Term;
