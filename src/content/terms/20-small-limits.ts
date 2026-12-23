import type { Term } from '../../data/schema';
export default {
  id: 'small-limits', level: 2, order: 6, visual: 'smallLimit', checked: '2026-12-23', sources: ['irdai2024'],
  name: ['Smaller limits inside', 'भीतरी सीमाएँ (सब-लिमिट)', 'अंदर की छोटी लिमिट (सब-लिमिट)', 'Andar ki chhoti limit (sub-limit)'],
  line: ['A lower limit for one treatment, even when your total cover is big.', 'किसी एक इलाज की छोटी सीमा, चाहे कुल बीमा राशि बड़ी हो।', 'किसी एक इलाज की छोटी लिमिट, चाहे टोटल कवर बड़ा हो।', 'Kisi ek ilaaj ki chhoti limit, chahe total cover bada ho.'],
  story: [
    'At a wedding buffet you can eat everything, but only one ice cream each. The food is unlimited, the ice cream is not. In the same way a ₹5 lakh policy may give only a small fixed amount for an eye operation.',
    'शादी की दावत में सब कुछ खा सकते हैं, पर आइसक्रीम हर व्यक्ति को एक ही। खाना असीमित है, आइसक्रीम नहीं। ऐसे ही ₹5 लाख की पॉलिसी आँख के ऑपरेशन के लिए छोटी निश्चित राशि ही दे सकती है।',
    'शादी के बुफे में सब कुछ खा सकते हो, पर आइसक्रीम एक बंदे को एक ही। खाना अनलिमिटेड, आइसक्रीम नहीं। वैसे ही ₹5 लाख की पॉलिसी आँख के ऑपरेशन के लिए छोटा सा फिक्स अमाउंट ही दे सकती है।',
    'Shaadi ke buffet mein sab kuch kha sakte ho, par ice cream ek bande ko ek hi. Khaana unlimited, ice cream nahi. Waise hi ₹5 lakh ki policy aankh ke operation ke liye chhota sa fixed amount hi de sakti hai.'],
  number: [
    'Paper C with a cover of ₹5,00,000 pays up to ₹40,000 for a cataract in one eye. If the bill is ₹70,000, you pay ₹30,000. Your ₹5,00,000 is still there, but it cannot be used for this.',
    '₹5,00,000 की बीमा राशि वाला दस्तावेज़ C एक आँख के मोतियाबिंद के लिए ₹40,000 तक देता है। बिल ₹70,000 हो तो ₹30,000 आप देंगे। आपके ₹5,00,000 बचे हैं, पर इस काम में नहीं आ सकते।',
    'पेपर C में ₹5,00,000 के कवर पर एक आँख के मोतियाबिंद के ₹40,000 तक मिलते हैं। बिल ₹70,000 का आया तो ₹30,000 आपकी जेब से। आपके ₹5,00,000 पड़े हैं, पर इसमें यूज़ नहीं हो सकते।',
    'Paper C mein ₹5,00,000 ke cover par ek aankh ke motiyabind ke ₹40,000 tak milte hain. Bill ₹70,000 ka aaya toh ₹30,000 aapki jeb se. Aapke ₹5,00,000 pade hain, par isme use nahi ho sakte.'],
  clause: { text: 'The Company will indemnify the Insured Person for Expenses incurred in respect of Cataract treatment up to the amount specified against Cataract Treatment mentioned in the Policy Schedule in a Policy Year', source: 'paperC',
    said: [
      'कंपनी मोतियाबिंद के इलाज पर हुए ख़र्च का भुगतान बीमित व्यक्ति को एक पॉलिसी वर्ष में उतनी राशि तक करेगी, जो पॉलिसी अनुसूची में मोतियाबिंद के इलाज के सामने लिखी है।',
      'मोतियाबिंद के इलाज का खर्चा कंपनी एक पॉलिसी साल में बस उतने तक देगी, जितना पॉलिसी शेड्यूल में मोतियाबिंद के आगे लिखा है।',
      'Motiyabind ke ilaaj ka kharcha company ek policy saal mein bas utne tak degi, jitna policy schedule mein motiyabind ke aage likha hai.'],
    plain: ['The number is not in this line. It is in your schedule, the page with your name and amounts.', 'राशि इस पंक्ति में नहीं है। वह आपकी अनुसूची में है, यानी आपके नाम और राशियों वाले पृष्ठ पर।', 'अमाउंट इस लाइन में नहीं लिखा। वो आपके शेड्यूल में है, मतलब आपके नाम और अमाउंट वाला पेज।', 'Amount is line mein nahi likha. Woh aapke schedule mein hai, matlab aapke naam aur amount wala page.'] },
  trap: [
    'Some policies give a discount if you accept more small limits. Paper C has such a choice: about ₹1,00,000 for one knee and ₹65,000 for a hernia, with a ₹5,00,000 cover. The discount comes every year in small amounts. The gap comes once, in a big amount.',
    'कुछ पॉलिसियाँ अधिक सीमाएँ स्वीकार करने पर छूट देती हैं। दस्तावेज़ C में ऐसा विकल्प है: ₹5,00,000 की बीमा राशि पर एक घुटने के लिए ₹1,00,000 और हर्निया के लिए ₹65,000 तक। छूट हर वर्ष थोड़ी मिलती है। कमी एक ही बार आती है, और बड़ी।',
    'कुछ पॉलिसी में ज़्यादा छोटी लिमिट मान लो, तो डिस्काउंट मिलता है। पेपर C में ऐसा ऑप्शन है: ₹5,00,000 के कवर पर एक घुटने के ₹1,00,000 और हर्निया के ₹65,000 तक। डिस्काउंट हर साल थोड़ा-थोड़ा मिलता है। झटका एक ही बार लगता है, और बड़ा लगता है।',
    'Kuch policy mein zyada chhoti limit maan lo, toh discount milta hai. Paper C mein aisa option hai: ₹5,00,000 ke cover par ek ghutne ke ₹1,00,000 aur hernia ke ₹65,000 tak. Discount har saal thoda-thoda milta hai. Jhatka ek hi baar lagta hai, aur bada lagta hai.'],
  ask: [
    'Please show me every treatment that has its own smaller limit. Can I remove these limits, and what will that cost?',
    'कृपया हर वह इलाज दिखाइए जिसकी अपनी छोटी सीमा है। क्या ये सीमाएँ हट सकती हैं, और उसका ख़र्च कितना होगा?',
    'जिस-जिस इलाज की अपनी छोटी लिमिट है, सब दिखाइए। ये लिमिट हट सकती है क्या, और कितने पैसे लगेंगे?',
    'Jis-jis ilaaj ki apni chhoti limit hai, sab dikhaiye. Ye limit hat sakti hai kya, aur kitne paise lagenge?'],
  quiz: [
    { q: ['Total cover ₹10,00,000. The limit for one treatment is ₹50,000 and the bill is ₹80,000. How much does the company pay?', 'कुल बीमा राशि ₹10,00,000। एक इलाज की सीमा ₹50,000 और बिल ₹80,000 है। कंपनी कितना देगी?', 'टोटल कवर ₹10,00,000। एक इलाज की लिमिट ₹50,000 और बिल ₹80,000 का। कंपनी कितना देगी?', 'Total cover ₹10,00,000. Ek ilaaj ki limit ₹50,000 aur bill ₹80,000 ka. Company kitna degi?'],
      a: [['₹80,000', '₹80,000', '₹80,000', '₹80,000'], ['₹50,000', '₹50,000', '₹50,000', '₹50,000'], ['₹10,00,000', '₹10,00,000', '₹10,00,000', '₹10,00,000']], right: 1,
      why: ['For that treatment the small limit wins, not the total cover.', 'उस इलाज में छोटी सीमा लागू होती है, कुल बीमा राशि नहीं।', 'उस इलाज में छोटी लिमिट चलेगी, टोटल कवर नहीं।', 'Us ilaaj mein chhoti limit chalegi, total cover nahi.'] },
    { q: ['Where do you find the exact limit?', 'सही सीमा कहाँ मिलेगी?', 'असली लिमिट कहाँ लिखी होती है?', 'Asli limit kahan likhi hoti hai?'],
      a: [['On the company\'s poster', 'कंपनी के विज्ञापन में', 'कंपनी के पोस्टर पर', 'Company ke poster par'], ['In the schedule or the summary sheet of your policy', 'पॉलिसी की अनुसूची या सारांश पत्र में', 'पॉलिसी के शेड्यूल या समरी शीट में', 'Policy ke schedule ya summary sheet mein'], ['It is not written anywhere', 'कहीं नहीं लिखी होती', 'कहीं नहीं लिखी होती', 'Kahin nahi likhi hoti']], right: 1,
      why: ['By official rule the summary sheet must list these limits.', 'आधिकारिक नियम के अनुसार सारांश पत्र में ये सीमाएँ लिखनी होती हैं।', 'सरकारी नियम है कि समरी शीट में ये लिमिट लिखी होनी चाहिए।', 'Official niyam hai ki summary sheet mein ye limit likhi honi chahiye.'] },
  ],
} satisfies Term;
