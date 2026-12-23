import type { Term } from '../../data/schema';
export default {
  id: 'super-top-up', level: 2, order: 3, visual: 'supertopup', checked: '2026-12-23', sources: ['paperE'],
  name: ['Super top-up', 'सुपर टॉप-अप', 'सुपर टॉप-अप', 'Super top-up'],
  line: ['A second policy that adds all your bills of the year and pays the part above a fixed line.', 'दूसरी पॉलिसी, जो वर्ष के सभी बिल जोड़कर निश्चित रेखा से ऊपर का भाग देती है।', 'दूसरी पॉलिसी, जो पूरे साल के बिल जोड़ती है और फिक्स लाइन के ऊपर का पैसा देती है।', 'Doosri policy, jo poore saal ke bill jodti hai aur fixed line ke upar ka paisa deti hai.'],
  story: [
    'Mummy goes to hospital in June and again in November. Neither bill is huge. Together they are more than the first policy can pay. A top-up looks at each bill alone and says "not big enough". A super top-up adds both bills and helps.',
    'माँ जून में अस्पताल जाती हैं और फिर नवंबर में। कोई भी बिल बहुत बड़ा नहीं है। पर दोनों मिलाकर पहली पॉलिसी की सीमा से अधिक हैं। टॉप-अप हर बिल को अलग देखकर कहता है "यह पर्याप्त बड़ा नहीं"। सुपर टॉप-अप दोनों को जोड़कर सहायता करता है।',
    'मम्मी जून में एडमिट हुईं, फिर नवंबर में। कोई भी बिल बहुत बड़ा नहीं था। पर दोनों मिलाकर पहली पॉलिसी से ज़्यादा हो गए। टॉप-अप हर बिल अलग देखकर बोलता है "ये तो छोटा है"। सुपर टॉप-अप दोनों बिल जोड़ता है और पैसा देता है।',
    'Mummy June mein admit hui, phir November mein. Koi bhi bill bahut bada nahi tha. Par dono milakar pehli policy se zyada ho gaye. Top-up har bill alag dekhkar bolta hai "ye toh chhota hai". Super top-up dono bill jodta hai aur paisa deta hai.'],
  number: [
    'The start line is ₹5,00,000. Two bills of ₹4,00,000 come in one year, so ₹8,00,000 in total. The super top-up pays ₹3,00,000. A plain top-up with the same line pays ₹0.',
    'आरंभ रेखा ₹5,00,000 है। एक वर्ष में ₹4,00,000 के दो बिल आए, कुल ₹8,00,000। सुपर टॉप-अप ₹3,00,000 देगा। उसी रेखा वाला साधारण टॉप-अप ₹0 देगा।',
    'स्टार्ट लाइन ₹5,00,000 की है। एक साल में ₹4,00,000 के दो बिल आए, टोटल ₹8,00,000। सुपर टॉप-अप ₹3,00,000 देगा। उसी लाइन वाला सादा टॉप-अप ₹0 देगा।',
    'Start line ₹5,00,000 ki hai. Ek saal mein ₹4,00,000 ke do bill aaye, total ₹8,00,000. Super top-up ₹3,00,000 dega. Usi line wala saada top-up ₹0 dega.'],
  clause: { text: 'Deductible shall be applicable per Policy Year basis. The deductible is applicable in aggregate towards hospitalisation expenses (admissible under policy) incurred during the policy period by insured (individual policy) or insured family (in case of family floater).', source: 'paperD',
    said: [
      'डिडक्टिबल हर पॉलिसी वर्ष के आधार पर लागू होगा। यह पॉलिसी अवधि में बीमित व्यक्ति (व्यक्तिगत पॉलिसी) या बीमित परिवार (फ़ैमिली फ़्लोटर) के अस्पताल में भर्ती होने के उन सभी ख़र्चों को जोड़कर लागू होता है जो पॉलिसी में मान्य हैं।',
      'डिडक्टिबल हर पॉलिसी साल के हिसाब से लगेगा। पॉलिसी के टाइम में एक बंदे के (इंडिविजुअल पॉलिसी) या पूरी फैमिली के (फैमिली फ्लोटर) हॉस्पिटल के जितने खर्चे पॉलिसी में मान्य हैं, उन सबको जोड़कर ये लगता है।',
      'Deductible har policy saal ke hisaab se lagega. Policy ke time mein ek bande ke (individual policy) ya poori family ke (family floater) hospital ke jitne kharche policy mein maanya hain, un sabko jodkar ye lagta hai.'],
    plain: ['All covered hospital bills of the year are added. The line has to be crossed only once in the year.', 'वर्ष के सभी मान्य अस्पताल बिल जोड़े जाते हैं। रेखा वर्ष में केवल एक बार पार करनी होती है।', 'साल के सारे कवर वाले हॉस्पिटल बिल जुड़ते हैं। लाइन साल में बस एक बार पार करनी है।', 'Saal ke saare cover wale hospital bill judte hain. Line saal mein bas ek baar paar karni hai.'] },
  trap: [
    'Two things leave a gap. One: your first policy is ₹3,00,000 but the super top-up starts after ₹5,00,000. The ₹2,00,000 in between is yours. Two: the count goes back to zero every policy year. If your two policies start on different dates, bills close together can fall into two separate years.',
    'दो बातों से बीच में कमी रह जाती है। पहली: आपकी पहली पॉलिसी ₹3,00,000 की है, पर सुपर टॉप-अप ₹5,00,000 के बाद शुरू होता है। बीच के ₹2,00,000 आपको देने होंगे। दूसरी: हर पॉलिसी वर्ष में गिनती शून्य से शुरू होती है। दोनों पॉलिसियाँ अलग तारीख़ों पर शुरू हों, तो पास-पास के बिल दो अलग वर्षों में बँट सकते हैं।',
    'दो जगह गैप रह जाता है। पहला: पहली पॉलिसी ₹3,00,000 की है, पर सुपर टॉप-अप ₹5,00,000 के बाद चालू होता है। बीच के ₹2,00,000 आपकी जेब से। दूसरा: हर पॉलिसी साल में गिनती फिर ज़ीरो से शुरू होती है। दोनों पॉलिसी अलग-अलग तारीख पर शुरू हुईं, तो आगे-पीछे के बिल दो अलग सालों में बंट सकते हैं।',
    'Do jagah gap reh jaata hai. Pehla: pehli policy ₹3,00,000 ki hai, par super top-up ₹5,00,000 ke baad chaalu hota hai. Beech ke ₹2,00,000 aapki jeb se. Doosra: har policy saal mein ginti phir zero se shuru hoti hai. Dono policy alag tareekh par shuru hui, toh aage-peeche ke bill do alag saalon mein bant sakte hain.'],
  ask: [
    'Does it add all bills of the year? Does it start exactly where my first policy ends? Can both policies start on the same date?',
    'क्या यह वर्ष के सभी बिल जोड़ता है? क्या यह वहीं से शुरू होता है जहाँ मेरी पहली पॉलिसी समाप्त होती है? क्या दोनों पॉलिसियाँ एक ही तारीख़ से शुरू हो सकती हैं?',
    'क्या ये पूरे साल के बिल जोड़ता है? जहाँ मेरी पहली पॉलिसी ख़त्म होती है, क्या ये वहीं से चालू होता है? दोनों पॉलिसी एक ही तारीख से शुरू हो सकती हैं क्या?',
    'Kya ye poore saal ke bill jodta hai? Jahan meri pehli policy khatam hoti hai, kya ye wahin se chaalu hota hai? Dono policy ek hi tareekh se shuru ho sakti hain kya?'],
  quiz: [
    { q: ['Your super top-up starts above ₹5,00,000. This year you have three bills of ₹3,00,000. How much does it pay?', 'आपका सुपर टॉप-अप ₹5,00,000 से ऊपर शुरू होता है। इस वर्ष ₹3,00,000 के तीन बिल आए। वह कितना देगा?', 'आपका सुपर टॉप-अप ₹5,00,000 के ऊपर चालू होता है। इस साल ₹3,00,000 के तीन बिल आए। वो कितना देगा?', 'Aapka super top-up ₹5,00,000 ke upar chaalu hota hai. Is saal ₹3,00,000 ke teen bill aaye. Woh kitna dega?'],
      a: [['₹0', '₹0', '₹0', '₹0'], ['₹9,00,000', '₹9,00,000', '₹9,00,000', '₹9,00,000'], ['₹4,00,000', '₹4,00,000', '₹4,00,000', '₹4,00,000']], right: 2,
      why: ['The year adds up to 9 lakh. The part above 5 lakh is 4 lakh.', 'वर्ष का कुल 9 लाख हुआ। 5 लाख से ऊपर का भाग 4 लाख है।', 'साल का टोटल 9 लाख हुआ। 5 लाख के ऊपर का हिस्सा 4 लाख है।', 'Saal ka total 9 lakh hua. 5 lakh ke upar ka hissa 4 lakh hai.'] },
    { q: ['How do you know if a policy is a top-up or a super top-up?', 'कैसे पता चलेगा कि पॉलिसी टॉप-अप है या सुपर टॉप-अप?', 'कैसे पता चलेगा कि पॉलिसी टॉप-अप है या सुपर टॉप-अप?', 'Kaise pata chalega ki policy top-up hai ya super top-up?'],
      a: [['Read the deductible line: "each hospitalisation" or "per policy year"', 'डिडक्टिबल वाली पंक्ति पढ़कर: "हर भर्ती पर" या "हर पॉलिसी वर्ष"', 'डिडक्टिबल वाली लाइन पढ़कर: "हर बार एडमिट होने पर" या "हर पॉलिसी साल"', 'Deductible wali line padhkar: "each hospitalisation" ya "per policy year"'], ['Look at the name', 'नाम देखकर', 'नाम देखकर', 'Naam dekhkar'], ['The costlier one is the super top-up', 'जो महँगी हो वही सुपर टॉप-अप', 'जो महंगी है वही सुपर टॉप-अप', 'Jo mehngi hai wahi super top-up']], right: 0,
      why: ['The name can mislead. The rule is written in the deductible line.', 'नाम भ्रम में डाल सकता है। नियम डिडक्टिबल वाली पंक्ति में लिखा होता है।', 'नाम से धोखा हो सकता है। असली रूल डिडक्टिबल वाली लाइन में लिखा होता है।', 'Naam se dhokha ho sakta hai. Asli rule deductible wali line mein likha hota hai.'] },
  ],
} satisfies Term;
