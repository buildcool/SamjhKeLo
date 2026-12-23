import type { Term } from '../../data/schema';
export default {
  id: 'maternity', level: 2, order: 10, visual: 'maternity', checked: '2026-12-23', sources: ['paperA', 'paperB'],
  name: ['Maternity and newborn', 'प्रसूति और नवजात', 'डिलीवरी और नया बच्चा', 'Delivery aur naya baccha'],
  line: ['Cover for a birth and for the new baby. It has its own long wait and its own small limit.', 'प्रसव और नवजात शिशु का कवर। इसकी अपनी लंबी प्रतीक्षा और अपनी छोटी सीमा होती है।', 'डिलीवरी और नए बच्चे का कवर। इसकी अपनी लंबी वेटिंग और अपनी छोटी लिमिट होती है।', 'Delivery aur naye bacche ka cover. Iski apni lambi waiting aur apni chhoti limit hoti hai.'],
  story: [
    'Neha and Aman got married and bought a policy when Neha was already 3 months pregnant. They thought, "Now the hospital bill is handled." At the hospital they learned that the birth cover starts only after 2 years. A birth must be planned in the policy before it is planned at home.',
    'नेहा और अमन का विवाह हुआ। नेहा 3 महीने की गर्भवती थी, तब उन्होंने पॉलिसी ली। सोचा, "अब अस्पताल का बिल संभल जाएगा।" अस्पताल में पता चला कि प्रसव का कवर 2 वर्ष बाद शुरू होता है। प्रसव की योजना पॉलिसी में बहुत पहले बनानी पड़ती है।',
    'नेहा और अमन की शादी हुई। नेहा 3 महीने की प्रेग्नेंट थी, तब पॉलिसी ली। सोचा, "अब हॉस्पिटल का बिल सेट है।" हॉस्पिटल में पता चला कि डिलीवरी का कवर तो 2 साल बाद चालू होगा। बच्चे की प्लानिंग से पहले पॉलिसी की प्लानिंग करनी पड़ती है।',
    'Neha aur Aman ki shaadi hui. Neha 3 mahine ki pregnant thi, tab policy li. Socha, "Ab hospital ka bill set hai." Hospital mein pata chala ki delivery ka cover toh 2 saal baad chaalu hoga. Bacche ki planning se pehle policy ki planning karni padti hai.'],
  number: [
    'Three real papers, three answers. Paper A: the wait is 9 to 48 months by plan, and with a cover of ₹10,00,000 the birth amount added is only ₹12,000 a year. Paper C: 24 months, if you buy the add-on. Paper B: a normal birth is never covered.',
    'तीन वास्तविक दस्तावेज़, तीन उत्तर। दस्तावेज़ A: प्लान के अनुसार 9 से 48 महीने की प्रतीक्षा, और ₹10,00,000 की बीमा राशि पर प्रसव के लिए केवल ₹12,000 प्रति वर्ष। दस्तावेज़ C: 24 महीने, यदि ऐड-ऑन लिया हो। दस्तावेज़ B: सामान्य प्रसव कभी शामिल नहीं।',
    'तीन असली पेपर, तीन जवाब। पेपर A: प्लान के हिसाब से 9 से 48 महीने की वेटिंग, और ₹10,00,000 के कवर पर डिलीवरी के बस ₹12,000 साल के जुड़ते हैं। पेपर C: 24 महीने, वो भी ऐड-ऑन लिया हो तो। पेपर B: नॉर्मल डिलीवरी कभी कवर नहीं।',
    'Teen asli paper, teen jawab. Paper A: plan ke hisaab se 9 se 48 mahine ki waiting, aur ₹10,00,000 ke cover par delivery ke bas ₹12,000 saal ke judte hain. Paper C: 24 mahine, woh bhi add-on liya ho toh. Paper B: normal delivery kabhi cover nahi.'],
  clause: { text: 'The delivery shall occur after the completion of the 24 month waiting period under this Benefit. The wait period shall start from the Policy Start Date or on attaining age of 18 years, whichever is later. A fresh 24 month waiting period will apply following a claim under this benefit.', source: 'paperC',
    said: [
      'प्रसव इस लाभ की 24 महीने की प्रतीक्षा अवधि पूरी होने के बाद होना चाहिए। प्रतीक्षा अवधि पॉलिसी शुरू होने की तारीख़ से या 18 वर्ष की आयु पूरी होने से शुरू होगी, जो भी बाद में हो। इस लाभ में एक दावे के बाद 24 महीने की नई प्रतीक्षा अवधि लागू होगी।',
      'डिलीवरी इस फायदे की 24 महीने की वेटिंग पूरी होने के बाद होनी चाहिए। वेटिंग पॉलिसी शुरू होने की तारीख से या 18 साल का होने से गिनेंगे, जो बाद में हो। एक बार इसमें क्लेम ले लिया, तो फिर से 24 महीने की नई वेटिंग लगेगी।',
      'Delivery is fayde ki 24 mahine ki waiting poori hone ke baad honi chahiye. Waiting policy shuru hone ki taareekh se ya 18 saal ka hone se ginenge, jo baad mein ho. Ek baar isme claim le liya, toh phir se 24 mahine ki nayi waiting lagegi.'],
    plain: ['Two years of waiting for the first baby, and two more after that claim for the next one.', 'पहले शिशु के लिए दो वर्ष की प्रतीक्षा, और उस दावे के बाद अगले के लिए फिर दो वर्ष।', 'पहले बच्चे के लिए दो साल रुको, और उस क्लेम के बाद अगले बच्चे के लिए फिर दो साल।', 'Pehle bacche ke liye do saal ruko, aur us claim ke baad agle bacche ke liye phir do saal.'] },
  trap: [
    'In paper A, all problems related to the birth are also paid only from the small birth amount, not from your full ₹10,00,000. An emergency caesarean can cost much more. Also ask from which day the baby is covered. Without it, the baby\'s own stay in the ICU may be your bill.',
    'दस्तावेज़ A में प्रसव से जुड़ी सभी जटिलताएँ भी केवल प्रसव की छोटी राशि से चुकाई जाती हैं, पूरे ₹10,00,000 से नहीं। आपात सिज़ेरियन का ख़र्च इससे बहुत अधिक हो सकता है। यह भी पूछिए कि शिशु किस दिन से शामिल है। नहीं तो शिशु के ICU का बिल आपका हो सकता है।',
    'पेपर A में डिलीवरी से जुड़ी हर दिक्कत का पैसा भी उसी छोटे अमाउंट से आता है, पूरे ₹10,00,000 से नहीं। इमरजेंसी ऑपरेशन इससे बहुत महंगा पड़ सकता है। ये भी पूछो कि बच्चा किस दिन से कवर है। वरना बच्चे के ICU का बिल आपका हो सकता है।',
    'Paper A mein delivery se judi har dikkat ka paisa bhi usi chhote amount se aata hai, poore ₹10,00,000 se nahi. Emergency operation isse bahut mehnga pad sakta hai. Ye bhi poochho ki baccha kis din se cover hai. Warna bacche ke ICU ka bill aapka ho sakta hai.'],
  ask: [
    'After how many months can I claim for a birth? How much for normal and for caesarean? From which day is the baby covered, and how do I add the baby?',
    'कितने महीने बाद प्रसव का दावा कर सकते हैं? सामान्य और सिज़ेरियन के लिए कितनी राशि है? शिशु किस दिन से शामिल है और उसे कैसे जोड़ें?',
    'कितने महीने बाद डिलीवरी का क्लेम ले सकते हैं? नॉर्मल और ऑपरेशन के कितने मिलेंगे? बच्चा किस दिन से कवर है, और उसे कैसे जोड़ें?',
    'Kitne mahine baad delivery ka claim le sakte hain? Normal aur operation ke kitne milenge? Baccha kis din se cover hai, aur use kaise jodein?'],
  quiz: [
    { q: ['Your policy has a 24-month wait for birth. You are planning a baby. When should you buy?', 'आपकी पॉलिसी में प्रसव की 24 महीने की प्रतीक्षा है। आप शिशु की योजना बना रहे हैं। पॉलिसी कब लें?', 'पॉलिसी में डिलीवरी की 24 महीने की वेटिंग है। बच्चे की प्लानिंग है। पॉलिसी कब लेनी चाहिए?', 'Policy mein delivery ki 24 mahine ki waiting hai. Bacche ki planning hai. Policy kab leni chahiye?'],
      a: [['When the pregnancy test is positive', 'गर्भ की जाँच सकारात्मक आने पर', 'प्रेग्नेंसी टेस्ट पॉज़िटिव आने पर', 'Pregnancy test positive aane par'], ['One week before the birth', 'प्रसव से एक सप्ताह पहले', 'डिलीवरी से एक हफ्ता पहले', 'Delivery se ek hafta pehle'], ['More than 2 years before the birth', 'प्रसव से 2 वर्ष से अधिक पहले', 'डिलीवरी से 2 साल से भी पहले', 'Delivery se 2 saal se bhi pehle']], right: 2,
      why: ['The birth itself must come after the wait is over.', 'प्रसव प्रतीक्षा पूरी होने के बाद होना चाहिए।', 'डिलीवरी वेटिंग पूरी होने के बाद होनी चाहिए।', 'Delivery waiting poori hone ke baad honi chahiye.'] },
    { q: ['The bill is ₹80,000 and the birth limit is ₹50,000. The total cover is ₹10,00,000. How much do you pay?', 'बिल ₹80,000 है और प्रसव की सीमा ₹50,000। कुल बीमा राशि ₹10,00,000 है। आप कितना देंगे?', 'बिल ₹80,000 का और डिलीवरी की लिमिट ₹50,000। टोटल कवर ₹10,00,000। आप कितना देंगे?', 'Bill ₹80,000 ka aur delivery ki limit ₹50,000. Total cover ₹10,00,000. Aap kitna denge?'],
      a: [['₹0', '₹0', '₹0', '₹0'], ['₹30,000', '₹30,000', '₹30,000', '₹30,000'], ['₹80,000', '₹80,000', '₹80,000', '₹80,000']], right: 1,
      why: ['For a birth the small birth limit counts, not the total cover.', 'प्रसव में प्रसव की छोटी सीमा गिनी जाती है, कुल बीमा राशि नहीं।', 'डिलीवरी में डिलीवरी वाली छोटी लिमिट चलती है, टोटल कवर नहीं।', 'Delivery mein delivery wali chhoti limit chalti hai, total cover nahi.'] },
  ],
} satisfies Term;
