import type { Term } from '../../data/schema';
export default {
  id: 'summary-sheet', level: 3, order: 14, visual: 'sheet', checked: '2026-12-23', sources: ['paperB'],
  name: ['Policy summary sheet and code', 'पॉलिसी सारांश पत्र और कोड', 'पॉलिसी की समरी शीट और कोड', 'Policy ki summary sheet aur code'],
  line: ['A short summary (CIS) that every company must give you, and a code (UIN) that names the exact policy.', 'छोटा सारांश (CIS) जो हर कंपनी को देना होता है, और एक कोड (UIN) जो ठीक उसी पॉलिसी की पहचान है।', 'छोटी सी समरी (CIS) जो हर कंपनी को देनी ही पड़ती है, और एक कोड (UIN) जो बताता है कि पॉलिसी कौन सी है।', 'Chhoti si summary (CIS) jo har company ko deni hi padti hai, aur ek code (UIN) jo batata hai ki policy kaun si hai.'],
  story: [
    'A biscuit packet has a small table: sugar, fat, date. You do not read the factory manual. The summary sheet is that small table for your policy. The code is its number plate.',
    'बिस्किट के पैकेट पर छोटी तालिका होती है: चीनी, वसा, तारीख़। आप कारख़ाने की पुस्तिका नहीं पढ़ते। सारांश पत्र पॉलिसी की वही तालिका है। कोड उसकी नंबर प्लेट है।',
    'बिस्किट के पैकेट पर छोटी टेबल होती है: चीनी, फैट, तारीख। फैक्ट्री की पूरी किताब कोई नहीं पढ़ता। समरी शीट पॉलिसी की वही छोटी टेबल है। कोड उसकी नंबर प्लेट है।',
    'Biscuit ke packet par chhoti table hoti hai: cheeni, fat, taareekh. Factory ki poori kitaab koi nahi padhta. Summary sheet policy ki wahi chhoti table hai. Code uski number plate hai.'],
  number: [
    'The full wording of one real policy has 45 pages. Its summary sheet has 13. Read the sheet first, then use its clause numbers to open the right page of the long paper.',
    'एक वास्तविक पॉलिसी का पूरा दस्तावेज़ 45 पृष्ठ का है। उसका सारांश पत्र 13 पृष्ठ का। पहले सारांश पढ़िए, फिर उसके धारा क्रमांक से लंबे दस्तावेज़ का सही पृष्ठ खोलिए।',
    'एक असली पॉलिसी का पूरा पेपर 45 पेज का है। उसकी समरी शीट 13 पेज की। पहले शीट पढ़ो, फिर उसमें लिखे क्लॉज़ नंबर से बड़े पेपर का सही पेज खोलो।',
    'Ek asli policy ka poora paper 45 page ka hai. Uski summary sheet 13 page ki. Pehle sheet padho, phir usmein likhe clause number se bade paper ka sahi page kholo.'],
  clause: { text: 'CIS is to be provided with every policy in the format as given in Annexure 1. It is a document provided by the Insurer along with the policy document that explains in simple words, basic features of a policy at one place. On request, CIS will be made available in local language.', source: 'irdai2024',
    said: [
      'CIS हर पॉलिसी के साथ अनुलग्नक 1 में दिए प्रारूप में देनी होगी। यह बीमा कंपनी द्वारा पॉलिसी दस्तावेज़ के साथ दिया जाने वाला दस्तावेज़ है जो पॉलिसी की मुख्य बातें सरल शब्दों में एक जगह समझाता है। अनुरोध पर CIS स्थानीय भाषा में उपलब्ध कराई जाएगी।',
      'CIS हर पॉलिसी के साथ देनी होगी, उसी फॉर्मेट में जो एनेक्सचर 1 में है। ये इंश्योरेंस कंपनी पॉलिसी के पेपर के साथ देती है, और इसमें पॉलिसी की मेन बातें आसान शब्दों में एक जगह लिखी होती हैं। मांगने पर CIS आपकी लोकल भाषा में मिलेगी।',
      'CIS har policy ke saath deni hogi, usi format mein jo Annexure 1 mein hai. Ye insurance company policy ke paper ke saath deti hai, aur ismein policy ki main baatein aasaan shabdon mein ek jagah likhi hoti hain. Maangne par CIS aapki local bhasha mein milegi.'],
    plain: ['You can ask for the summary sheet in your own language. It is a rule, not a favour.', 'आप सारांश पत्र अपनी भाषा में माँग सकते हैं। यह नियम है, उपकार नहीं।', 'आप समरी शीट अपनी भाषा में मांग सकते हो। ये नियम है, एहसान नहीं।', 'Aap summary sheet apni bhasha mein maang sakte ho. Ye niyam hai, ehsaan nahi.'] },
  trap: [
    'You may be asked to sign that you received the sheet. Do not sign before you see it. And compare the code on the sheet, the policy and the advertisement: a similar name can be another policy.',
    'आपसे पत्र मिलने के हस्ताक्षर माँगे जा सकते हैं। देखे बिना हस्ताक्षर न कीजिए। पत्र, पॉलिसी और विज्ञापन का कोड मिलाइए: मिलता-जुलता नाम दूसरी पॉलिसी हो सकती है।',
    'आपसे साइन मांगेंगे कि शीट मिल गई। देखे बिना साइन मत करो। और शीट, पॉलिसी और ऐड का कोड मिलाओ: मिलता-जुलता नाम किसी दूसरी पॉलिसी का हो सकता है।',
    'Aapse sign maangenge ki sheet mil gayi. Dekhe bina sign mat karo. Aur sheet, policy aur ad ka code milao: milta-julta naam kisi doosri policy ka ho sakta hai.'],
  ask: [
    'Please send me the summary sheet (CIS) in my language and the policy code (UIN) before I pay.',
    'भुगतान से पहले कृपया सारांश पत्र (CIS) मेरी भाषा में और पॉलिसी कोड (UIN) भेजिए।',
    'पैसे भरने से पहले समरी शीट (CIS) मेरी भाषा में और पॉलिसी का कोड (UIN) भेज दो।',
    'Paise bharne se pehle summary sheet (CIS) meri bhasha mein aur policy ka code (UIN) bhej do.'],
  quiz: [
    { q: ['What does the UIN code tell you?', 'UIN कोड क्या बताता है?', 'UIN कोड से क्या पता चलता है?', 'UIN code se kya pata chalta hai?'],
      a: [['Exactly which policy it is', 'ठीक कौन सी पॉलिसी है', 'पक्का कौन सी पॉलिसी है', 'Pakka kaun si policy hai'], ['Your bank account', 'आपका बैंक खाता', 'आपका बैंक खाता', 'Aapka bank khaata'], ['The hospital\'s number', 'अस्पताल का नंबर', 'हॉस्पिटल का नंबर', 'Hospital ka number']], right: 0,
      why: ['Names can look the same. Codes do not.', 'नाम मिल सकते हैं, कोड नहीं।', 'नाम मिल सकते हैं, कोड नहीं।', 'Naam mil sakte hain, code nahi.'] },
    { q: ['Can you ask for the summary sheet in your local language?', 'क्या आप सारांश पत्र स्थानीय भाषा में माँग सकते हैं?', 'समरी शीट अपनी लोकल भाषा में मांग सकते हो क्या?', 'Summary sheet apni local bhasha mein maang sakte ho kya?'],
      a: [['No, only English', 'नहीं, केवल अंग्रेज़ी', 'नहीं, सिर्फ इंग्लिश', 'Nahi, sirf English'], ['Yes, on request', 'हाँ, अनुरोध पर', 'हाँ, मांगने पर', 'Haan, maangne par']], right: 1,
      why: ['The official rule says so.', 'आधिकारिक नियम यही कहता है।', 'सरकारी नियम में यही लिखा है।', 'Official rule mein yahi likha hai.'] },
  ],
} satisfies Term;
