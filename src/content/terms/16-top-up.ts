import type { Term } from '../../data/schema';
export default {
  id: 'top-up', level: 2, order: 2, visual: 'topup', checked: '2026-12-23', sources: ['paperE'],
  name: ['Top-up', 'टॉप-अप', 'टॉप-अप', 'Top-up'],
  line: ['A second policy that pays only when one hospital bill goes above a fixed line.', 'दूसरी पॉलिसी, जो केवल तब देती है जब एक अस्पताल बिल निश्चित रेखा से ऊपर जाए।', 'दूसरी पॉलिसी, जो तभी पैसा देती है जब हॉस्पिटल का एक बिल फिक्स लाइन से ऊपर चला जाए।', 'Doosri policy, jo tabhi paisa deti hai jab hospital ka ek bill fixed line se upar chala jaye.'],
  story: [
    'Your scooter has a full tank and you keep a spare can at home. The can helps only on a very long ride. A top-up is like that spare can. Your first policy handles normal bills. The top-up is for one very big bill.',
    'आपके स्कूटर की टंकी भरी है और घर पर एक अतिरिक्त कैन रखा है। कैन केवल बहुत लंबी यात्रा में काम आता है। टॉप-अप उसी कैन जैसा है। सामान्य बिल पहली पॉलिसी सँभालती है। टॉप-अप एक बहुत बड़े बिल के लिए है।',
    'स्कूटर की टंकी फुल है और घर पर एक एक्स्ट्रा कैन भी रखा है। कैन तभी काम आता है जब बहुत लंबा जाना हो। टॉप-अप वही एक्स्ट्रा कैन है। नॉर्मल बिल पहली पॉलिसी संभाल लेती है। टॉप-अप एक बहुत बड़े बिल के लिए है।',
    'Scooter ki tanki full hai aur ghar par ek extra can bhi rakha hai. Can tabhi kaam aata hai jab bahut lamba jaana ho. Top-up wahi extra can hai. Normal bill pehli policy sambhal leti hai. Top-up ek bahut bade bill ke liye hai.'],
  number: [
    'The start line is ₹5,00,000. One bill of ₹7,00,000 comes: the top-up pays ₹2,00,000. Now take another year with two bills of ₹4,00,000. The top-up pays ₹0, because no single bill went above the line.',
    'आरंभ रेखा ₹5,00,000 है। ₹7,00,000 का एक बिल आया: टॉप-अप ₹2,00,000 देगा। अब दूसरा वर्ष लीजिए, जिसमें ₹4,00,000 के दो बिल आए। टॉप-अप ₹0 देगा, क्योंकि कोई एक बिल रेखा से ऊपर नहीं गया।',
    'स्टार्ट लाइन ₹5,00,000 की है। ₹7,00,000 का एक बिल आया: टॉप-अप ₹2,00,000 देगा। अब दूसरा साल देखो, ₹4,00,000 के दो बिल आए। टॉप-अप ₹0 देगा, क्योंकि कोई भी एक बिल लाइन से ऊपर नहीं गया।',
    'Start line ₹5,00,000 ki hai. ₹7,00,000 ka ek bill aaya: top-up ₹2,00,000 dega. Ab doosra saal dekho, ₹4,00,000 ke do bill aaye. Top-up ₹0 dega, kyunki koi bhi ek bill line se upar nahi gaya.'],
  clause: { text: 'We are not liable for any payment unless the Medical Expenses exceed the Deductible. Deductible shall be applicable for each and every Hospitalisation except claims made for Any One Illness.', source: 'paperD',
    said: [
      'जब तक चिकित्सा ख़र्च डिडक्टिबल से अधिक न हो, हम किसी भुगतान के लिए ज़िम्मेदार नहीं हैं। डिडक्टिबल हर बार अस्पताल में भर्ती होने पर लागू होगा, केवल एक ही बीमारी के दावों को छोड़कर।',
      'जब तक इलाज का खर्चा डिडक्टिबल से ऊपर न जाए, हम कोई पैसा नहीं देंगे। डिडक्टिबल हर बार हॉस्पिटल में एडमिट होने पर लगेगा, बस एक ही बीमारी वाले क्लेम को छोड़कर।',
      'Jab tak ilaaj ka kharcha deductible se upar na jaye, hum koi paisa nahi denge. Deductible har baar hospital mein admit hone par lagega, bas ek hi bimari wale claim ko chhodkar.'],
    plain: ['Every hospital stay must cross the line by itself. In this paper, the same illness coming back within 45 days of the last hospital visit is counted as one illness.', 'हर बार की भर्ती को अकेले ही रेखा पार करनी होगी। इस दस्तावेज़ में अस्पताल की अंतिम सलाह के 45 दिनों के भीतर वही बीमारी लौटे, तो उसे एक ही बीमारी गिना जाता है।', 'हर बार का बिल अकेले लाइन पार करे, तभी पैसा मिलेगा। इस पेपर में हॉस्पिटल में आखिरी बार दिखाने के 45 दिन के अंदर वही बीमारी लौटे, तो उसे एक ही बीमारी गिनते हैं।', 'Har baar ka bill akele line paar kare, tabhi paisa milega. Is paper mein hospital mein aakhiri baar dikhane ke 45 din ke andar wahi bimari laute, toh use ek hi bimari ginte hain.'] },
  trap: [
    'Do not go by the name. One real paper has "Top Up" in its name, but its rule adds up the whole year, like a super top-up. Another booklet has both types inside. The name does not decide anything. The line about the deductible does.',
    'केवल नाम पर न जाइए। एक वास्तविक दस्तावेज़ के नाम में "टॉप अप" है, पर उसका नियम सुपर टॉप-अप की तरह पूरे वर्ष के बिल जोड़ता है। एक अन्य पुस्तिका में दोनों प्रकार हैं। निर्णय नाम से नहीं, डिडक्टिबल वाली पंक्ति से होता है।',
    'नाम पर मत जाओ। एक असली पेपर के नाम में "टॉप अप" लिखा है, पर उसका रूल सुपर टॉप-अप की तरह पूरे साल के बिल जोड़ता है। एक और पेपर में दोनों टाइप हैं। नाम से कुछ तय नहीं होता। डिडक्टिबल वाली लाइन से होता है।',
    'Naam par mat jao. Ek asli paper ke naam mein "Top Up" likha hai, par uska rule super top-up ki tarah poore saal ke bill jodta hai. Ek aur paper mein dono type hain. Naam se kuch tay nahi hota. Deductible wali line se hota hai.'],
  ask: [
    'Does this policy count each hospital stay alone, or all bills of the year together? Please show me the line about the deductible.',
    'यह पॉलिसी हर भर्ती को अलग गिनती है या वर्ष के सभी बिल जोड़ती है? कृपया डिडक्टिबल वाली पंक्ति दिखाइए।',
    'ये पॉलिसी हर बार का बिल अलग गिनती है या पूरे साल के बिल जोड़ती है? डिडक्टिबल वाली लाइन दिखाइए।',
    'Ye policy har baar ka bill alag ginti hai ya poore saal ke bill jodti hai? Deductible wali line dikhaiye.'],
  quiz: [
    { q: ['Your top-up starts above ₹5,00,000 and looks at each bill alone. One bill is ₹8,00,000. How much does it pay?', 'आपका टॉप-अप ₹5,00,000 से ऊपर शुरू होता है और हर बिल अलग देखता है। एक बिल ₹8,00,000 का है। वह कितना देगा?', 'आपका टॉप-अप ₹5,00,000 के ऊपर चालू होता है और हर बिल अलग देखता है। एक बिल ₹8,00,000 का आया। वो कितना देगा?', 'Aapka top-up ₹5,00,000 ke upar chaalu hota hai aur har bill alag dekhta hai. Ek bill ₹8,00,000 ka aaya. Woh kitna dega?'],
      a: [['₹3,00,000', '₹3,00,000', '₹3,00,000', '₹3,00,000'], ['₹8,00,000', '₹8,00,000', '₹8,00,000', '₹8,00,000'], ['₹0', '₹0', '₹0', '₹0']], right: 0,
      why: ['It pays only the part above the line: 8 lakh minus 5 lakh.', 'वह केवल रेखा से ऊपर का भाग देता है: 8 लाख में से 5 लाख घटाकर।', 'वो बस लाइन के ऊपर का देता है: 8 लाख में से 5 लाख हटाओ।', 'Woh bas line ke upar ka deta hai: 8 lakh mein se 5 lakh hatao.'] },
    { q: ['The same top-up. This year you have three bills of ₹3,00,000 for three different illnesses. What does it pay?', 'वही टॉप-अप। इस वर्ष तीन अलग बीमारियों के ₹3,00,000 के तीन बिल आए। वह कितना देगा?', 'वही टॉप-अप। इस साल तीन अलग-अलग बीमारी के ₹3,00,000 के तीन बिल आए। वो कितना देगा?', 'Wahi top-up. Is saal teen alag bimari ke ₹3,00,000 ke teen bill aaye. Woh kitna dega?'],
      a: [['₹4,00,000', '₹4,00,000', '₹4,00,000', '₹4,00,000'], ['₹0', '₹0', '₹0', '₹0'], ['₹9,00,000', '₹9,00,000', '₹9,00,000', '₹9,00,000']], right: 1,
      why: ['No single bill went above 5 lakh. The next lesson shows the type that adds bills together.', 'कोई एक बिल 5 लाख से ऊपर नहीं गया। बिलों को जोड़ने वाला प्रकार अगले पाठ में है।', 'कोई भी एक बिल 5 लाख से ऊपर नहीं गया। बिल जोड़ने वाला टाइप अगले लेसन में है।', 'Koi bhi ek bill 5 lakh se upar nahi gaya. Bill jodne wala type agle lesson mein hai.'] },
  ],
} satisfies Term;
