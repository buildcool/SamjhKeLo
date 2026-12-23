import type { Term } from '../../data/schema';
export default {
  id: 'new-treatments', level: 3, order: 10, visual: 'newTreat', checked: '2026-12-23', sources: ['paperA', 'paperC'],
  name: ['Modern treatments', 'आधुनिक उपचार', 'नए तरीके के इलाज', 'Naye tareeke ke ilaaj'],
  line: ['Robot operations, injections for cancer and other new methods. Covered, but often with a small limit.', 'रोबोट से ऑपरेशन, कैंसर के इंजेक्शन और अन्य नई विधियाँ। शामिल हैं, पर प्रायः छोटी सीमा के साथ।', 'रोबोट से ऑपरेशन, कैंसर के इंजेक्शन और दूसरे नए तरीके। कवर तो हैं, पर अक्सर छोटी लिमिट के साथ।', 'Robot se operation, cancer ke injection aur doosre naye tareeke. Cover toh hain, par aksar chhoti limit ke saath.'],
  story: [
    'Your old phone plan had "unlimited data", but 5G stopped after 2 GB. The policy says "covered up to sum insured", but the new method may have its own small box.',
    'पुराने फ़ोन प्लान में "अनलिमिटेड डेटा" था, पर 5G 2 GB के बाद रुक जाता था। पॉलिसी "बीमा राशि तक" कहती है, पर नई विधि की अपनी छोटी सीमा हो सकती है।',
    'पुराने फोन प्लान में "अनलिमिटेड डेटा" था, पर 5G 2 GB के बाद बंद। पॉलिसी बोलती है "पूरे कवर तक", पर नए तरीके की अपनी छोटी लिमिट हो सकती है।',
    'Purane phone plan mein "unlimited data" tha, par 5G 2 GB ke baad band. Policy bolti hai "poore cover tak", par naye tareeke ki apni chhoti limit ho sakti hai.'],
  number: [
    'A robot knee operation costs ₹3,00,000 and your cover is ₹5,00,000. Paper A pays ₹3,00,000. Paper B pays ₹1,00,000. Paper C pays ₹1,25,000. Same operation, three answers.',
    'रोबोट से घुटने का ऑपरेशन ₹3,00,000 का है और बीमा राशि ₹5,00,000। दस्तावेज़ A ₹3,00,000 देता है। B ₹1,00,000 देता है। C ₹1,25,000 देता है। वही ऑपरेशन, तीन उत्तर।',
    'रोबोट से घुटने का ऑपरेशन ₹3,00,000 का है और कवर ₹5,00,000 का। पेपर A ₹3,00,000 देगा। पेपर B ₹1,00,000। पेपर C ₹1,25,000। वही ऑपरेशन, तीन जवाब।',
    'Robot se ghutne ka operation ₹3,00,000 ka hai aur cover ₹5,00,000 ka. Paper A ₹3,00,000 dega. Paper B ₹1,00,000. Paper C ₹1,25,000. Wahi operation, teen jawab.'],
  clause: { text: 'A limit of maximum INR 1 Lac will apply to all robotic surgeries, except the following: i. Robotic total radical prostatectomy ii. Robotic cardiac surgeries iii. Robotic partial nephrectomy iv. Robotic surgeries for malignancies', source: 'paperB',
    said: [
      'सभी रोबोटिक ऑपरेशनों पर अधिकतम 1 लाख रुपये की सीमा लागू होगी, इन्हें छोड़कर: i. पूरी प्रोस्टेट ग्रंथि निकालने का रोबोटिक ऑपरेशन ii. हृदय के रोबोटिक ऑपरेशन iii. गुर्दे का कुछ भाग निकालने का रोबोटिक ऑपरेशन iv. कैंसर के रोबोटिक ऑपरेशन',
      'रोबोट वाले हर ऑपरेशन पर ज़्यादा से ज़्यादा 1 लाख रुपये की लिमिट है, बस इन्हें छोड़कर: i. पूरा प्रोस्टेट निकालने वाला रोबोट ऑपरेशन ii. हार्ट के रोबोट ऑपरेशन iii. किडनी का कुछ हिस्सा निकालने वाला रोबोट ऑपरेशन iv. कैंसर के रोबोट ऑपरेशन',
      'Robot wale har operation par zyada se zyada 1 lakh rupaye ki limit hai, bas inhein chhodkar: i. poora prostate nikaalne wala robot operation ii. heart ke robot operation iii. kidney ka kuch hissa nikaalne wala robot operation iv. cancer ke robot operation'],
    plain: ['Heart and cancer robot operations are free from this limit. Knees and most others are not.', 'हृदय और कैंसर के रोबोट ऑपरेशन इस सीमा से मुक्त हैं। घुटने और अधिकांश अन्य नहीं।', 'हार्ट और कैंसर वाले रोबोट ऑपरेशन पर ये लिमिट नहीं है। घुटने और ज़्यादातर दूसरों पर है।', 'Heart aur cancer wale robot operation par ye limit nahi hai. Ghutne aur zyadatar doosron par hai.'] },
  trap: [
    'Hospitals often suggest the robot because it sounds better. The doctor may not know your limit. Ask for the price of the normal operation too, and compare what you would pay in both.',
    'अस्पताल प्रायः रोबोट का सुझाव देते हैं क्योंकि यह बेहतर लगता है। डॉक्टर को आपकी सीमा का पता नहीं होता। सामान्य ऑपरेशन का मूल्य भी पूछिए और दोनों में अपना ख़र्च मिलाइए।',
    'हॉस्पिटल अक्सर रोबोट वाला बोलते हैं क्योंकि सुनने में अच्छा लगता है। डॉक्टर को आपकी लिमिट नहीं पता। नॉर्मल ऑपरेशन का दाम भी पूछो, और दोनों में अपनी जेब का खर्चा मिलाओ।',
    'Hospital aksar robot wala bolte hain kyunki sunne mein achha lagta hai. Doctor ko aapki limit nahi pata. Normal operation ka daam bhi poochho, aur dono mein apni jeb ka kharcha milao.'],
  ask: [
    'What is the limit for robot operations, cancer injections and stem cell treatment? Can I pay extra to remove the limit?',
    'रोबोट ऑपरेशन, कैंसर के इंजेक्शन और स्टेम सेल उपचार की सीमा क्या है? क्या अतिरिक्त भुगतान से सीमा हट सकती है?',
    'रोबोट ऑपरेशन, कैंसर के इंजेक्शन और स्टेम सेल इलाज की लिमिट कितनी है? एक्स्ट्रा पैसे देकर लिमिट हट सकती है क्या?',
    'Robot operation, cancer ke injection aur stem cell ilaaj ki limit kitni hai? Extra paise dekar limit hat sakti hai kya?'],
  quiz: [
    { q: ['Cover ₹10 lakh. The paper says robot operations up to 25% of cover. What is the most you get?', 'बीमा राशि ₹10 लाख। दस्तावेज़ में रोबोट ऑपरेशन बीमा राशि के 25% तक है। अधिकतम कितना मिलेगा?', 'कवर ₹10 लाख का। पेपर में लिखा है, रोबोट ऑपरेशन कवर के 25% तक। ज़्यादा से ज़्यादा कितना मिलेगा?', 'Cover ₹10 lakh ka. Paper mein likha hai, robot operation cover ke 25% tak. Zyada se zyada kitna milega?'],
      a: [['₹10 lakh', '₹10 लाख', '₹10 लाख', '₹10 lakh'], ['₹2.5 lakh', '₹2.5 लाख', '₹2.5 लाख', '₹2.5 lakh'], ['₹25,000', '₹25,000', '₹25,000', '₹25,000']], right: 1,
      why: ['25% of ₹10 lakh is ₹2.5 lakh.', '₹10 लाख का 25% ₹2.5 लाख है।', '₹10 लाख का 25% हुआ ₹2.5 लाख।', '₹10 lakh ka 25% hua ₹2.5 lakh.'] },
    { q: ['The hospital suggests a robot. What do you ask first?', 'अस्पताल रोबोट का सुझाव देता है। पहले क्या पूछेंगे?', 'हॉस्पिटल ने रोबोट वाला ऑपरेशन बोला। पहले क्या पूछोगे?', 'Hospital ne robot wala operation bola. Pehle kya poochhoge?'],
      a: [['My company\'s limit for it', 'मेरी कंपनी की इसकी सीमा', 'मेरी कंपनी की इसकी लिमिट कितनी है', 'Meri company ki iski limit kitni hai'], ['The colour of the robot', 'रोबोट का रंग', 'रोबोट का रंग', 'Robot ka rang']], right: 0,
      why: ['The limit decides how much comes from your pocket.', 'सीमा से तय होता है कि आपकी जेब से कितना जाएगा।', 'लिमिट से ही पता चलेगा कि जेब से कितना जाएगा।', 'Limit se hi pata chalega ki jeb se kitna jayega.'] },
  ],
} satisfies Term;
