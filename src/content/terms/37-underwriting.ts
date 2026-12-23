import type { Term } from '../../data/schema';
export default {
  id: 'underwriting', level: 3, order: 6, visual: 'underwrite', checked: '2026-12-23', sources: ['paperB'],
  name: ['Underwriting', 'जोखिम जाँच (अंडरराइटिंग)', 'अंडरराइटिंग', 'Underwriting'],
  line: ['The company checks your health and age, then decides: yes, yes with a condition, or no.', 'कंपनी आपका स्वास्थ्य और आयु देखकर निर्णय लेती है: हाँ, शर्त के साथ हाँ, या नहीं।', 'कंपनी आपकी सेहत और उम्र देखकर फैसला करती है: हाँ, शर्त के साथ हाँ, या ना।', 'Company aapki sehat aur umar dekhkar faisla karti hai: haan, shart ke saath haan, ya na.'],
  story: [
    'Before giving a bike on rent, the owner checks your licence and age. Most people get the bike. Some pay a bigger deposit. A few are refused. A policy form works the same way.',
    'बाइक किराये पर देने से पहले मालिक लाइसेंस और आयु देखता है। अधिकांश को बाइक मिलती है। कुछ से अधिक जमा राशि ली जाती है। कुछ को मना होता है। पॉलिसी का फ़ॉर्म भी ऐसे ही चलता है।',
    'बाइक किराए पर देने से पहले मालिक लाइसेंस और उम्र देखता है। ज़्यादातर को बाइक मिल जाती है। कुछ से डिपॉज़िट ज़्यादा लेता है। कुछ को मना कर देता है। पॉलिसी का फॉर्म भी ऐसे ही चलता है।',
    'Bike kiraye par dene se pehle maalik licence aur umar dekhta hai. Zyadatar ko bike mil jaati hai. Kuch se deposit zyada leta hai. Kuch ko mana kar deta hai. Policy ka form bhi aise hi chalta hai.'],
  number: [
    'You have ₹5 lakh and want ₹10 lakh at renewal. Without a change in cover the company cannot ask for fresh tests. For the extra ₹5 lakh it can.',
    'आपके पास ₹5 लाख हैं और नवीनीकरण पर ₹10 लाख चाहिए। बीमा राशि न बदले, तो कंपनी नई जाँच नहीं माँग सकती। अतिरिक्त ₹5 लाख के लिए माँग सकती है।',
    'आपके पास ₹5 लाख का कवर है, रिन्यूअल पर ₹10 लाख चाहिए। कवर न बदलो, तो कंपनी नए टेस्ट नहीं मांग सकती। एक्स्ट्रा ₹5 लाख के लिए मांग सकती है।',
    'Aapke paas ₹5 lakh ka cover hai, renewal par ₹10 lakh chahiye. Cover na badlo, toh company naye test nahi maang sakti. Extra ₹5 lakh ke liye maang sakti hai.'],
  clause: { text: 'Insurer shall not resort to fresh underwriting by calling for medical examination, fresh proposal form etc at renewal stage where there is no change in sum insured offered. In case increase in sum insured is requested by the policyholder, the Insurer may underwrite only to the extent of increased sum insured', source: 'paperA',
    said: [
      'बीमा राशि में बदलाव न हो, तो बीमा कंपनी नवीनीकरण के समय चिकित्सा जाँच, नया प्रस्ताव फ़ॉर्म आदि माँगकर नई जोखिम जाँच नहीं करेगी। पॉलिसीधारक बीमा राशि बढ़ाने का अनुरोध करे, तो कंपनी केवल बढ़ी हुई राशि के लिए जोखिम जाँच कर सकती है।',
      'कवर वही रखा है, तो कंपनी रिन्यूअल पर मेडिकल टेस्ट, नया फॉर्म वगैरह मांगकर दोबारा जाँच नहीं करेगी। अगर पॉलिसी वाला कवर बढ़ाने को बोले, तो कंपनी सिर्फ बढ़े हुए कवर के लिए जाँच कर सकती है।',
      'Cover wahi rakha hai, toh company renewal par medical test, naya form vagairah maangkar dobara jaanch nahi karegi. Agar policy wala cover badhane ko bole, toh company sirf badhe hue cover ke liye jaanch kar sakti hai.'],
    plain: ['The big check happens once, at the start. Renewal is not a new exam.', 'बड़ी जाँच एक बार, शुरुआत में होती है। नवीनीकरण नई परीक्षा नहीं है।', 'बड़ी जाँच एक ही बार होती है, शुरू में। रिन्यूअल कोई नया एग्ज़ाम नहीं है।', 'Badi jaanch ek hi baar hoti hai, shuru mein. Renewal koi naya exam nahi hai.'] },
  trap: [
    'Some agents fill in the form for you and write "no illness" to get a quick yes. The company believes the form, not the agent. Read every answer before you sign or give the OTP.',
    'कुछ एजेंट जल्दी मंज़ूरी के लिए आपका फ़ॉर्म स्वयं भरकर "कोई बीमारी नहीं" लिख देते हैं। कंपनी फ़ॉर्म मानती है, एजेंट की बात नहीं। हस्ताक्षर या OTP देने से पहले हर उत्तर पढ़िए।',
    'कुछ एजेंट जल्दी पास कराने के लिए फॉर्म खुद भरकर "कोई बीमारी नहीं" लिख देते हैं। कंपनी फॉर्म की बात मानेगी, एजेंट की नहीं। साइन या OTP देने से पहले हर जवाब पढ़ो।',
    'Kuch agent jaldi pass karane ke liye form khud bharkar "koi bimari nahi" likh dete hain. Company form ki baat maanegi, agent ki nahi. Sign ya OTP dene se pehle har jawab padho.'],
  ask: [
    'Can I see the filled form before I sign? Which tests are needed, and who pays for them? If the answer is no, will I get the reason in writing?',
    'क्या हस्ताक्षर से पहले भरा हुआ फ़ॉर्म देख सकता/सकती हूँ? कौन सी जाँच होगी और ख़र्च कौन देगा? अस्वीकृति हो, तो क्या कारण लिखित में मिलेगा?',
    'साइन करने से पहले भरा हुआ फॉर्म दिखाओगे? कौन से टेस्ट होंगे और पैसे कौन देगा? मना हुआ, तो कारण लिखकर मिलेगा क्या?',
    'Sign karne se pehle bhara hua form dikhaoge? Kaun se test honge aur paise kaun dega? Mana hua, toh kaaran likhkar milega kya?'],
  quiz: [
    { q: ['You renew with the same cover. Can the company ask for new medical tests?', 'आप वही बीमा राशि रखकर नवीनीकरण करते हैं। क्या कंपनी नई चिकित्सा जाँच माँग सकती है?', 'वही कवर रखकर रिन्यू किया। कंपनी नए मेडिकल टेस्ट मांग सकती है क्या?', 'Wahi cover rakhkar renew kiya. Company naye medical test maang sakti hai kya?'],
      a: [['Yes, every year', 'हाँ, हर वर्ष', 'हाँ, हर साल', 'Haan, har saal'], ['No', 'नहीं', 'नहीं', 'Nahi'], ['Yes, if I made a claim', 'हाँ, यदि दावा किया हो', 'हाँ, अगर क्लेम लिया हो', 'Haan, agar claim liya ho']], right: 1,
      why: ['Paper A says no fresh check when the cover does not change.', 'दस्तावेज़ A के अनुसार बीमा राशि न बदले, तो नई जाँच नहीं।', 'पेपर A में लिखा है, कवर न बदले, तो नई जाँच नहीं।', 'Paper A mein likha hai, cover na badle, toh nayi jaanch nahi.'] },
    { q: ['One company refused you. What should you do in the next form?', 'एक कंपनी ने मना किया। अगले फ़ॉर्म में क्या करना चाहिए?', 'एक कंपनी ने मना कर दिया। अगले फॉर्म में क्या करोगे?', 'Ek company ne mana kar diya. Agle form mein kya karoge?'],
      a: [['Tell the truth about it if asked', 'पूछने पर सच बताएँ', 'पूछे, तो सच बताओ', 'Poochhe, toh sach batao'], ['Hide it', 'छिपाएँ', 'छुपा लो', 'Chhupa lo']], right: 0,
      why: ['A hidden refusal can spoil a claim later. A told one usually only changes the price.', 'छिपाई गई अस्वीकृति बाद में दावा बिगाड़ सकती है। बताने पर प्रायः केवल मूल्य बदलता है।', 'छुपाई हुई बात बाद में क्लेम खराब कर सकती है। बता दो, तो ज़्यादातर बस दाम बदलता है।', 'Chhupayi hui baat baad mein claim kharab kar sakti hai. Bata do, toh zyadatar bas daam badalta hai.'] },
  ],
} satisfies Term;
