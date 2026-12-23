import type { Term } from '../../data/schema';
export default {
  id: 'room-rent', level: 1, order: 11, visual: 'room', checked: '2026-12-22',
  name: ['Room rent limit', 'कमरे के किराए की सीमा', 'रूम रेंट लिमिट', 'Room rent limit'],
  line: ['The most your policy pays for the hospital room per day. A costlier room can cut other parts of the bill too.', 'अस्पताल के कमरे के लिए पॉलिसी प्रतिदिन अधिकतम जितना देती है। महँगा कमरा बिल के दूसरे भाग भी घटा सकता है।', 'हॉस्पिटल के रूम के लिए पॉलिसी एक दिन का जितना देती है। महंगा रूम लिया, तो बाकी बिल में भी कटौती हो सकती है।', 'Hospital ke room ke liye policy ek din ka jitna deti hai. Mehnga room liya, toh baaki bill mein bhi katauti ho sakti hai.'],
  story: [
    'Papa is admitted. The desk says, "A better room is free, only ₹3,000 more per day." It sounds small. But in many hospitals the doctor, nurse and operation charges also rise with the room, and the policy cuts all of them in the same ratio.',
    'पिताजी भर्ती हैं। काउंटर पर कहा जाता है, "अच्छा कमरा ख़ाली है, केवल ₹3,000 प्रतिदिन अधिक।" सुनने में कम लगता है। पर कई अस्पतालों में डॉक्टर, नर्स और ऑपरेशन के शुल्क भी कमरे के साथ बढ़ते हैं, और पॉलिसी सबको उसी अनुपात में घटाती है।',
    'पापा एडमिट हैं। डेस्क वाला बोलता है, "अच्छा रूम ख़ाली है, बस ₹3,000 रोज़ ज़्यादा।" सुनने में कम लगता है। पर कई हॉस्पिटल में डॉक्टर, नर्स और ऑपरेशन का चार्ज भी रूम के साथ बढ़ता है, और पॉलिसी सब में उसी हिसाब से कटौती करती है।',
    'Papa admit hain. Desk wala bolta hai, "Achha room khaali hai, bas ₹3,000 roz zyada." Sunne mein kam lagta hai. Par kai hospital mein doctor, nurse aur operation ka charge bhi room ke saath badhta hai, aur policy sab mein usi hisaab se katauti karti hai.'],
  number: [
    'Limit ₹5,000 a day, room taken ₹8,000 a day, 5 days, total bill ₹3,00,000. The extra room cost is only ₹15,000, but you pay ₹75,000.',
    'सीमा ₹5,000 प्रतिदिन, कमरा ₹8,000 प्रतिदिन, 5 दिन, कुल बिल ₹3,00,000। कमरे का अतिरिक्त ख़र्च केवल ₹15,000, पर आप ₹75,000 देंगे।',
    'लिमिट ₹5,000 रोज़, रूम लिया ₹8,000 वाला, 5 दिन, टोटल बिल ₹3,00,000। रूम का एक्स्ट्रा बस ₹15,000, पर जेब से जाएँगे ₹75,000।',
    'Limit ₹5,000 roz, room liya ₹8,000 wala, 5 din, total bill ₹3,00,000. Room ka extra bas ₹15,000, par jeb se jayenge ₹75,000.'],
  clause: { text: 'We will pay only a pro-rated portion of the total Associated Medical Expenses … (Eligible Room Rent limit / Room Rent actually incurred) * total Associated Medical Expenses', source: 'paperA',
    said: [
      'हम कुल संबद्ध चिकित्सा ख़र्च का केवल अनुपात वाला भाग देंगे … (कमरे के किराए की मान्य सीमा / कमरे का वास्तविक किराया) * कुल संबद्ध चिकित्सा ख़र्च',
      'रूम से जुड़े जितने भी मेडिकल खर्चे हैं, उनका हम बस एक हिस्सा देंगे … (रूम रेंट की लिमिट / रूम का असली किराया) * रूम से जुड़े टोटल मेडिकल खर्चे',
      'Room se jude jitne bhi medical kharche hain, unka hum bas ek hissa denge … (room rent ki limit / room ka asli kiraya) * room se jude total medical kharche'],
    plain: ['Allowed rent divided by your rent. The company pays only that share of the room, nurse, doctor and operation charges.', 'मान्य किराया भाग आपका किराया। कमरे, नर्स, डॉक्टर और ऑपरेशन के शुल्क का कंपनी केवल उतना ही अंश देती है।', 'जितना किराया अलाउड है, भाग जितने का रूम लिया। रूम, नर्स, डॉक्टर और ऑपरेशन के चार्ज का कंपनी बस उतना ही हिस्सा देगी।', 'Jitna kiraya allowed hai, divide jitne ka room liya. Room, nurse, doctor aur operation ke charge ka company bas utna hi hissa degi.'] },
  trap: [
    'Some limits are written as "1% of sum insured". With a cover of ₹5 lakh that is ₹5,000 a day. In one real policy, even your earned bonus does not raise this limit.',
    'कुछ सीमाएँ "बीमा राशि का 1%" लिखी होती हैं। ₹5 लाख पर यह ₹5,000 प्रतिदिन है। एक वास्तविक पॉलिसी में अर्जित बोनस से भी यह सीमा नहीं बढ़ती।',
    'कुछ में लिमिट ऐसे लिखी होती है: "सम इंश्योर्ड का 1%"। ₹5 लाख के कवर पर ये ₹5,000 रोज़ हुआ। एक असली पॉलिसी में बोनस मिलने पर भी ये लिमिट नहीं बढ़ती।',
    'Kuch mein limit aise likhi hoti hai: "sum insured ka 1%". ₹5 lakh ke cover par ye ₹5,000 roz hua. Ek asli policy mein bonus milne par bhi ye limit nahi badhti.'],
  ask: [
    'Which room am I allowed? If I take a costlier room, do you cut only the room or the other charges too?',
    'मुझे कौन सा कमरा मान्य है? महँगा कमरा लेने पर केवल कमरे की कटौती होगी या दूसरे शुल्कों की भी?',
    'मुझे कौन सा रूम अलाउड है? महंगा रूम लिया, तो सिर्फ़ रूम का कटेगा या बाकी चार्ज का भी?',
    'Mujhe kaunsa room allowed hai? Mehnga room liya, toh sirf room ka katega ya baaki charge ka bhi?'],
  quiz: [
    { q: ['Your limit is ₹5,000. You take a room of ₹10,000. What share of the doctor and operation charges does the company pay?', 'सीमा ₹5,000 है। आपने ₹10,000 का कमरा लिया। डॉक्टर और ऑपरेशन के शुल्क का कितना भाग कंपनी देगी?', 'लिमिट ₹5,000 है। आपने ₹10,000 वाला रूम लिया। डॉक्टर और ऑपरेशन के चार्ज का कितना हिस्सा कंपनी देगी?', 'Limit ₹5,000 hai. Aapne ₹10,000 wala room liya. Doctor aur operation ke charge ka kitna hissa company degi?'],
      a: [['All of it', 'पूरा', 'पूरा', 'Poora'], ['Half', 'आधा', 'आधा', 'Aadha'], ['Nothing', 'कुछ नहीं', 'कुछ नहीं', 'Kuch nahi']], right: 1,
      why: ['5,000 divided by 10,000 is half.', '5,000 भाग 10,000, यानी आधा।', '5,000 भाग 10,000, मतलब आधा।', '5,000 divide 10,000, matlab aadha.'] },
    { q: ['What is the best thing to say at the hospital desk?', 'अस्पताल के काउंटर पर सबसे अच्छी बात क्या कहनी चाहिए?', 'हॉस्पिटल की डेस्क पर सबसे सही बात क्या बोलनी है?', 'Hospital ki desk par sabse sahi baat kya bolni hai?'],
      a: [['"Give me the best room"', '"सबसे अच्छा कमरा दीजिए"', '"सबसे अच्छा रूम दे दो"', '"Sabse achha room de do"'], ['"Give me a room inside my policy limit"', '"मेरी पॉलिसी की सीमा वाला कमरा दीजिए"', '"मेरी पॉलिसी की लिमिट वाला रूम दीजिए"', '"Meri policy ki limit wala room dijiye"'], ['"Any room is fine"', '"कोई भी कमरा चलेगा"', '"कोई भी रूम चलेगा"', '"Koi bhi room chalega"']], right: 1,
      why: ['This one sentence can save a lot of money.', 'यह एक वाक्य बहुत पैसा बचा सकता है।', 'ये एक लाइन बहुत पैसा बचा सकती है।', 'Ye ek line bahut paisa bacha sakti hai.'] },
  ],
} satisfies Term;
