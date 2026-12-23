import type { Term } from '../../data/schema';
export default {
  id: 'fixed-or-bill', level: 3, order: 7, visual: 'fixedBill', checked: '2026-12-23', sources: ['paperB'],
  name: ['Fixed money or actual bill', 'निश्चित राशि या वास्तविक बिल', 'फिक्स पैसा या असली बिल', 'Fixed paisa ya asli bill'],
  line: ['One kind of policy pays the hospital bill. The other gives a fixed amount if a listed thing happens.', 'एक प्रकार की पॉलिसी अस्पताल का बिल चुकाती है। दूसरी, सूची में लिखी घटना होने पर निश्चित राशि देती है।', 'एक वाली पॉलिसी हॉस्पिटल का बिल भरती है। दूसरी, लिस्ट में लिखी चीज़ हो जाए, तो फिक्स पैसा देती है।', 'Ek wali policy hospital ka bill bharti hai. Doosri, list mein likhi cheez ho jaaye, toh fixed paisa deti hai.'],
  story: [
    'Your friend can say, "I will pay your restaurant bill, whatever it is, up to ₹1,000." Or, "Here is ₹500 in your hand, eat what you like." The first is bill insurance. The second is fixed-money insurance.',
    'मित्र कह सकता है, "रेस्तराँ का जो बिल आए, ₹1,000 तक मैं दूँगा।" या, "यह लो ₹500, जो चाहो खाओ।" पहला बिल वाला बीमा है। दूसरा निश्चित राशि वाला।',
    'दोस्त बोल सकता है, "होटल का जो बिल आए, ₹1,000 तक मैं भरूँगा।" या, "ये लो ₹500, जो मन करे खा लो।" पहला बिल वाला इंश्योरेंस है। दूसरा फिक्स पैसे वाला।',
    'Dost bol sakta hai, "Hotel ka jo bill aaye, ₹1,000 tak main bharunga." Ya, "Ye lo ₹500, jo mann kare kha lo." Pehla bill wala insurance hai. Doosra fixed paise wala.'],
  number: [
    'Cancer is found. The bill policy pays the ₹2 lakh hospital bill. A fixed policy of ₹5 lakh pays ₹5 lakh. If you have both, you get ₹7 lakh in all, and the extra helps while you cannot work.',
    'कैंसर का पता चला। बिल वाली पॉलिसी ₹2 लाख का अस्पताल बिल देती है। ₹5 लाख की निश्चित पॉलिसी ₹5 लाख देती है। दोनों हों, तो कुल ₹7 लाख, और अतिरिक्त राशि काम न कर पाने के समय सहारा है।',
    'कैंसर निकला। बिल वाली पॉलिसी ₹2 लाख का हॉस्पिटल बिल भरती है। ₹5 लाख की फिक्स वाली ₹5 लाख देती है। दोनों हैं, तो टोटल ₹7 लाख, और एक्स्ट्रा पैसा तब काम आएगा जब नौकरी पर नहीं जा पाओगे।',
    'Cancer nikla. Bill wali policy ₹2 lakh ka hospital bill bharti hai. ₹5 lakh ki fixed wali ₹5 lakh deti hai. Dono hain, toh total ₹7 lakh, aur extra paisa tab kaam aayega jab naukri par nahi ja paoge.'],
  clause: { text: 'On occurrence of the insured event, the policyholders can claim from all Insurers under all policies.', source: 'irdai2024',
    said: [
      'बीमित घटना होने पर पॉलिसीधारक सभी पॉलिसियों में सभी बीमा कंपनियों से दावा कर सकते हैं।',
      'जिस चीज़ का इंश्योरेंस है वो हो जाए, तो पॉलिसी वाले सारी पॉलिसी में सारी कंपनियों से क्लेम ले सकते हैं।',
      'Jis cheez ka insurance hai woh ho jaaye, toh policy wale saari policy mein saari companiyon se claim le sakte hain.'],
    plain: ['This line is about fixed-money policies. Each one pays in full. Bill policies together never pay more than the bill.', 'यह पंक्ति निश्चित राशि वाली पॉलिसियों के लिए है। हर एक पूरी राशि देती है। बिल वाली पॉलिसियाँ मिलकर भी बिल से अधिक नहीं देतीं।', 'ये लाइन फिक्स पैसे वाली पॉलिसी के लिए है। हर एक अपना पूरा पैसा देगी। बिल वाली सब मिलाकर भी बिल से ज़्यादा नहीं देंगी।', 'Ye line fixed paise wali policy ke liye hai. Har ek apna poora paisa degi. Bill wali sab milakar bhi bill se zyada nahi dengi.'] },
  trap: [
    'A fixed-money policy pays only for the illnesses on its list, and often only at a serious stage. It is not a replacement for a bill policy. Dengue, a broken leg or an ordinary operation gets nothing from it.',
    'निश्चित राशि वाली पॉलिसी केवल सूची की बीमारियों पर, और प्रायः गंभीर अवस्था में ही देती है। यह बिल वाली पॉलिसी का विकल्प नहीं है। डेंगू, टूटी टाँग या सामान्य ऑपरेशन पर इससे कुछ नहीं मिलता।',
    'फिक्स पैसे वाली पॉलिसी सिर्फ लिस्ट वाली बीमारी पर देती है, और अक्सर सीरियस स्टेज पर ही। ये बिल वाली पॉलिसी की जगह नहीं ले सकती। डेंगू, टूटी टांग या नॉर्मल ऑपरेशन पर इससे कुछ नहीं मिलेगा।',
    'Fixed paise wali policy sirf list wali bimari par deti hai, aur aksar serious stage par hi. Ye bill wali policy ki jagah nahi le sakti. Dengue, tooti taang ya normal operation par isse kuch nahi milega.'],
  ask: [
    'Does this policy pay the bill or a fixed amount? Please show the list of illnesses and the stage at which it pays. How many days must I live after the diagnosis?',
    'यह पॉलिसी बिल चुकाती है या निश्चित राशि देती है? बीमारियों की सूची और भुगतान की अवस्था दिखाइए। निदान के बाद कितने दिन जीवित रहना आवश्यक है?',
    'ये पॉलिसी बिल भरती है या फिक्स पैसा देती है? बीमारियों की लिस्ट और किस स्टेज पर पैसा मिलेगा, वो दिखाओ। बीमारी पता चलने के बाद कितने दिन की शर्त है?',
    'Ye policy bill bharti hai ya fixed paisa deti hai? Bimariyon ki list aur kis stage par paisa milega, woh dikhao. Bimari pata chalne ke baad kitne din ki shart hai?'],
  quiz: [
    { q: ['You can buy only one policy first. Which one covers dengue, accidents and operations?', 'पहले केवल एक पॉलिसी ले सकते हैं। डेंगू, दुर्घटना और ऑपरेशन किसमें शामिल हैं?', 'पहले एक ही पॉलिसी ले सकते हो। डेंगू, एक्सीडेंट और ऑपरेशन किसमें कवर होंगे?', 'Pehle ek hi policy le sakte ho. Dengue, accident aur operation kismein cover honge?'],
      a: [['The one that pays the bill', 'जो बिल चुकाती है', 'जो बिल भरती है', 'Jo bill bharti hai'], ['The fixed-money one', 'निश्चित राशि वाली', 'फिक्स पैसे वाली', 'Fixed paise wali']], right: 0,
      why: ['Start with the bill policy. The fixed one is an extra.', 'बिल वाली पॉलिसी से शुरू कीजिए। निश्चित राशि वाली अतिरिक्त है।', 'पहले बिल वाली लो। फिक्स वाली एक्स्ट्रा है।', 'Pehle bill wali lo. Fixed wali extra hai.'] },
    { q: ['You have two bill policies and one bill of ₹3 lakh. How much can you get in total?', 'आपके पास बिल वाली दो पॉलिसियाँ और ₹3 लाख का एक बिल है। कुल कितना मिल सकता है?', 'बिल वाली दो पॉलिसी हैं और ₹3 लाख का एक बिल। टोटल कितना मिल सकता है?', 'Bill wali do policy hain aur ₹3 lakh ka ek bill. Total kitna mil sakta hai?'],
      a: [['₹6 lakh', '₹6 लाख', '₹6 लाख', '₹6 lakh'], ['₹3 lakh', '₹3 लाख', '₹3 लाख', '₹3 lakh'], ['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi']], right: 1,
      why: ['Bill policies pay the loss, not a profit.', 'बिल वाली पॉलिसियाँ नुक़सान भरती हैं, लाभ नहीं देतीं।', 'बिल वाली पॉलिसी नुकसान भरती है, कमाई नहीं कराती।', 'Bill wali policy nuksaan bharti hai, kamaai nahi karati.'] },
  ],
} satisfies Term;
