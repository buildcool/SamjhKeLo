import type { Term } from '../../data/schema';
export default {
  id: 'ayush', level: 2, order: 11, visual: 'ayush', checked: '2026-12-23', sources: ['paperA', 'irdai2024'],
  name: ['AYUSH treatment', 'AYUSH इलाज', 'AYUSH इलाज', 'AYUSH ilaaj'],
  line: ['Ayurveda, Yoga, Unani, Siddha and Homeopathy, when you are admitted in a proper hospital for it.', 'आयुर्वेद, योग, यूनानी, सिद्ध और होम्योपैथी का इलाज, जब आप उचित अस्पताल में भर्ती हों।', 'आयुर्वेद, योग, यूनानी, सिद्ध और होम्योपैथी का इलाज, जब आप ढंग के हॉस्पिटल में एडमिट हों।', 'Ayurveda, Yoga, Unani, Siddha aur Homeopathy ka ilaaj, jab aap dhang ke hospital mein admit hon.'],
  story: [
    'Chacha ji trusts Ayurveda for his back pain. He has two choices: a government Ayurveda hospital with doctors and beds, or a hill resort with oil massage and a pool. Both say "Ayurveda" on the board. A policy looks at which one is really a hospital.',
    'चाचा जी को कमर दर्द में आयुर्वेद पर भरोसा है। उनके पास दो विकल्प हैं: डॉक्टर और बिस्तर वाला सरकारी आयुर्वेद अस्पताल, या तेल मालिश और पूल वाला पहाड़ी रिसॉर्ट। दोनों के बोर्ड पर "आयुर्वेद" लिखा है। पॉलिसी देखती है कि असल में अस्पताल कौन सा है।',
    'चाचा जी को कमर दर्द में आयुर्वेद पर भरोसा है। दो ऑप्शन हैं: सरकारी आयुर्वेद हॉस्पिटल, जहाँ डॉक्टर और बेड हैं, या पहाड़ों वाला रिसॉर्ट, जहाँ तेल मालिश और पूल है। दोनों के बोर्ड पर "आयुर्वेद" लिखा है। पॉलिसी ये देखती है कि असली हॉस्पिटल कौन सा है।',
    'Chacha ji ko kamar dard mein ayurveda par bharosa hai. Do option hain: sarkari ayurveda hospital, jahan doctor aur bed hain, ya pahadon wala resort, jahan tel maalish aur pool hai. Dono ke board par "Ayurveda" likha hai. Policy ye dekhti hai ki asli hospital kaun sa hai.'],
  number: [
    'Example: 5 days in an AYUSH hospital cost ₹40,000. Paper A can pay this, if you were admitted for at least 24 hours. A 5-day resort package of ₹40,000 gives you ₹0.',
    'उदाहरण: AYUSH अस्पताल में 5 दिन का ख़र्च ₹40,000 आया। कम से कम 24 घंटे भर्ती रहे हों तो दस्तावेज़ A इसका भुगतान कर सकता है। ₹40,000 के 5 दिन के रिसॉर्ट पैकेज पर ₹0 मिलता है।',
    'मान लो AYUSH हॉस्पिटल में 5 दिन के ₹40,000 लगे। कम से कम 24 घंटे एडमिट रहे हो, तो पेपर A ये पैसा दे सकता है। ₹40,000 वाले 5 दिन के रिसॉर्ट पैकेज पर ₹0 मिलेगा।',
    'Maan lo AYUSH hospital mein 5 din ke ₹40,000 lage. Kam se kam 24 ghante admit rahe ho, toh paper A ye paisa de sakta hai. ₹40,000 wale 5 din ke resort package par ₹0 milega.'],
  clause: { text: 'a. The treatment should be taken in AYUSH Hospital. c. Any non-allopathic treatment taken by the Insured Person shall only be covered under Section 4.3 (Alternative Treatments) as per the applicable terms and conditions. a. Medical Expenses incurred on treatment taken under Yoga shall not be covered.', source: 'paperB',
    said: [
      '(क) इलाज AYUSH अस्पताल में लिया जाना चाहिए। (ग) बीमित व्यक्ति द्वारा लिया गया कोई भी गैर-एलोपैथिक इलाज केवल धारा 4.3 (वैकल्पिक इलाज) में, लागू शर्तों के अनुसार ही शामिल होगा। (क) योग के अंतर्गत लिए गए इलाज का ख़र्च शामिल नहीं होगा।',
      '(क) इलाज AYUSH हॉस्पिटल में ही होना चाहिए। (ग) एलोपैथी के अलावा कोई भी इलाज सिर्फ सेक्शन 4.3 (अल्टरनेटिव ट्रीटमेंट) में, उसकी शर्तों के हिसाब से ही कवर होगा। (क) योग वाले इलाज का खर्चा कवर नहीं होगा।',
      '(a) Ilaaj AYUSH hospital mein hi hona chahiye. (c) Allopathy ke alawa koi bhi ilaaj sirf section 4.3 (alternative treatment) mein, uski sharton ke hisaab se hi cover hoga. (a) Yoga wale ilaaj ka kharcha cover nahi hoga.'],
    plain: ['It has to be a real AYUSH hospital. Paper B leaves out Yoga, while paper A counts it.', 'असली AYUSH अस्पताल होना चाहिए। दस्तावेज़ B योग को शामिल नहीं करता, जबकि दस्तावेज़ A उसे गिनता है।', 'असली AYUSH हॉस्पिटल होना चाहिए। पेपर B में योग नहीं है, पर पेपर A उसे गिनता है।', 'Asli AYUSH hospital hona chahiye. Paper B mein yoga nahi hai, par paper A use ginta hai.'] },
  trap: [
    'A clinic or centre may say "insurance accepted". Do not trust the board alone. The policy asks for a government AYUSH hospital, a hospital of an AYUSH college, or a registered one with beds and an AYUSH doctor in charge day and night. Ask the company before you are admitted.',
    'कोई क्लिनिक या केंद्र कह सकता है "बीमा स्वीकार है"। केवल बोर्ड पर भरोसा न कीजिए। पॉलिसी सरकारी AYUSH अस्पताल, AYUSH कॉलेज का अस्पताल, या बिस्तरों और दिन-रात प्रभारी AYUSH डॉक्टर वाला पंजीकृत अस्पताल माँगती है। भर्ती से पहले कंपनी से पूछिए।',
    'कोई भी सेंटर बोल देगा "इंश्योरेंस चलता है"। सिर्फ बोर्ड पर भरोसा मत करो। पॉलिसी को चाहिए सरकारी AYUSH हॉस्पिटल, AYUSH कॉलेज का हॉस्पिटल, या रजिस्टर्ड हॉस्पिटल जहाँ बेड हों और दिन-रात AYUSH डॉक्टर हो। एडमिट होने से पहले कंपनी से पूछ लो।',
    'Koi bhi centre bol dega "insurance chalta hai". Sirf board par bharosa mat karo. Policy ko chahiye sarkari AYUSH hospital, AYUSH college ka hospital, ya registered hospital jahan bed hon aur din-raat AYUSH doctor ho. Admit hone se pehle company se poochh lo.'],
  ask: [
    'Is this exact hospital accepted for AYUSH? Is there a separate limit? Is Yoga or Naturopathy included?',
    'क्या यही अस्पताल AYUSH के लिए मान्य है? क्या अलग सीमा है? क्या योग या प्राकृतिक चिकित्सा शामिल है?',
    'AYUSH के लिए यही वाला हॉस्पिटल चलेगा क्या? अलग से कोई लिमिट है? योग या नेचुरोपैथी इसमें है क्या?',
    'AYUSH ke liye yahi wala hospital chalega kya? Alag se koi limit hai? Yoga ya naturopathy isme hai kya?'],
  quiz: [
    { q: ['Which of these can usually be claimed?', 'इनमें से किसका दावा प्रायः हो सकता है?', 'इनमें से किसका क्लेम आमतौर पर हो सकता है?', 'Inme se kiska claim aam taur par ho sakta hai?'],
      a: [['Oil massage at a spa', 'स्पा में तेल मालिश', 'स्पा में तेल मालिश', 'Spa mein tel maalish'], ['4 days in a government Ayurveda hospital', 'सरकारी आयुर्वेद अस्पताल में 4 दिन', 'सरकारी आयुर्वेद हॉस्पिटल में 4 दिन', 'Sarkari ayurveda hospital mein 4 din'], ['Herbal medicine from a shop', 'दुकान से जड़ी-बूटी की दवा', 'दुकान से जड़ी-बूटी की दवाई', 'Dukaan se jadi-booti ki dawai']], right: 1,
      why: ['You were admitted in a real AYUSH hospital.', 'आप असली AYUSH अस्पताल में भर्ती थे।', 'आप असली AYUSH हॉस्पिटल में एडमिट थे।', 'Aap asli AYUSH hospital mein admit the.'] },
    { q: ['Two policies both say "AYUSH covered". Are they the same?', 'दो पॉलिसियाँ कहती हैं "AYUSH शामिल है"। क्या वे समान हैं?', 'दो पॉलिसी दोनों बोलती हैं "AYUSH कवर है"। दोनों एक जैसी हैं क्या?', 'Do policy dono bolti hain "AYUSH cover hai". Dono ek jaisi hain kya?'],
      a: [['Yes, always', 'हाँ, हमेशा', 'हाँ, हमेशा', 'Haan, hamesha'], ['No, one may leave out Yoga or set a limit', 'नहीं, कोई योग छोड़ सकती है या सीमा लगा सकती है', 'नहीं, कोई योग छोड़ सकती है या लिमिट लगा सकती है', 'Nahi, koi yoga chhod sakti hai ya limit laga sakti hai']], right: 1,
      why: ['Paper A counts Yoga. Paper B does not.', 'दस्तावेज़ A योग को गिनता है। दस्तावेज़ B नहीं।', 'पेपर A योग को गिनता है। पेपर B नहीं।', 'Paper A yoga ko ginta hai. Paper B nahi.'] },
  ],
} satisfies Term;
