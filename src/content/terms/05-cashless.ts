import type { Term } from '../../data/schema';
export default {
  id: 'cashless', level: 1, order: 5, visual: 'cashless', checked: '2026-12-22',
  name: ['Cashless', 'कैशलेस', 'कैशलेस', 'Cashless'],
  line: ['The company pays the hospital directly, so you do not arrange the big bill.', 'कंपनी सीधे अस्पताल को भुगतान करती है, आपको बड़ा बिल नहीं जुटाना पड़ता।', 'कंपनी सीधा हॉस्पिटल को पैसे देती है, आपको बड़ा बिल अरेंज नहीं करना पड़ता।', 'Company seedha hospital ko paise deti hai, aapko bada bill arrange nahi karna padta.'],
  story: [
    'Your brother is at the restaurant and says, "Eat, I will settle the bill with the owner." You only pay for the extra things you order for yourself. Cashless works like that.',
    'आपका भाई होटल में कहता है, "आप खाइए, बिल मैं मालिक से निपटा लूँगा।" आप केवल अपनी अतिरिक्त चीज़ों के पैसे देते हैं। कैशलेस ऐसा ही है।',
    'होटल में भाई बोलता है, "तू खा, बिल मैं मालिक से देख लूँगा।" आप बस अपनी एक्स्ट्रा चीज़ों के पैसे देते हैं। कैशलेस ऐसा ही है।',
    'Hotel mein bhai bolta hai, "Tu kha, bill main maalik se dekh lunga." Aap bas apni extra cheezon ke paise dete hain. Cashless aisa hi hai.'],
  number: [
    'By official rule the company must answer the first request within 1 hour. At discharge it must give the final yes within 3 hours. If it is late, the company pays the extra hospital charge.',
    'आधिकारिक नियम के अनुसार कंपनी को पहले अनुरोध का उत्तर 1 घंटे में देना है। छुट्टी के समय अंतिम स्वीकृति 3 घंटे में देनी है। देर होने पर अस्पताल का अतिरिक्त शुल्क कंपनी देगी।',
    'नियम ये है कि कंपनी पहली रिक्वेस्ट का जवाब 1 घंटे में दे। छुट्टी के टाइम फाइनल हाँ 3 घंटे में दे। लेट किया, तो हॉस्पिटल का एक्स्ट्रा चार्ज कंपनी भरेगी।',
    'Niyam ye hai ki company pehli request ka jawab 1 ghante mein de. Chhutti ke time final haan 3 ghante mein de. Late kiya, toh hospital ka extra charge company bharegi.'],
  clause: { text: 'Insurer shall decide on the request for cashless authorization immediately but not more than one hour of receipt of request.', source: 'irdai2024',
    said: [
      'बीमा कंपनी कैशलेस की अनुमति के अनुरोध पर तुरंत निर्णय लेगी, और अनुरोध मिलने के एक घंटे से अधिक नहीं लेगी।',
      'कैशलेस की रिक्वेस्ट पर बीमा कंपनी तुरंत फैसला करेगी, और रिक्वेस्ट मिलने के बाद एक घंटे से ज़्यादा नहीं लेगी।',
      'Cashless ki request par insurance company turant faisla karegi, aur request milne ke baad ek ghante se zyada nahi legi.'],
    plain: ['The company has at most one hour to answer.', 'कंपनी के पास उत्तर देने के लिए अधिकतम एक घंटा है।', 'जवाब देने के लिए कंपनी के पास ज़्यादा से ज़्यादा एक घंटा है।', 'Jawab dene ke liye company ke paas zyada se zyada ek ghanta hai.'] },
  trap: [
    'Cashless does not mean zero bill. Items such as gloves, food for visitors and phone charges can still come to you. The first approval can also be smaller than the final bill.',
    'कैशलेस का अर्थ शून्य बिल नहीं है। दस्ताने, आगंतुकों का भोजन और फ़ोन शुल्क जैसी चीज़ें आपको देनी पड़ सकती हैं। पहली स्वीकृति अंतिम बिल से कम भी हो सकती है।',
    'कैशलेस मतलब ज़ीरो बिल नहीं। ग्लव्स, घरवालों का खाना और फोन का चार्ज आपको देना पड़ सकता है। पहला अप्रूवल फाइनल बिल से कम भी हो सकता है।',
    'Cashless matlab zero bill nahi. Gloves, gharwalon ka khaana aur phone ka charge aapko dena pad sakta hai. Pehla approval final bill se kam bhi ho sakta hai.'],
  ask: [
    'Which hospitals near my home are cashless today? Whom do I call at night?',
    'आज मेरे घर के पास कौन से अस्पताल कैशलेस हैं? रात में किसे फ़ोन करूँ?',
    'आज की डेट में मेरे घर के पास कौन से हॉस्पिटल कैशलेस हैं? रात को किसको कॉल करूँ?',
    'Aaj ki date mein mere ghar ke paas kaun se hospital cashless hain? Raat ko kisko call karun?'],
  quiz: [
    { q: ['The hospital desk sent your cashless request. How long can the company take to answer?', 'अस्पताल ने आपका कैशलेस अनुरोध भेज दिया। कंपनी उत्तर देने में अधिकतम कितना समय ले सकती है?', 'हॉस्पिटल ने आपकी कैशलेस रिक्वेस्ट भेज दी। कंपनी जवाब देने में कितना टाइम ले सकती है?', 'Hospital ne aapki cashless request bhej di. Company jawab dene mein kitna time le sakti hai?'],
      a: [['1 hour', '1 घंटा', '1 घंटा', '1 ghanta'], ['1 day', '1 दिन', '1 दिन', '1 din'], ['7 days', '7 दिन', '7 दिन', '7 din']], right: 0,
      why: ['The May 2024 official rule says at most one hour.', 'मई 2024 का आधिकारिक नियम अधिकतम एक घंटा कहता है।', 'मई 2024 का सरकारी नियम बोलता है, ज़्यादा से ज़्यादा एक घंटा।', 'May 2024 ka official rule bolta hai, zyada se zyada ek ghanta.'] },
    { q: ['Cashless is approved. Can you still have something to pay?', 'कैशलेस स्वीकृत हो गया। क्या फिर भी आपको कुछ देना पड़ सकता है?', 'कैशलेस अप्रूव हो गया। फिर भी कुछ देना पड़ सकता है क्या?', 'Cashless approve ho gaya. Phir bhi kuch dena pad sakta hai kya?'],
      a: [['No, never', 'नहीं, कभी नहीं', 'नहीं, कभी नहीं', 'Nahi, kabhi nahi'], ['Yes, for items the policy does not cover', 'हाँ, उन चीज़ों के लिए जो पॉलिसी में नहीं हैं', 'हाँ, जो चीज़ें पॉलिसी में नहीं हैं उनका', 'Haan, jo cheezein policy mein nahi hain unka']], right: 1,
      why: ['Ask the desk for the list of such items before discharge.', 'छुट्टी से पहले काउंटर से ऐसी चीज़ों की सूची माँगिए।', 'छुट्टी से पहले डेस्क से ऐसी चीज़ों की लिस्ट मांग लीजिए।', 'Chhutti se pehle desk se aisi cheezon ki list maang lijiye.'] },
  ],
} satisfies Term;
