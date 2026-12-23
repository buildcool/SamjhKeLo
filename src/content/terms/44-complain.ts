import type { Term } from '../../data/schema';
export default {
  id: 'complain', level: 3, order: 13, visual: 'complain', checked: '2026-12-23', sources: ['ombudsman'],
  name: ['Where to complain', 'शिकायत कहाँ करें', 'शिकायत कहाँ करें', 'Shikayat kahan karein'],
  line: ['First the company. Then the Insurance Ombudsman, which is free. You do not need a lawyer.', 'पहले कंपनी। फिर बीमा लोकपाल, जो निःशुल्क है। वकील की आवश्यकता नहीं।', 'पहले कंपनी। फिर बीमा लोकपाल, जो फ्री है। वकील की ज़रूरत नहीं।', 'Pehle company. Phir Bima Lokpal, jo free hai. Vakeel ki zaroorat nahi.'],
  story: [
    'A shop sells you a bad phone. You go to the shop, then to the head office, then to the consumer office. You do not start by shouting on the road. Insurance has the same steps, and they are free.',
    'दुकान ने ख़राब फ़ोन बेचा। आप पहले दुकान, फिर मुख्य कार्यालय, फिर उपभोक्ता कार्यालय जाते हैं। सड़क पर चिल्लाने से शुरू नहीं करते। बीमा में भी यही चरण हैं, और निःशुल्क हैं।',
    'दुकान ने खराब फोन दे दिया। पहले दुकान जाते हो, फिर हेड ऑफिस, फिर कंज़्यूमर ऑफिस। सड़क पर चिल्लाने से शुरू नहीं करते। इंश्योरेंस में भी यही स्टेप हैं, और फ्री हैं।',
    'Dukaan ne kharab phone de diya. Pehle dukaan jaate ho, phir head office, phir consumer office. Sadak par chillane se shuru nahi karte. Insurance mein bhi yahi step hain, aur free hain.'],
  number: [
    'If the Ombudsman decides for you and the company does not follow it within 30 days, it must pay you ₹5,000 for every day of delay. A delay of 10 days is ₹50,000.',
    'लोकपाल का निर्णय आपके पक्ष में हो और कंपनी 30 दिन में पालन न करे, तो हर दिन की देरी पर उसे आपको ₹5,000 देने होंगे। 10 दिन की देरी यानी ₹50,000।',
    'लोकपाल का फैसला आपके हक में आया और कंपनी ने 30 दिन में नहीं माना, तो हर दिन की देरी पर आपको ₹5,000 देने होंगे। 10 दिन लेट मतलब ₹50,000।',
    'Lokpal ka faisla aapke haq mein aaya aur company ne 30 din mein nahi maana, toh har din ki deri par aapko ₹5,000 dene honge. 10 din late matlab ₹50,000.'],
  clause: { text: 'The Insurer is required to comply with the award of the Insurance Ombudsman within 30 days of receipt of award by the Insurer. In case the Insurer does not honour the ombudsman award, a penalty of Rs. 5000/- per day shall be payable to the complainant.', source: 'irdai2024',
    said: [
      'बीमा कंपनी को बीमा लोकपाल का निर्णय मिलने के 30 दिन के भीतर उसका पालन करना आवश्यक है। यदि कंपनी लोकपाल के निर्णय का पालन नहीं करती, तो शिकायतकर्ता को प्रतिदिन 5000 रुपये का दंड देना होगा।',
      'इंश्योरेंस कंपनी को लोकपाल का फैसला मिलने के 30 दिन के अंदर उसे मानना ज़रूरी है। अगर कंपनी फैसला नहीं मानती, तो शिकायत करने वाले को हर दिन के 5000 रुपये जुर्माना देना पड़ेगा।',
      'Insurance company ko Lokpal ka faisla milne ke 30 din ke andar use maanna zaroori hai. Agar company faisla nahi maanti, toh shikayat karne wale ko har din ke 5000 rupaye jurmana dena padega.'],
    plain: ['The company cannot ignore the Ombudsman. The penalty goes to you, not to the government.', 'कंपनी लोकपाल की अनदेखी नहीं कर सकती। दंड की राशि आपको मिलती है, सरकार को नहीं।', 'कंपनी लोकपाल को इग्नोर नहीं कर सकती। जुर्माना आपको मिलता है, सरकार को नहीं।', 'Company Lokpal ko ignore nahi kar sakti. Jurmana aapko milta hai, sarkar ko nahi.'] },
  trap: [
    'There is a last date. Go to the Ombudsman within 1 year of the refusal, or 1 year after the 30 days without an answer. If you already took the case to a court or consumer forum, the Ombudsman cannot take it.',
    'अंतिम तारीख़ है। अस्वीकृति के 1 वर्ष के भीतर, या बिना उत्तर के 30 दिन के बाद 1 वर्ष के भीतर लोकपाल के पास जाइए। मामला अदालत या उपभोक्ता फ़ोरम में हो, तो लोकपाल उसे नहीं ले सकता।',
    'इसकी आखिरी तारीख होती है। मना होने के 1 साल के अंदर, या बिना जवाब के 30 दिन निकलने के बाद 1 साल के अंदर लोकपाल के पास जाओ। केस पहले से कोर्ट या कंज़्यूमर फोरम में है, तो लोकपाल नहीं लेगा।',
    'Iski aakhri taareekh hoti hai. Mana hone ke 1 saal ke andar, ya bina jawab ke 30 din nikalne ke baad 1 saal ke andar Lokpal ke paas jao. Case pehle se court ya consumer forum mein hai, toh Lokpal nahi lega.'],
  ask: [
    'Please give me the complaint number, the name of the complaint officer, and the address of the Ombudsman for my area.',
    'कृपया शिकायत संख्या, शिकायत अधिकारी का नाम और मेरे क्षेत्र के लोकपाल का पता दीजिए।',
    'शिकायत नंबर, शिकायत वाले अफसर का नाम और मेरे इलाके के लोकपाल का पता दे दो।',
    'Shikayat number, shikayat wale afsar ka naam aur mere ilaake ke Lokpal ka pata de do.'],
  quiz: [
    { q: ['The company has not answered for 30 days. Where can you go?', 'कंपनी ने 30 दिन तक उत्तर नहीं दिया। आप कहाँ जा सकते हैं?', 'कंपनी ने 30 दिन तक जवाब नहीं दिया। अब कहाँ जाओगे?', 'Company ne 30 din tak jawab nahi diya. Ab kahan jaoge?'],
      a: [['Nowhere', 'कहीं नहीं', 'कहीं नहीं', 'Kahin nahi'], ['The Insurance Ombudsman', 'बीमा लोकपाल', 'बीमा लोकपाल', 'Bima Lokpal'], ['The hospital', 'अस्पताल', 'हॉस्पिटल', 'Hospital']], right: 1,
      why: ['Silence for 30 days opens the next step.', '30 दिन की चुप्पी अगला चरण खोलती है।', '30 दिन की चुप्पी से अगला स्टेप खुल जाता है।', '30 din ki chuppi se agla step khul jaata hai.'] },
    { q: ['How much does the Ombudsman charge you?', 'लोकपाल आपसे कितना शुल्क लेता है?', 'लोकपाल आपसे कितने पैसे लेता है?', 'Lokpal aapse kitne paise leta hai?'],
      a: [['₹0', '₹0', '₹0', '₹0'], ['₹5,000', '₹5,000', '₹5,000', '₹5,000']], right: 0,
      why: ['It is free, and you speak for yourself.', 'यह निःशुल्क है, और आप स्वयं अपनी बात रखते हैं।', 'ये फ्री है, और आप खुद अपनी बात रखते हो।', 'Ye free hai, aur aap khud apni baat rakhte ho.'] },
  ],
} satisfies Term;
