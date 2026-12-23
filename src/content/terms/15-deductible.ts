import type { Term } from '../../data/schema';
export default {
  id: 'deductible', level: 2, order: 1, visual: 'deductible', checked: '2026-12-23', sources: ['paperB', 'paperC', 'paperD'],
  name: ['Deductible', 'डिडक्टिबल', 'डिडक्टिबल', 'Deductible'],
  line: ['The first part of the bill, in rupees, that you pay before the company starts paying.', 'बिल का पहला भाग, रुपयों में, जो कंपनी के भुगतान शुरू करने से पहले आप देते हैं।', 'बिल का पहला हिस्सा, जो आप अपनी जेब से देते हैं। उसके बाद ही कंपनी देना शुरू करती है।', 'Bill ka pehla hissa, jo aap apni jeb se dete hain. Uske baad hi company dena shuru karti hai.'],
  story: [
    'Papa says, "Every month the first ₹500 of petrol is yours. Whatever goes above that, I will pay." In a month with ₹400 of petrol, Papa pays nothing. In a month with ₹2,000, he pays ₹1,500. A deductible works like this.',
    'पिताजी कहते हैं, "हर महीने पेट्रोल के पहले ₹500 तुम्हारे। उससे ऊपर जो होगा, मैं दूँगा।" जिस महीने ₹400 का पेट्रोल लगा, पिताजी कुछ नहीं देंगे। जिस महीने ₹2,000 का लगा, वे ₹1,500 देंगे। डिडक्टिबल ऐसे ही काम करता है।',
    'पापा बोले, "हर महीने पेट्रोल के पहले ₹500 तेरे। उसके ऊपर जितना हुआ, मैं दूँगा।" जिस महीने ₹400 का पेट्रोल लगा, पापा कुछ नहीं देंगे। जिस महीने ₹2,000 का लगा, पापा ₹1,500 देंगे। डिडक्टिबल भी बिल्कुल ऐसा ही है।',
    'Papa bole, "Har mahine petrol ke pehle ₹500 tere. Uske upar jitna hua, main doonga." Jis mahine ₹400 ka petrol laga, papa kuch nahi denge. Jis mahine ₹2,000 ka laga, papa ₹1,500 denge. Deductible bhi bilkul aisa hi hai.'],
  number: [
    'Your deductible is ₹3,00,000 for the year. You have two bills of ₹2,00,000, so ₹4,00,000 in total. You pay the first ₹3,00,000 and the company pays ₹1,00,000. If one more bill comes this year, you do not pay the deductible again.',
    'आपका डिडक्टिबल वर्ष का ₹3,00,000 है। ₹2,00,000 के दो बिल आए, कुल ₹4,00,000। पहले ₹3,00,000 आप देंगे और ₹1,00,000 कंपनी देगी। इसी वर्ष एक और बिल आए, तो डिडक्टिबल दोबारा नहीं देना होगा।',
    'आपका डिडक्टिबल साल का ₹3,00,000 है। ₹2,00,000 के दो बिल आए, टोटल ₹4,00,000। पहले ₹3,00,000 आप देंगे, ₹1,00,000 कंपनी देगी। इसी साल एक और बिल आया, तो डिडक्टिबल फिर से नहीं देना।',
    'Aapka deductible saal ka ₹3,00,000 hai. ₹2,00,000 ke do bill aaye, total ₹4,00,000. Pehle ₹3,00,000 aap denge, ₹1,00,000 company degi. Isi saal ek aur bill aaya, toh deductible phir se nahi dena.'],
  clause: { text: 'Deductible means a cost sharing requirement under a health insurance policy that provides that the insurer will not be liable for a specified rupee amount in case of indemnity policies … which will apply before any benefits are payable by the insurer. A deductible does not reduce the Sum Insured.', source: 'paperA',
    said: [
      'डिडक्टिबल का अर्थ स्वास्थ्य बीमा पॉलिसी में ख़र्च बाँटने की वह शर्त है जिसमें इलाज का ख़र्च चुकाने वाली पॉलिसियों में एक निश्चित रुपये की राशि के लिए बीमा कंपनी ज़िम्मेदार नहीं होगी … यह राशि बीमा कंपनी के कोई भी लाभ देने से पहले लागू होगी। डिडक्टिबल से बीमा राशि कम नहीं होती।',
      'डिडक्टिबल मतलब हेल्थ पॉलिसी में खर्चा बांटने की वो शर्त, जिसमें इलाज का बिल भरने वाली पॉलिसी में एक फिक्स रुपये तक का पैसा बीमा कंपनी नहीं देगी … ये कंपनी के कुछ भी देने से पहले लगता है। डिडक्टिबल से सम इंश्योर्ड कम नहीं होता।',
      'Deductible matlab health policy mein kharcha baantne ki woh shart, jisme ilaaj ka bill bharne wali policy mein ek fixed rupaye tak ka paisa insurance company nahi degi … ye company ke kuch bhi dene se pehle lagta hai. Deductible se sum insured kam nahi hota.'],
    plain: ['You pay up to the fixed amount first. Your full cover is still there after that.', 'पहले निश्चित राशि तक आप देते हैं। उसके बाद भी आपकी पूरी बीमा राशि बनी रहती है।', 'पहले फिक्स अमाउंट तक आप देते हैं। उसके बाद भी आपका पूरा कवर बचा रहता है।', 'Pehle fixed amount tak aap dete hain. Uske baad bhi aapka poora cover bacha rehta hai.'] },
  trap: [
    'A policy with a deductible costs less, so it can look like a good deal. But you must have that much money ready in the same year. Also check how it is counted. Two real papers count it once for the whole year. Another paper has a type where it is counted again for each hospital stay.',
    'डिडक्टिबल वाली पॉलिसी सस्ती होती है, इसलिए अच्छी लग सकती है। पर उसी वर्ष उतना पैसा आपके पास तैयार होना चाहिए। यह भी देखिए कि गिनती कैसे होती है। दो वास्तविक दस्तावेज़ इसे पूरे वर्ष में एक बार गिनते हैं। एक अन्य दस्तावेज़ में ऐसा प्रकार भी है जिसमें हर बार भर्ती होने पर यह फिर से गिना जाता है।',
    'डिडक्टिबल वाली पॉलिसी सस्ती पड़ती है, तो बढ़िया डील लगती है। पर उसी साल उतना पैसा आपके पास रेडी होना चाहिए। ये भी देखो कि गिनते कैसे हैं। दो असली पेपर इसे पूरे साल में एक बार गिनते हैं। एक और पेपर में ऐसा टाइप भी है जिसमें हर बार एडमिट होने पर ये फिर से लगता है।',
    'Deductible wali policy sasti padti hai, toh badhiya deal lagti hai. Par usi saal utna paisa aapke paas ready hona chahiye. Ye bhi dekho ki ginte kaise hain. Do asli paper ise poore saal mein ek baar ginte hain. Ek aur paper mein aisa type bhi hai jisme har baar admit hone par ye phir se lagta hai.'],
  ask: [
    'How much is the deductible? Is it counted once a year or for every hospital stay? If I remove it, what is the new price?',
    'डिडक्टिबल कितना है? यह वर्ष में एक बार गिना जाता है या हर बार भर्ती होने पर? इसे हटाने पर नया मूल्य क्या होगा?',
    'डिडक्टिबल कितना है? साल में एक बार लगता है या हर बार एडमिट होने पर? इसे हटा दूँ, तो दाम कितना होगा?',
    'Deductible kitna hai? Saal mein ek baar lagta hai ya har baar admit hone par? Ise hata doon, toh daam kitna hoga?'],
  quiz: [
    { q: ['Your deductible is ₹2,00,000 for the year. The only bill is ₹1,50,000. How much does the company pay?', 'आपका डिडक्टिबल वर्ष का ₹2,00,000 है। एक ही बिल आया, ₹1,50,000 का। कंपनी कितना देगी?', 'आपका डिडक्टिबल साल का ₹2,00,000 है। बस एक बिल आया, ₹1,50,000 का। कंपनी कितना देगी?', 'Aapka deductible saal ka ₹2,00,000 hai. Bas ek bill aaya, ₹1,50,000 ka. Company kitna degi?'],
      a: [['₹50,000', '₹50,000', '₹50,000', '₹50,000'], ['₹1,50,000', '₹1,50,000', '₹1,50,000', '₹1,50,000'], ['₹0', '₹0', '₹0', '₹0']], right: 2,
      why: ['The bill did not go above ₹2,00,000, so it is all yours.', 'बिल ₹2,00,000 से ऊपर नहीं गया, इसलिए पूरा आपको देना है।', 'बिल ₹2,00,000 से ऊपर गया ही नहीं, तो पूरा आपकी जेब से।', 'Bill ₹2,00,000 se upar gaya hi nahi, toh poora aapki jeb se.'] },
    { q: ['What is the difference between co-pay and a deductible?', 'सह-भुगतान और डिडक्टिबल में क्या अंतर है?', 'को-पे और डिडक्टिबल में फर्क क्या है?', 'Co-pay aur deductible mein fark kya hai?'],
      a: [['They are the same thing', 'दोनों एक ही हैं', 'दोनों एक ही चीज़ हैं', 'Dono ek hi cheez hain'], ['Co-pay is a percent of the bill. A deductible is a fixed amount in rupees.', 'सह-भुगतान बिल का प्रतिशत है। डिडक्टिबल रुपयों में निश्चित राशि है।', 'को-पे बिल का परसेंट है। डिडक्टिबल रुपयों में फिक्स अमाउंट है।', 'Co-pay bill ka percent hai. Deductible rupayon mein fixed amount hai.'], ['The company pays both', 'दोनों कंपनी देती है', 'दोनों कंपनी देती है', 'Dono company deti hai']], right: 1,
      why: ['A bigger bill means a bigger co-pay. The deductible amount stays the same.', 'बड़ा बिल हो तो सह-भुगतान भी बढ़ता है। डिडक्टिबल की राशि वही रहती है।', 'बिल बड़ा हुआ तो को-पे भी बढ़ेगा। डिडक्टिबल का अमाउंट उतना ही रहता है।', 'Bill bada hua toh co-pay bhi badhega. Deductible ka amount utna hi rehta hai.'] },
  ],
} satisfies Term;
