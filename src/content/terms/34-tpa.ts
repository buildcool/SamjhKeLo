import type { Term } from '../../data/schema';
export default {
  id: 'tpa', level: 3, order: 3, visual: 'tpa', checked: '2026-12-23', sources: ['irdai2024'],
  name: ['TPA (claim helper)', 'TPA (दावा सहायक)', 'TPA (क्लेम वाला हेल्पर)', 'TPA (claim wala helper)'],
  line: ['An outside office that handles claim papers for the insurance company.', 'बाहर का एक कार्यालय जो बीमा कंपनी के लिए दावों के काग़ज़ सँभालता है।', 'बाहर का एक ऑफिस, जो इंश्योरेंस कंपनी के लिए क्लेम के पेपर संभालता है।', 'Bahar ka ek office, jo insurance company ke liye claim ke paper sambhalta hai.'],
  story: [
    'You order food from a restaurant. A delivery person brings it. If the food is wrong, the restaurant must answer, not the delivery person. The TPA is the delivery person of your claim.',
    'आपने रेस्तराँ से खाना मँगाया। डिलीवरी वाला लाया। खाना ग़लत हो, तो उत्तर रेस्तराँ को देना है, डिलीवरी वाले को नहीं। TPA आपके दावे का डिलीवरी वाला है।',
    'आपने होटल से खाना मंगाया। डिलीवरी वाला लेकर आया। खाना गलत निकला, तो जवाब होटल देगा, डिलीवरी वाला नहीं। TPA आपके क्लेम का डिलीवरी वाला है।',
    'Aapne hotel se khaana mangaya. Delivery wala lekar aaya. Khaana galat nikla, toh jawab hotel dega, delivery wala nahi. TPA aapke claim ka delivery wala hai.'],
  number: [
    'For a cashless claim the clock is the same with or without a TPA: 1 hour to answer the first request, and 3 hours for the final yes when you go home.',
    'कैशलेस दावे में समय सीमा TPA के साथ या बिना समान है: पहले अनुरोध का उत्तर 1 घंटे में, और छुट्टी के समय अंतिम मंज़ूरी 3 घंटे में।',
    'कैशलेस क्लेम में टाइम वही है, TPA हो या न हो: पहली रिक्वेस्ट का जवाब 1 घंटे में, और छुट्टी के टाइम फाइनल मंज़ूरी 3 घंटे में।',
    'Cashless claim mein time wahi hai, TPA ho ya na ho: pehli request ka jawab 1 ghante mein, aur chhutti ke time final manzoori 3 ghante mein.'],
  clause: { text: 'Third Party Administrator or TPA means a company registered with the Authority, and engaged by an insurer, for a fee or by whatever name called and as may be mentioned in the health services agreement, for providing health services as mentioned under IRDAI (TPA-Health Services) Regulations as amended from time to time.', source: 'paperC',
    said: [
      'थर्ड पार्टी एडमिनिस्ट्रेटर या TPA का अर्थ है प्राधिकरण में पंजीकृत कंपनी, जिसे बीमा कंपनी शुल्क देकर (उसका नाम जो भी हो, और जैसा स्वास्थ्य सेवा समझौते में लिखा हो) IRDAI (TPA-स्वास्थ्य सेवाएँ) विनियम और उनके समय-समय के संशोधनों में बताई स्वास्थ्य सेवाएँ देने के लिए नियुक्त करती है।',
      'थर्ड पार्टी एडमिनिस्ट्रेटर या TPA मतलब ऐसी कंपनी जो सरकारी संस्था में रजिस्टर्ड है, और जिसे इंश्योरेंस कंपनी फीस देकर (नाम जो भी हो, और जैसा हेल्थ सर्विस एग्रीमेंट में लिखा हो) IRDAI (TPA-हेल्थ सर्विस) के नियमों और उनके समय-समय पर हुए बदलावों में लिखी हेल्थ सर्विस देने के लिए रखती है।',
      'Third Party Administrator ya TPA matlab aisi company jo sarkari sanstha mein registered hai, aur jise insurance company fees dekar (naam jo bhi ho, aur jaisa health service agreement mein likha ho) IRDAI (TPA-Health Services) ke niyamon aur unke samay-samay par hue badlaavon mein likhi health service dene ke liye rakhti hai.'],
    plain: ['The insurance company hires and pays the TPA. Your agreement is still with the insurance company.', 'बीमा कंपनी TPA को नियुक्त करती है और भुगतान करती है। आपका समझौता बीमा कंपनी से ही है।', 'TPA को इंश्योरेंस कंपनी रखती है और पैसे देती है। आपका एग्रीमेंट तो इंश्योरेंस कंपनी से ही है।', 'TPA ko insurance company rakhti hai aur paise deti hai. Aapka agreement toh insurance company se hi hai.'] },
  trap: [
    '"The TPA rejected it" is not the end. A refusal needs the approval of a committee inside the insurance company. If somebody says no at the TPA desk, ask for the company\'s own letter.',
    '"TPA ने अस्वीकार किया" अंत नहीं है। अस्वीकृति के लिए बीमा कंपनी की समिति की मंज़ूरी चाहिए। TPA काउंटर पर मना हो, तो कंपनी का अपना पत्र माँगिए।',
    '"TPA ने रिजेक्ट कर दिया" मतलब खेल खत्म नहीं। रिजेक्ट करने के लिए इंश्योरेंस कंपनी की कमेटी की मंज़ूरी चाहिए। TPA काउंटर पर मना हो, तो कंपनी की अपनी चिट्ठी मांगो।',
    '"TPA ne reject kar diya" matlab khel khatam nahi. Reject karne ke liye insurance company ki committee ki manzoori chahiye. TPA counter par mana ho, toh company ki apni chitthi maango.'],
  ask: [
    'Do you use a TPA or your own claims team? What is the 24-hour number? Who do I call if the TPA does not answer?',
    'आप TPA का उपयोग करते हैं या अपनी दावा टीम का? 24 घंटे वाला नंबर क्या है? TPA उत्तर न दे, तो किसे फ़ोन करूँ?',
    'क्लेम TPA देखता है या आपकी अपनी टीम? 24 घंटे वाला नंबर क्या है? TPA फोन न उठाए, तो किसको कॉल करूँ?',
    'Claim TPA dekhta hai ya aapki apni team? 24 ghante wala number kya hai? TPA phone na uthaye, toh kisko call karoon?'],
  quiz: [
    { q: ['Who pays the TPA?', 'TPA को भुगतान कौन करता है?', 'TPA को पैसे कौन देता है?', 'TPA ko paise kaun deta hai?'],
      a: [['The patient', 'रोगी', 'मरीज़', 'Mareez'], ['The hospital', 'अस्पताल', 'हॉस्पिटल', 'Hospital'], ['The insurance company', 'बीमा कंपनी', 'इंश्योरेंस कंपनी', 'Insurance company']], right: 2,
      why: ['Nobody at the TPA desk should ask you for money.', 'TPA काउंटर पर कोई आपसे पैसे नहीं माँग सकता।', 'TPA काउंटर पर कोई पैसे मांगे, तो देना मत।', 'TPA counter par koi paise maange, toh dena mat.'] },
    { q: ['The TPA desk says your claim is rejected. What next?', 'TPA काउंटर कहता है कि दावा अस्वीकार है। अब क्या?', 'TPA काउंटर वाला बोला, क्लेम रिजेक्ट है। अब क्या?', 'TPA counter wala bola, claim reject hai. Ab kya?'],
      a: [['Ask for the company\'s letter with the exact reason', 'सटीक कारण वाला कंपनी का पत्र माँगिए', 'कंपनी की चिट्ठी मांगो, जिसमें साफ कारण लिखा हो', 'Company ki chitthi maango, jismein saaf kaaran likha ho'], ['Go home, nothing can be done', 'घर जाइए, कुछ नहीं हो सकता', 'घर जाओ, कुछ नहीं हो सकता', 'Ghar jao, kuch nahi ho sakta']], right: 0,
      why: ['Only the insurance company can refuse, and it must give the reason.', 'अस्वीकार केवल बीमा कंपनी कर सकती है, और उसे कारण बताना होगा।', 'मना सिर्फ इंश्योरेंस कंपनी कर सकती है, और कारण बताना पड़ेगा।', 'Mana sirf insurance company kar sakti hai, aur kaaran batana padega.'] },
  ],
} satisfies Term;
