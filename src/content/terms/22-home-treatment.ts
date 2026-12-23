import type { Term } from '../../data/schema';
export default {
  id: 'home-treatment', level: 2, order: 8, visual: 'homeCare', checked: '2026-12-23',
  name: ['Treatment at home', 'घर पर इलाज', 'घर पर इलाज', 'Ghar par ilaaj'],
  line: ['Treatment that normally needs a hospital but is done at home, with a doctor in charge.', 'वह इलाज जिसके लिए सामान्यतः अस्पताल चाहिए, पर डॉक्टर की देखरेख में घर पर होता है।', 'जो इलाज वैसे हॉस्पिटल में होता, पर डॉक्टर की देखरेख में घर पर हो रहा है।', 'Jo ilaaj waise hospital mein hota, par doctor ki dekhrekh mein ghar par ho raha hai.'],
  story: [
    'During a dengue wave, no hospital in town has a bed. The doctor sets up a drip for Dadi at home and visits every day. This is not "resting at home". It is hospital-type treatment in your own room.',
    'डेंगू फैलने पर शहर के किसी अस्पताल में बिस्तर नहीं है। डॉक्टर दादी को घर पर ही ड्रिप लगाते हैं और हर दिन देखने आते हैं। यह "घर पर आराम" नहीं है। यह आपके कमरे में अस्पताल जैसा इलाज है।',
    'डेंगू फैला है, शहर के किसी हॉस्पिटल में बेड नहीं। डॉक्टर ने दादी को घर पर ही ड्रिप लगाई और रोज़ देखने आते हैं। ये "घर पर आराम" नहीं है। ये आपके कमरे में हॉस्पिटल वाला इलाज है।',
    'Dengue phaila hai, shehar ke kisi hospital mein bed nahi. Doctor ne Dadi ko ghar par hi drip lagayi aur roz dekhne aate hain. Ye "ghar par aaram" nahi hai. Ye aapke kamre mein hospital wala ilaaj hai.'],
  number: [
    'Example: 5 days at home cost ₹20,000 for the drip, medicines and doctor. With the doctor\'s advice and a signed chart for each day, this can be claimed. A BP machine of ₹2,500 that you bought is not paid in paper A.',
    'उदाहरण: घर पर 5 दिन के इलाज में ड्रिप, दवा और डॉक्टर का ख़र्च ₹20,000 आया। डॉक्टर की सलाह और हर दिन का हस्ताक्षरित चार्ट हो, तो इसका दावा हो सकता है। ख़रीदी गई ₹2,500 की BP मशीन का भुगतान दस्तावेज़ A में नहीं है।',
    'मान लो घर पर 5 दिन के इलाज में ड्रिप, दवाई और डॉक्टर के ₹20,000 लगे। डॉक्टर की लिखी सलाह और रोज़ का साइन किया चार्ट है, तो इसका क्लेम हो सकता है। जो ₹2,500 की बीपी मशीन खरीदी, उसका पैसा पेपर A में नहीं मिलता।',
    'Maan lo ghar par 5 din ke ilaaj mein drip, dawai aur doctor ke ₹20,000 lage. Doctor ki likhi salah aur roz ka sign kiya chart hai, toh iska claim ho sakta hai. Jo ₹2,500 ki BP machine kharidi, uska paisa paper A mein nahi milta.'],
  clause: { text: 'Home Care Treatment means treatment availed by the insured person at home which in normal course would require care and treatment at a hospital but is actually taken at home provided that: a. The medical practitioner advices the insured person to undergo treatment at home b. There is continuous active line of treatment with monitoring of health status by a medical practitioner for each day through the duration of the home care treatment c. Daily monitoring chart including records of treatment administered duly signed by the treating doctor is maintained', source: 'paperA',
    said: [
      'घर पर देखभाल वाले इलाज का अर्थ वह इलाज है जो बीमित व्यक्ति घर पर लेता है, जिसके लिए सामान्यतः अस्पताल में देखभाल और इलाज चाहिए होता, बशर्ते: (क) डॉक्टर ने घर पर इलाज कराने की सलाह दी हो, (ख) पूरे इलाज के दौरान लगातार सक्रिय इलाज चले और डॉक्टर हर दिन स्वास्थ्य की निगरानी करे, (ग) हर दिन का निगरानी चार्ट रखा जाए, जिसमें दिए गए इलाज का रिकॉर्ड हो और इलाज करने वाले डॉक्टर के हस्ताक्षर हों।',
      'होम केयर मतलब वो इलाज जो आप घर पर लेते हैं, पर जिसके लिए वैसे हॉस्पिटल जाना पड़ता, बशर्ते: (क) डॉक्टर ने घर पर इलाज कराने को कहा हो, (ख) पूरे टाइम लगातार इलाज चले और डॉक्टर हर दिन हालत चेक करे, (ग) रोज़ का चार्ट बने, जिसमें लिखा हो कि क्या इलाज दिया, और इलाज करने वाले डॉक्टर के साइन हों।',
      'Home care matlab woh ilaaj jo aap ghar par lete hain, par jiske liye waise hospital jaana padta, basharte: (a) doctor ne ghar par ilaaj karane ko kaha ho, (b) poore time lagataar ilaaj chale aur doctor har din haalat check kare, (c) roz ka chart bane, jisme likha ho ki kya ilaaj diya, aur ilaaj karne wale doctor ke sign hon.'],
    plain: ['Three papers decide it: the doctor\'s advice, daily checks, and a signed chart.', 'तीन बातें तय करती हैं: डॉक्टर की सलाह, रोज़ की जाँच और हस्ताक्षरित चार्ट।', 'तीन चीज़ों से तय होता है: डॉक्टर की सलाह, रोज़ का चेकअप और साइन किया चार्ट।', 'Teen cheezon se tay hota hai: doctor ki salah, roz ka checkup aur sign kiya chart.'] },
  trap: [
    'Families do the treatment first and think of papers later. A chart written after 10 days from memory is weak proof. Ask for the chart on day one, and take a photo of it every evening. Some papers call this "domiciliary" and pay only if the patient could not be moved or no room was free.',
    'परिवार पहले इलाज करा लेते हैं और काग़ज़ों के बारे में बाद में सोचते हैं। 10 दिन बाद याद से लिखा चार्ट कमज़ोर प्रमाण है। पहले दिन से चार्ट माँगिए और हर शाम उसकी फ़ोटो लीजिए। कुछ दस्तावेज़ इसे "डोमिसिलियरी" कहते हैं और तभी देते हैं जब रोगी को ले जाना संभव न हो या कमरा ख़ाली न हो।',
    'लोग पहले इलाज करा लेते हैं, पेपर की याद बाद में आती है। 10 दिन बाद याद से लिखा चार्ट कमज़ोर सबूत है। पहले दिन से चार्ट मांगो और रोज़ शाम को उसकी फोटो लो। कुछ पेपर इसे "डोमिसिलियरी" कहते हैं और तभी पैसा देते हैं जब मरीज़ को ले जाना मुमकिन न हो या कोई रूम खाली न हो।',
    'Log pehle ilaaj kara lete hain, paper ki yaad baad mein aati hai. 10 din baad yaad se likha chart kamzor saboot hai. Pehle din se chart maango aur roz shaam ko uski photo lo. Kuch paper ise "domiciliary" kehte hain aur tabhi paisa dete hain jab mareez ko le jaana mumkin na ho ya koi room khaali na ho.'],
  ask: [
    'Is home treatment covered? Must I inform you before it starts? Which papers do you need for each day?',
    'क्या घर का इलाज शामिल है? क्या शुरू करने से पहले आपको बताना होगा? हर दिन के कौन से काग़ज़ चाहिए?',
    'घर का इलाज कवर है क्या? शुरू करने से पहले बताना पड़ेगा क्या? रोज़ के कौन से पेपर चाहिए?',
    'Ghar ka ilaaj cover hai kya? Shuru karne se pehle batana padega kya? Roz ke kaun se paper chahiye?'],
  quiz: [
    { q: ['Which paper is most important for home treatment?', 'घर के इलाज में सबसे ज़रूरी काग़ज़ कौन सा है?', 'घर के इलाज में सबसे ज़रूरी पेपर कौन सा है?', 'Ghar ke ilaaj mein sabse zaroori paper kaun sa hai?'],
      a: [['A neighbour\'s letter', 'पड़ोसी का पत्र', 'पड़ोसी की चिट्ठी', 'Padosi ki chitthi'], ['A photo of the medicines', 'दवाओं की फ़ोटो', 'दवाई की फोटो', 'Dawai ki photo'], ['The doctor\'s advice and the signed daily chart', 'डॉक्टर की सलाह और हस्ताक्षरित दैनिक चार्ट', 'डॉक्टर की सलाह और रोज़ का साइन किया चार्ट', 'Doctor ki salah aur roz ka sign kiya chart']], right: 2,
      why: ['The policy asks for these by name.', 'पॉलिसी इन्हीं को नाम लेकर माँगती है।', 'पॉलिसी में इन्हीं का नाम लिखा है।', 'Policy mein inhi ka naam likha hai.'] },
    { q: ['You rest at home for 3 days with a cold and take tablets. Is this home care treatment?', 'आप सर्दी में 3 दिन घर पर आराम करते हैं और गोलियाँ लेते हैं। क्या यह होम केयर इलाज है?', 'सर्दी हुई, 3 दिन घर पर आराम किया और गोली ली। ये होम केयर है क्या?', 'Sardi hui, 3 din ghar par aaram kiya aur goli li. Ye home care hai kya?'],
      a: [['Yes', 'हाँ', 'हाँ', 'Haan'], ['No, it did not need a hospital', 'नहीं, इसमें अस्पताल की ज़रूरत नहीं थी', 'नहीं, इसमें हॉस्पिटल की ज़रूरत ही नहीं थी', 'Nahi, isme hospital ki zaroorat hi nahi thi']], right: 1,
      why: ['It counts only when the illness would normally need a hospital.', 'यह तभी गिना जाता है जब बीमारी में सामान्यतः अस्पताल जाना पड़ता।', 'तभी गिनेंगे जब उस बीमारी में वैसे हॉस्पिटल जाना पड़ता।', 'Tabhi ginenge jab us bimari mein waise hospital jaana padta.'] },
  ],
} satisfies Term;
