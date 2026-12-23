import type { Term } from '../../data/schema';
export default {
  id: 'grace-period', level: 2, order: 17, visual: 'grace', checked: '2026-12-23', sources: ['paperA'],
  name: ['Grace period', 'अनुग्रह अवधि', 'ग्रेस पीरियड', 'Grace period'],
  line: ['A few extra days to pay after the due date, so that you do not lose your old years.', 'अंतिम तारीख़ के बाद भुगतान के कुछ अतिरिक्त दिन, ताकि आपके पुराने वर्ष व्यर्थ न हों।', 'आखिरी तारीख के बाद पैसे भरने के कुछ एक्स्ट्रा दिन, ताकि आपके पुराने साल बेकार न जाएँ।', 'Aakhri taareekh ke baad paise bharne ke kuch extra din, taaki aapke purane saal bekaar na jayein.'],
  story: [
    'The train leaves at 10. The guard sees you running and holds the door for a moment. That moment is the grace period. You can still get in. But if you fall on the platform in that moment, you are not yet a passenger.',
    'ट्रेन 10 बजे छूटती है। गार्ड आपको दौड़ते देखता है और एक पल दरवाज़ा पकड़ लेता है। वही पल अनुग्रह अवधि है। आप अभी चढ़ सकते हैं। पर उस पल में प्लेटफ़ॉर्म पर गिर गए, तो आप अभी यात्री नहीं हैं।',
    'ट्रेन 10 बजे छूटनी है। गार्ड ने आपको भागते देखा और एक पल दरवाज़ा पकड़ लिया। वही पल ग्रेस पीरियड है। अभी चढ़ सकते हो। पर उस पल में प्लेटफॉर्म पर गिर गए, तो आप अभी पैसेंजर नहीं हो।',
    'Train 10 baje chhootni hai. Guard ne aapko bhaagte dekha aur ek pal darwaza pakad liya. Wahi pal grace period hai. Abhi chadh sakte ho. Par us pal mein platform par gir gaye, toh aap abhi passenger nahi ho.'],
  number: [
    'Monthly payment: 15 days. Every 3 months, 6 months or once a year: 30 days. If you pay in parts, the cover stays on in these days. If you pay once a year, a hospital bill in the gap may not be paid.',
    'हर महीने का भुगतान: 15 दिन। हर 3 महीने, 6 महीने या वर्ष में एक बार: 30 दिन। किस्तों में देते हैं तो इन दिनों कवर चालू रहता है। वर्ष में एक बार देते हैं तो बीच के दिनों का अस्पताल बिल शायद न मिले।',
    'हर महीने भरते हो: 15 दिन। हर 3 महीने, 6 महीने या साल में एक बार: 30 दिन। किस्तों में भरते हो, तो इन दिनों कवर चालू रहता है। साल में एक बार भरते हो, तो बीच के दिनों का हॉस्पिटल बिल शायद न मिले।',
    'Har mahine bharte ho: 15 din. Har 3 mahine, 6 mahine ya saal mein ek baar: 30 din. Kishton mein bharte ho, toh in dino cover chaalu rehta hai. Saal mein ek baar bharte ho, toh beech ke dino ka hospital bill shayad na mile.'],
  clause: { text: 'If the policy is renewed during grace period, all the credits (sum insured, No Claim Bonus, Specific Waiting periods, waiting periods for pre-existing diseases, Moratorium period etc.) accrued under the policy shall be protected. If the premium is paid in instalments during the policy period, coverage will be available for the grace period also.', source: 'irdai2024',
    said: [
      'यदि पॉलिसी का नवीनीकरण अनुग्रह अवधि में हो जाए, तो पॉलिसी में मिले सभी लाभ (बीमा राशि, नो क्लेम बोनस, विशिष्ट प्रतीक्षा अवधियाँ, पुरानी बीमारियों की प्रतीक्षा अवधियाँ, मोरेटोरियम अवधि आदि) सुरक्षित रहेंगे। यदि पॉलिसी अवधि में प्रीमियम किस्तों में दिया जाता है, तो अनुग्रह अवधि में भी कवर मिलेगा।',
      'ग्रेस पीरियड में पॉलिसी रिन्यू कर ली, तो पॉलिसी में जो भी जमा हुआ है (सम इंश्योर्ड, नो क्लेम बोनस, खास बीमारियों की वेटिंग, पुरानी बीमारियों की वेटिंग, मोरेटोरियम पीरियड वगैरह), सब सेफ रहेगा। प्रीमियम किस्तों में भरते हो, तो ग्रेस पीरियड में भी कवर मिलेगा।',
      'Grace period mein policy renew kar li, toh policy mein jo bhi jama hua hai (sum insured, no claim bonus, khaas bimariyon ki waiting, purani bimariyon ki waiting, moratorium period vagairah), sab safe rahega. Premium kishton mein bharte ho, toh grace period mein bhi cover milega.'],
    plain: ['Your years are safe in the grace days. The cover itself is sure only if you pay in parts.', 'अनुग्रह के दिनों में आपके वर्ष सुरक्षित हैं। कवर केवल तभी निश्चित है जब आप किस्तों में देते हैं।', 'ग्रेस के दिनों में आपके साल सेफ हैं। पर कवर पक्का तभी है जब किस्तों में भरते हो।', 'Grace ke dino mein aapke saal safe hain. Par cover pakka tabhi hai jab kishton mein bharte ho.'] },
  trap: [
    'People treat day 30 as the new due date. Then the bank payment fails on a Sunday, day 31 comes, and 4 years of waiting are gone. Pay 15 days before the due date. Put a phone reminder today, or ask for auto-pay.',
    'लोग 30वें दिन को ही नई अंतिम तारीख़ मान लेते हैं। फिर रविवार को बैंक भुगतान असफल होता है, 31वाँ दिन आता है और 4 वर्ष की प्रतीक्षा व्यर्थ। अंतिम तारीख़ से 15 दिन पहले भुगतान कीजिए। आज ही फ़ोन में रिमाइंडर लगाइए या ऑटो-पे माँगिए।',
    'लोग 30वें दिन को ही आखिरी तारीख मान लेते हैं। फिर संडे को पेमेंट फेल, 31वाँ दिन आया, और 4 साल की वेटिंग बेकार। आखिरी तारीख से 15 दिन पहले भर दो। आज ही फोन में रिमाइंडर लगाओ, या ऑटो-पे करा लो।',
    'Log 30ve din ko hi aakhri taareekh maan lete hain. Phir Sunday ko payment fail, 31va din aaya, aur 4 saal ki waiting bekaar. Aakhri taareekh se 15 din pehle bhar do. Aaj hi phone mein reminder lagao, ya auto-pay kara lo.'],
  ask: [
    'What is my exact due date, and how many grace days do I have? If I am in hospital in those days, will you pay?',
    'मेरी अंतिम तारीख़ ठीक कौन सी है और कितने अनुग्रह दिन हैं? यदि मैं उन दिनों अस्पताल में हुआ/हुई, तो क्या आप भुगतान करेंगे?',
    'मेरी आखिरी तारीख ठीक-ठीक कौन सी है, और ग्रेस के कितने दिन हैं? उन दिनों हॉस्पिटल में एडमिट हुए, तो पैसा दोगे क्या?',
    'Meri aakhri taareekh theek-theek kaun si hai, aur grace ke kitne din hain? Un dino hospital mein admit hue, toh paisa doge kya?'],
  quiz: [
    { q: ['You pay monthly. How many grace days do you have?', 'आप हर महीने भुगतान करते हैं। आपके पास कितने अनुग्रह दिन हैं?', 'आप हर महीने भरते हो। ग्रेस के कितने दिन मिलेंगे?', 'Aap har mahine bharte ho. Grace ke kitne din milenge?'],
      a: [['15', '15', '15', '15'], ['30', '30', '30', '30'], ['60', '60', '60', '60']], right: 0,
      why: ['Monthly is 15 days. All other ways are 30 days.', 'मासिक में 15 दिन। बाक़ी सभी में 30 दिन।', 'हर महीने वाले में 15 दिन। बाकी सब में 30 दिन।', 'Har mahine wale mein 15 din. Baaki sab mein 30 din.'] },
    { q: ['You pay once a year and renew on day 20 after the due date. What is safe?', 'आप वर्ष में एक बार देते हैं और अंतिम तारीख़ के 20वें दिन नवीनीकरण करते हैं। क्या सुरक्षित है?', 'साल में एक बार भरते हो, और आखिरी तारीख के 20 दिन बाद रिन्यू किया। क्या सेफ है?', 'Saal mein ek baar bharte ho, aur aakhri taareekh ke 20 din baad renew kiya. Kya safe hai?'],
      a: [['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi'], ['My waiting years and bonus', 'मेरे प्रतीक्षा वर्ष और बोनस', 'मेरे वेटिंग साल और बोनस', 'Mere waiting saal aur bonus'], ['A bill from day 10', '10वें दिन का बिल', '10वें दिन का बिल', '10ve din ka bill']], right: 1,
      why: ['Your credit is safe. A bill during the gap may not be paid.', 'आपके लाभ सुरक्षित हैं। बीच के दिनों का बिल शायद न मिले।', 'जो जमा हुआ, वो सेफ है। बीच के दिनों का बिल शायद न मिले।', 'Jo jama hua, woh safe hai. Beech ke dino ka bill shayad na mile.'] },
  ],
} satisfies Term;
