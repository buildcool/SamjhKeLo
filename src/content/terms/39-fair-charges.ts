import type { Term } from '../../data/schema';
export default {
  id: 'fair-charges', level: 3, order: 8, visual: 'fairPrice', checked: '2026-12-23',
  name: ['"Reasonable" charges', '"उचित" शुल्क', '"रीज़नेबल" चार्ज', '"Reasonable" charge'],
  line: ['The company pays the usual price in your area, not any price a hospital writes.', 'कंपनी आपके क्षेत्र का सामान्य मूल्य देती है, अस्पताल का लिखा कोई भी मूल्य नहीं।', 'कंपनी आपके इलाके का नॉर्मल रेट देती है, हॉस्पिटल जो मर्ज़ी लिख दे वो नहीं।', 'Company aapke ilaake ka normal rate deti hai, hospital jo marzi likh de woh nahi.'],
  story: [
    'An auto from the station to your home is ₹150 for everyone. One driver asks ₹400. Your office says, "We will pay ₹150." The company says the same to an expensive hospital.',
    'स्टेशन से घर तक का ऑटो सबके लिए ₹150 है। एक चालक ₹400 माँगता है। आपका कार्यालय कहता है, "हम ₹150 देंगे।" महँगे अस्पताल से कंपनी भी यही कहती है।',
    'स्टेशन से घर का ऑटो सबके लिए ₹150 है। एक ऑटो वाला ₹400 मांगता है। ऑफिस बोला, "हम तो ₹150 ही देंगे।" महंगे हॉस्पिटल को कंपनी भी यही बोलती है।',
    'Station se ghar ka auto sabke liye ₹150 hai. Ek auto wala ₹400 maangta hai. Office bola, "Hum toh ₹150 hi denge." Mehnge hospital ko company bhi yahi bolti hai.'],
  number: [
    'Three hospitals in your area ask ₹80,000 to ₹1,00,000 for the same operation. Yours asks ₹1,60,000. The company may pay ₹1,00,000 and leave ₹60,000 to you.',
    'आपके क्षेत्र के तीन अस्पताल उसी ऑपरेशन के ₹80,000 से ₹1,00,000 लेते हैं। आपका ₹1,60,000 माँगता है। कंपनी ₹1,00,000 देकर ₹60,000 आप पर छोड़ सकती है।',
    'आपके इलाके के तीन हॉस्पिटल उसी ऑपरेशन के ₹80,000 से ₹1,00,000 लेते हैं। आपका ₹1,60,000 मांगता है। कंपनी ₹1,00,000 देकर ₹60,000 आप पर छोड़ सकती है।',
    'Aapke ilaake ke teen hospital usi operation ke ₹80,000 se ₹1,00,000 lete hain. Aapka ₹1,60,000 maangta hai. Company ₹1,00,000 dekar ₹60,000 aap par chhod sakti hai.'],
  clause: { text: 'Reasonable and Customary Charges means the charges for services or supplies, which are the standard charges for the specific provider and consistent with the prevailing charges in the geographical area for identical or similar services, taking into account the nature of the Illness / Injury involved.', source: 'paperA',
    said: [
      'उचित और प्रचलित शुल्क का अर्थ है सेवाओं या सामग्री का वह शुल्क जो उस प्रदाता का मानक शुल्क हो और उस भौगोलिक क्षेत्र में समान या मिलती-जुलती सेवाओं के प्रचलित शुल्क के अनुरूप हो, संबंधित बीमारी या चोट की प्रकृति को ध्यान में रखते हुए।',
      'रीज़नेबल और कस्टमरी चार्ज मतलब सर्विस या सामान का वो चार्ज जो उस हॉस्पिटल का नॉर्मल रेट हो, और उस इलाके में वैसी ही या मिलती-जुलती सर्विस के चालू रेट जैसा हो। साथ में ये भी देखा जाता है कि बीमारी या चोट कैसी है।',
      'Reasonable aur customary charge matlab service ya saamaan ka woh charge jo us hospital ka normal rate ho, aur us ilaake mein waisi hi ya milti-julti service ke chaalu rate jaisa ho. Saath mein ye bhi dekha jaata hai ki bimari ya chot kaisi hai.'],
    plain: ['Two checks: is it this hospital\'s normal rate, and do nearby hospitals charge about the same?', 'दो जाँच: क्या यह इस अस्पताल का सामान्य मूल्य है, और क्या आस-पास के अस्पताल लगभग इतना ही लेते हैं?', 'दो चीज़ें देखी जाती हैं: क्या ये इस हॉस्पिटल का नॉर्मल रेट है, और क्या आस-पास वाले भी लगभग इतना लेते हैं?', 'Do cheezein dekhi jaati hain: kya ye is hospital ka normal rate hai, aur kya aas-paas wale bhi lagbhag itna lete hain?'] },
  trap: [
    'The policy never says who decides the "usual price" or shows a price list. This is a weak spot in the wording. In a network hospital the rates are agreed before, so this cut happens less.',
    'पॉलिसी में न यह लिखा है कि "सामान्य मूल्य" कौन तय करेगा, न मूल्य सूची। यह शब्दावली की कमज़ोरी है। नेटवर्क अस्पताल में दरें पहले से तय होती हैं, इसलिए यह कटौती कम होती है।',
    'पॉलिसी में न ये लिखा है कि "नॉर्मल रेट" कौन तय करेगा, न कोई रेट लिस्ट है। ये लाइन की कमी है। नेटवर्क हॉस्पिटल में रेट पहले से तय होते हैं, इसलिए वहाँ ये कटौती कम होती है।',
    'Policy mein na ye likha hai ki "normal rate" kaun tay karega, na koi rate list hai. Ye line ki kami hai. Network hospital mein rate pehle se tay hote hain, isliye wahan ye katauti kam hoti hai.'],
  ask: [
    'Is this hospital in your network with a fixed package for my operation? What is the package amount? If you cut the bill, will you show the rates you compared?',
    'क्या यह अस्पताल आपके नेटवर्क में है और मेरे ऑपरेशन का निश्चित पैकेज है? पैकेज राशि क्या है? बिल काटें, तो क्या तुलना की दरें दिखाएँगे?',
    'ये हॉस्पिटल आपके नेटवर्क में है और मेरे ऑपरेशन का फिक्स पैकेज है क्या? पैकेज कितने का है? बिल काटोगे, तो वो रेट दिखाओगे जिनसे मिलाया?',
    'Ye hospital aapke network mein hai aur mere operation ka fixed package hai kya? Package kitne ka hai? Bill kaatoge, toh woh rate dikhaoge jinse milaya?'],
  quiz: [
    { q: ['Where is a "not reasonable" cut less likely?', '"अनुचित शुल्क" की कटौती की संभावना कहाँ कम है?', '"ज़्यादा चार्ज" वाली कटौती कहाँ कम होती है?', '"Zyada charge" wali katauti kahan kam hoti hai?'],
      a: [['In a network hospital', 'नेटवर्क अस्पताल में', 'नेटवर्क हॉस्पिटल में', 'Network hospital mein'], ['In any big hospital', 'किसी भी बड़े अस्पताल में', 'किसी भी बड़े हॉस्पिटल में', 'Kisi bhi bade hospital mein'], ['In a far away city', 'किसी दूर के शहर में', 'किसी दूर के शहर में', 'Kisi door ke shehar mein']], right: 0,
      why: ['The company and the hospital have already agreed on the rates.', 'कंपनी और अस्पताल दरें पहले से तय कर चुके हैं।', 'कंपनी और हॉस्पिटल ने रेट पहले ही तय कर रखे हैं।', 'Company aur hospital ne rate pehle hi tay kar rakhe hain.'] },
    { q: ['What should you ask for before a planned operation?', 'नियोजित ऑपरेशन से पहले क्या माँगना चाहिए?', 'पहले से तय ऑपरेशन से पहले क्या मांगना चाहिए?', 'Pehle se tay operation se pehle kya maangna chahiye?'],
      a: [['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi'], ['A written estimate, and the company\'s yes on it', 'लिखित अनुमान, और उस पर कंपनी की मंज़ूरी', 'लिखा हुआ खर्चा, और उस पर कंपनी की हाँ', 'Likha hua kharcha, aur us par company ki haan']], right: 1,
      why: ['A yes before the operation is much easier than a fight after it.', 'ऑपरेशन से पहले की मंज़ूरी बाद के विवाद से आसान है।', 'पहले हाँ करवा लेना, बाद में लड़ने से आसान है।', 'Pehle haan karwa lena, baad mein ladne se aasaan hai.'] },
  ],
} satisfies Term;
