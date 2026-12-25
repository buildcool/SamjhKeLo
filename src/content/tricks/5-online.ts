import type { T4, Trick } from '../../data/schema';
import { delhiVisitor, graceRule, irdaiNever, noidaLists } from '../cases';
const t = (...x: [string, string, string, string]): T4 => x;
const who = 'online', checked = '2026-12-25';

export default [
  {
    id: 'expired', who, checked, learn: ['renewal', 'grace-period'],
    name: t('"Your policy has ended, pay now"', '"आपकी पॉलिसी समाप्त हो गई, अभी पैसे दीजिए"', '"आपकी पॉलिसी खत्म हो गई, अभी पैसे भरो"', '"Aapki policy khatam ho gayi, abhi paise bharo"'),
    hear: t('Your policy has ended. Pay today!', 'पॉलिसी समाप्त हो गई। आज ही पैसे दीजिए!', 'पॉलिसी खत्म हो गई। आज ही पैसे भरो!', 'Policy khatam ho gayi. Aaj hi paise bharo!'),
    tell: t('I will check it in the company app.', 'कंपनी के ऐप में स्वयं देख लेंगे।', 'कंपनी के ऐप में खुद देख लेंगे।', 'Company ke app mein khud dekh lenge.'),
    steps: [
      t('A call comes, for example on WhatsApp. They know your name and your policy, and they sound like the company.', 'फ़ोन आता है, जैसे व्हाट्सऐप पर। उन्हें आपका नाम और पॉलिसी पता है, और बात कंपनी के कर्मचारी जैसी लगती है।', 'फोन आता है, जैसे व्हाट्सऐप पर। उनको आपका नाम और पॉलिसी पता है, और बात कंपनी वालों जैसी लगती है।', 'Phone aata hai, jaise WhatsApp par. Unko aapka naam aur policy pata hai, aur baat company walon jaisi lagti hai.'),
      t('The money goes into the account of a stranger. Then a policy paper comes that looks real, but the company knows nothing about it.', 'पैसा किसी अजनबी के खाते में जाता है। फिर पॉलिसी का एक काग़ज़ आता है, जो असली लगता है, पर कंपनी को उसका पता ही नहीं।', 'पैसे किसी अजनबी के अकाउंट में जाते हैं। फिर एक पॉलिसी पेपर आता है, जो असली लगता है, पर कंपनी को उसका पता ही नहीं।', 'Paise kisi ajnabi ke account mein jaate hain. Phir ek policy paper aata hai, jo asli lagta hai, par company ko uska pata hi nahi.'),
      t('End the call. Open the company\'s own app, or call the number on your policy paper. After the last date you still have 15 or 30 days to renew, so nothing must be paid during a call.', 'फ़ोन काट दीजिए। कंपनी का अपना ऐप खोलिए, या पॉलिसी के काग़ज़ पर छपे नंबर पर बात कीजिए। अंतिम तारीख़ के बाद भी नवीनीकरण के लिए 15 या 30 दिन मिलते हैं, इसलिए फ़ोन पर कुछ देने की ज़रूरत नहीं।', 'फोन काट दो। कंपनी का अपना ऐप खोलो, या पॉलिसी पेपर पर छपे नंबर पर बात करो। लास्ट डेट के बाद भी रिन्यू करने के लिए 15 या 30 दिन मिलते हैं, तो फोन पर कुछ देने की ज़रूरत नहीं।', 'Phone kaat do. Company ka apna app kholo, ya policy paper par chhape number par baat karo. Last date ke baad bhi renew karne ke liye 15 ya 30 din milte hain, toh phone par kuch dene ki zaroorat nahi.'),
    ],
    signs: [
      t('The call comes from a normal mobile number. Calls from your insurance company about your policy should come from a number that begins with 1600.', 'फ़ोन किसी साधारण मोबाइल नंबर से आता है। पॉलिसी के बारे में बीमा कंपनी का फ़ोन 1600 से शुरू होने वाले नंबर से आना चाहिए।', 'फोन किसी नॉर्मल मोबाइल नंबर से आता है। पॉलिसी के बारे में इंश्योरेंस कंपनी का फोन 1600 से शुरू होने वाले नंबर से आना चाहिए।', 'Phone kisi normal mobile number se aata hai. Policy ke baare mein insurance company ka phone 1600 se shuru hone wale number se aana chahiye.'),
      t('The money should go to a person, or to an account without the company\'s name.', 'पैसा किसी व्यक्ति को भेजना है, या ऐसे खाते में जिस पर कंपनी का नाम नहीं है।', 'पैसे किसी इंसान को भेजने हैं, या ऐसे अकाउंट में जिस पर कंपनी का नाम नहीं है।', 'Paise kisi insaan ko bhejne hain, ya aise account mein jis par company ka naam nahi hai.'),
    ],
    safe: [
      t('Write the end date of your policy into the calendar of your phone. Then no caller can surprise you.', 'पॉलिसी की अंतिम तारीख़ फ़ोन के कैलेंडर में लिख लीजिए। फिर कोई फ़ोन आपको चौंका नहीं सकता।', 'पॉलिसी की लास्ट डेट फोन के कैलेंडर में डाल दो। फिर कोई फोन आपको चौंका नहीं सकता।', 'Policy ki last date phone ke calendar mein daal do. Phir koi phone aapko chaunka nahi sakta.'),
      t('Never say an OTP on a call. Never open an app that a caller sends.', 'फ़ोन पर OTP कभी न बताइए। फ़ोन करने वाले का भेजा ऐप कभी न खोलिए।', 'फोन पर OTP कभी मत बताओ। फोन करने वाले का भेजा ऐप कभी मत खोलो।', 'Phone par OTP kabhi mat batao. Phone karne wale ka bheja app kabhi mat kholo.'),
    ],
    cases: [
      { id: 'delhi-expired', kind: 'police', d: '2026-05-18', src: 'The Hans India', text: t('Delhi: a senior citizen got a WhatsApp call: "Your policy has ended, ₹4 lakh is due." The money went to the callers, and a false policy came on WhatsApp. The police arrested 4 people and found ₹2 lakh.', 'दिल्ली: एक वरिष्ठ नागरिक को व्हाट्सऐप पर फ़ोन आया: "आपकी पॉलिसी समाप्त हो गई, ₹4 लाख देने हैं।" पैसा ठगों के पास गया, और व्हाट्सऐप पर झूठी पॉलिसी आई। पुलिस ने 4 लोगों को गिरफ़्तार किया और ₹2 लाख बरामद किए।', 'दिल्ली: एक सीनियर सिटिज़न को व्हाट्सऐप पर फोन आया: "आपकी पॉलिसी खत्म हो गई, ₹4 लाख भरने हैं।" पैसे ठगों के पास गए, और व्हाट्सऐप पर नकली पॉलिसी आई। पुलिस ने 4 लोगों को पकड़ा और ₹2 लाख बरामद किए।', 'Delhi: ek senior citizen ko WhatsApp par phone aaya: "Aapki policy khatam ho gayi, ₹4 lakh bharne hain." Paise thagon ke paas gaye, aur WhatsApp par nakli policy aayi. Police ne 4 logon ko pakda aur ₹2 lakh baramad kiye.') },
      { id: 'numbers-1600', kind: 'rule', d: '2026-02-15', src: 'TRAI', text: t('Rule: since 15 February 2026, insurance companies must use numbers that begin with 1600 when they call customers about a policy. Calls that sell something begin with 140.', 'नियम: 15 फ़रवरी 2026 से बीमा कंपनियों को पॉलिसी के बारे में ग्राहकों को 1600 से शुरू होने वाले नंबर से फ़ोन करना होता है। कुछ बेचने वाले फ़ोन 140 से शुरू होते हैं।', 'नियम: 15 फरवरी 2026 से इंश्योरेंस कंपनियों को पॉलिसी के बारे में ग्राहकों को 1600 से शुरू होने वाले नंबर से फोन करना होता है। कुछ बेचने वाले फोन 140 से शुरू होते हैं।', 'Niyam: 15 February 2026 se insurance companiyon ko policy ke baare mein grahakon ko 1600 se shuru hone wale number se phone karna hota hai. Kuch bechne wale phone 140 se shuru hote hain.') },
      graceRule,
    ],
  },
  {
    id: 'bonus-call', who, checked, learn: ['bonus', 'complain'],
    name: t('A bonus that costs money first', 'बोनस, जिसके लिए पहले पैसा देना पड़े', 'बोनस, जिसके लिए पहले पैसे माँगते हैं', 'Bonus, jiske liye pehle paise maangte hain'),
    hear: t('₹2,50,000 bonus! Pay ₹9,000 tax first.', '₹2,50,000 का बोनस! पहले ₹9,000 कर दीजिए।', '₹2,50,000 का बोनस! पहले ₹9,000 टैक्स भरो।', '₹2,50,000 ka bonus! Pehle ₹9,000 tax bharo.'),
    tell: t('Nobody pays to get a bonus.', 'बोनस पाने के लिए कोई पैसा नहीं देता।', 'बोनस लेने के लिए कोई पैसे नहीं देता।', 'Bonus lene ke liye koi paise nahi deta.'),
    steps: [
      t('They use the name of IRDAI, the RBI or a "government department". A big bonus waits on your old policy, they say, even if that policy ended long ago.', 'वे IRDAI, RBI या किसी "सरकारी विभाग" का नाम लेते हैं। कहते हैं कि आपकी पुरानी पॉलिसी पर बड़ा बोनस रुका है, चाहे वह कब की बंद हो चुकी हो।', 'वो IRDAI, RBI या किसी "सरकारी डिपार्टमेंट" का नाम लेते हैं। बोलते हैं कि आपकी पुरानी पॉलिसी पर बड़ा बोनस रुका है, चाहे वो कब की बंद हो चुकी हो।', 'Woh IRDAI, RBI ya kisi "sarkari department" ka naam lete hain. Bolte hain ki aapki purani policy par bada bonus ruka hai, chahe woh kab ki band ho chuki ho.'),
      t('First you pay a "tax", then a "file fee", then one more. The bonus never comes. IRDAI does not sell policies and does not give a bonus to anybody.', 'पहले आप "कर" देते हैं, फिर "फ़ाइल शुल्क", फिर कुछ और। बोनस कभी नहीं आता। IRDAI न पॉलिसी बेचता है, न किसी को बोनस देता है।', 'पहले आप "टैक्स" भरते हो, फिर "फाइल चार्ज", फिर कुछ और। बोनस कभी नहीं आता। IRDAI ना पॉलिसी बेचता है, ना किसी को बोनस देता है।', 'Pehle aap "tax" bharte ho, phir "file charge", phir kuch aur. Bonus kabhi nahi aata. IRDAI na policy bechta hai, na kisi ko bonus deta hai.'),
      t('End the call. In a health policy, a bonus is more cover, not money in your hand. Already paid? Call 1930 at once.', 'फ़ोन काट दीजिए। स्वास्थ्य बीमा में बोनस का अर्थ है अधिक बीमा राशि, हाथ में पैसा नहीं। पैसा दे चुके हैं? तुरंत 1930 पर फ़ोन कीजिए।', 'फोन काट दो। हेल्थ पॉलिसी में बोनस का मतलब है ज़्यादा कवर, हाथ में पैसे नहीं। पैसे दे चुके हो? फटाफट 1930 पर फोन करो।', 'Phone kaat do. Health policy mein bonus ka matlab hai zyada cover, haath mein paise nahi. Paise de chuke ho? Phataphat 1930 par phone karo.'),
    ],
    signs: [
      t('You must pay first, so that you can get money.', 'पैसा पाने के लिए पहले पैसा देना है।', 'पैसे लेने के लिए पहले पैसे देने हैं।', 'Paise lene ke liye pehle paise dene hain.'),
      t('A letter with the name of IRDAI promises you money.', 'IRDAI के नाम वाला पत्र आपको पैसा देने का वादा करता है।', 'IRDAI के नाम वाली चिट्ठी आपको पैसे देने का वादा करती है।', 'IRDAI ke naam wali chitthi aapko paise dene ka vaada karti hai.'),
    ],
    safe: [
      t('Do you have an old policy that has ended? Ask that company itself, with the number on the old paper.', 'कोई पुरानी पॉलिसी बंद पड़ी है? पुराने काग़ज़ पर छपे नंबर से उसी कंपनी से पूछिए।', 'कोई पुरानी पॉलिसी बंद पड़ी है? पुराने पेपर पर छपे नंबर से उसी कंपनी से पूछो।', 'Koi purani policy band padi hai? Purane paper par chhape number se usi company se poocho.'),
      t('Report the number on the government site Sanchar Saathi, part "Chakshu". Then it can be blocked for others too.', 'सरकार की साइट संचार साथी के "चक्षु" भाग में नंबर की शिकायत कीजिए। फिर वह दूसरों के लिए भी बंद हो सकता है।', 'सरकार की साइट संचार साथी के "चक्षु" वाले हिस्से में नंबर की शिकायत करो। फिर वो दूसरों के लिए भी बंद हो सकता है।', 'Sarkar ki site Sanchar Saathi ke "Chakshu" wale hisse mein number ki shikayat karo. Phir woh doosron ke liye bhi band ho sakta hai.'),
    ],
    cases: [irdaiNever, noidaLists],
  },
  {
    id: 'fake-complaint-site', who, checked, learn: ['complain'],
    name: t('A false website for complaints', 'शिकायत की झूठी वेबसाइट', 'शिकायत की नकली वेबसाइट', 'Shikayat ki nakli website'),
    hear: t('Claim stuck? Enter your card PIN here.', 'दावा रुका है? यहाँ कार्ड का PIN डालिए।', 'क्लेम रुका है? यहाँ कार्ड का PIN डालो।', 'Claim ruka hai? Yahan card ka PIN daalo.'),
    tell: t('I type the real address myself.', 'असली पता स्वयं लिखकर खोलेंगे।', 'असली एड्रेस खुद टाइप करेंगे।', 'Asli address khud type karenge.'),
    steps: [
      t('Your claim is stuck, and you search the internet for the complaint site. One result uses the name of IRDAI and looks official.', 'दावा रुका है, और आप इंटरनेट पर शिकायत की साइट खोजते हैं। एक परिणाम में IRDAI का नाम है और वह सरकारी लगता है।', 'क्लेम रुका है, और आप इंटरनेट पर शिकायत की साइट ढूँढते हो। एक रिज़ल्ट में IRDAI का नाम है और वो सरकारी लगता है।', 'Claim ruka hai, aur aap internet par shikayat ki site dhoondhte ho. Ek result mein IRDAI ka naam hai aur woh sarkari lagta hai.'),
      t('Strangers made it. It asks for your policy, your card, a PIN or an OTP. With these they can take money from your account.', 'उसे अजनबियों ने बनाया है। वह आपकी पॉलिसी, कार्ड, PIN या OTP माँगती है। इनसे वे आपके खाते से पैसा निकाल सकते हैं।', 'उसे अजनबियों ने बनाया है। वो आपकी पॉलिसी, कार्ड, PIN या OTP माँगती है। इनसे वो आपके अकाउंट से पैसे निकाल सकते हैं।', 'Use ajnabiyon ne banaya hai. Woh aapki policy, card, PIN ya OTP maangti hai. Inse woh aapke account se paise nikaal sakte hain.'),
      t('Type bimabharosa.irdai.gov.in yourself, or call 155255. A real complaint is free, and nobody needs your PIN for it.', 'bimabharosa.irdai.gov.in स्वयं लिखिए, या 155255 पर फ़ोन कीजिए। असली शिकायत निःशुल्क है, और उसके लिए किसी को आपका PIN नहीं चाहिए।', 'bimabharosa.irdai.gov.in खुद टाइप करो, या 155255 पर फोन करो। असली शिकायत फ्री है, और उसके लिए किसी को आपका PIN नहीं चाहिए।', 'bimabharosa.irdai.gov.in khud type karo, ya 155255 par phone karo. Asli shikayat free hai, aur uske liye kisi ko aapka PIN nahi chahiye.'),
    ],
    signs: [
      t('The address does not end with .gov.in.', 'पते के अंत में .gov.in नहीं है।', 'एड्रेस के आखिर में .gov.in नहीं है।', 'Address ke aakhir mein .gov.in nahi hai.'),
      t('It wants a fee, a PIN or an OTP.', 'वह शुल्क, PIN या OTP माँगती है।', 'वो फीस, PIN या OTP माँगती है।', 'Woh fees, PIN ya OTP maangti hai.'),
    ],
    safe: [
      t('Save the number 155255 in your phone today.', '155255 नंबर आज ही फ़ोन में सहेज लीजिए।', '155255 नंबर आज ही फोन में सेव कर लो।', '155255 number aaj hi phone mein save kar lo.'),
      t('Did you enter your card? Call 1930 and your bank at once, and ask for a new card.', 'कार्ड की जानकारी डाल दी है? तुरंत 1930 और अपने बैंक को फ़ोन कीजिए, और नया कार्ड माँगिए।', 'कार्ड की डिटेल डाल दी है? फटाफट 1930 और अपने बैंक को फोन करो, और नया कार्ड माँगो।', 'Card ki detail daal di hai? Phataphat 1930 aur apne bank ko phone karo, aur naya card maango.'),
    ],
    cases: [
      { id: 'false-bima-bharosa', kind: 'official', d: '2026-09-04', src: 'IRDAI', url: 'https://taxguru.in/corporate-law/irdai-warns-public-against-fraudulent-website-impersonating-bima-bharosa-igms.html', text: t('IRDAI warned about a website that looks like its complaint site, but is not from IRDAI. It told people: write no complaint there, pay nothing, and give no card, bank or OTP details.', 'IRDAI ने एक वेबसाइट के बारे में चेतावनी दी, जो उसकी शिकायत वाली साइट जैसी दिखती है, पर IRDAI की नहीं है। लोगों से कहा: वहाँ शिकायत न लिखें, पैसा न दें, और कार्ड, बैंक या OTP की जानकारी न दें।', 'IRDAI ने एक वेबसाइट के बारे में चेतावनी दी, जो उसकी शिकायत वाली साइट जैसी दिखती है, पर IRDAI की नहीं है। लोगों से कहा: वहाँ शिकायत मत लिखो, पैसे मत दो, और कार्ड, बैंक या OTP की डिटेल मत दो।', 'IRDAI ne ek website ke baare mein chetavni di, jo uski shikayat wali site jaisi dikhti hai, par IRDAI ki nahi hai. Logon se kaha: wahan shikayat mat likho, paise mat do, aur card, bank ya OTP ki detail mat do.') },
      irdaiNever,
    ],
  },
  {
    id: 'fake-hospital-number', who, checked, learn: ['network-hospital', 'cashless'],
    name: t('A false hospital number on the internet', 'इंटरनेट पर अस्पताल का झूठा नंबर', 'इंटरनेट पर हॉस्पिटल का नकली नंबर', 'Internet par hospital ka nakli number'),
    hear: t('Open this file and pay ₹5.', 'यह फ़ाइल खोलिए और ₹5 दीजिए।', 'ये फाइल खोलो और ₹5 भरो।', 'Ye file kholo aur ₹5 bharo.'),
    tell: t('No file, no ₹5. I call the hospital again.', 'न फ़ाइल, न ₹5। अस्पताल को फिर फ़ोन करेंगे।', 'ना फाइल, ना ₹5। हॉस्पिटल को फिर फोन करेंगे।', 'Na file, na ₹5. Hospital ko phir phone karenge.'),
    steps: [
      t('You search for the phone number of a hospital. One of the first results is not from the hospital at all.', 'आप अस्पताल का फ़ोन नंबर खोजते हैं। पहले परिणामों में से एक अस्पताल का है ही नहीं।', 'आप हॉस्पिटल का फोन नंबर सर्च करते हो। पहले रिज़ल्ट में से एक हॉस्पिटल का है ही नहीं।', 'Aap hospital ka phone number search karte ho. Pehle result mein se ek hospital ka hai hi nahi.'),
      t('A friendly voice "books" your appointment and sends a link for ₹5, or an app file. With these, strangers get into your phone or your bank account.', 'मीठी आवाज़ में आपका समय "तय" कर दिया जाता है, और ₹5 का लिंक या ऐप की फ़ाइल भेजी जाती है। इनसे अजनबी आपके फ़ोन या बैंक खाते में घुस जाते हैं।', 'मीठी आवाज़ में आपकी अपॉइंटमेंट "बुक" कर देते हैं, और ₹5 का लिंक या ऐप की फाइल भेजते हैं। इनसे अजनबी आपके फोन या बैंक अकाउंट में घुस जाते हैं।', 'Meethi aawaaz mein aapki appointment "book" kar dete hain, aur ₹5 ka link ya app ki file bhejte hain. Inse ajnabi aapke phone ya bank account mein ghus jaate hain.'),
      t('Take the number from the hospital\'s own website, from your insurance company\'s app or from an old bill. Never open an app file that comes on WhatsApp.', 'नंबर अस्पताल की अपनी वेबसाइट, अपनी बीमा कंपनी के ऐप या पुराने बिल से लीजिए। व्हाट्सऐप पर आई ऐप की फ़ाइल कभी न खोलिए।', 'नंबर हॉस्पिटल की अपनी वेबसाइट, अपनी इंश्योरेंस कंपनी के ऐप या पुराने बिल से लो। व्हाट्सऐप पर आई ऐप की फाइल कभी मत खोलो।', 'Number hospital ki apni website, apni insurance company ke app ya purane bill se lo. WhatsApp par aayi app ki file kabhi mat kholo.'),
    ],
    signs: [
      t('The name of the file ends with .apk.', 'फ़ाइल के नाम के अंत में .apk है।', 'फाइल के नाम के आखिर में .apk है।', 'File ke naam ke aakhir mein .apk hai.'),
      t('For a very small amount they want all the numbers of your bank card.', 'बहुत छोटी रक़म के लिए वे बैंक कार्ड के सभी नंबर माँगते हैं।', 'बहुत छोटी रकम के लिए वो बैंक कार्ड के सारे नंबर माँगते हैं।', 'Bahut chhoti rakam ke liye woh bank card ke saare number maangte hain.'),
    ],
    safe: [
      t('Save the numbers of 2 hospitals near you today, before anybody is ill.', 'पास के 2 अस्पतालों के नंबर आज ही सहेज लीजिए, जब कोई बीमार नहीं है।', 'पास के 2 हॉस्पिटल के नंबर आज ही सेव कर लो, जब कोई बीमार नहीं है।', 'Paas ke 2 hospital ke number aaj hi save kar lo, jab koi beemar nahi hai.'),
      t('Opened the file already? Switch off the internet on that phone. Then call your bank and 1930 from another phone.', 'फ़ाइल खोल चुके हैं? उस फ़ोन का इंटरनेट बंद कीजिए। फिर दूसरे फ़ोन से बैंक और 1930 को फ़ोन कीजिए।', 'फाइल खोल चुके हो? उस फोन का इंटरनेट बंद करो। फिर दूसरे फोन से बैंक और 1930 को फोन करो।', 'File khol chuke ho? Us phone ka internet band karo. Phir doosre phone se bank aur 1930 ko phone karo.'),
    ],
    cases: [
      { id: 'goa-number', kind: 'police', d: '2026-10-19', src: 'Medical Dialogues', text: t('Goa: a person of 71 searched for the number of a big public hospital. The false number sent an app file "for the booking". ₹1,93,096 left the account. The police could stop ₹44,841 of it.', 'गोवा: 71 वर्ष के एक व्यक्ति ने बड़े सरकारी अस्पताल का नंबर खोजा। झूठे नंबर से "बुकिंग के लिए" ऐप की फ़ाइल आई। खाते से ₹1,93,096 निकल गए। पुलिस उसमें से ₹44,841 रोक सकी।', 'गोवा: 71 साल के एक बुज़ुर्ग ने बड़े सरकारी हॉस्पिटल का नंबर सर्च किया। नकली नंबर से "बुकिंग के लिए" ऐप की फाइल आई। अकाउंट से ₹1,93,096 निकल गए। पुलिस उसमें से ₹44,841 रोक पाई।', 'Goa: 71 saal ke ek buzurg ne bade sarkari hospital ka number search kiya. Nakli number se "booking ke liye" app ki file aayi. Account se ₹1,93,096 nikal gaye. Police usmein se ₹44,841 rok paayi.') },
      { id: 'indore-five', kind: 'police', d: '2026-08-20', src: 'Medical Dialogues', text: t('Indore: a caller to a "hospital number" from the internet paid ₹5 through a link. About 30 minutes later around ₹1.20 lakh was gone, in 6 payments.', 'इंदौर: इंटरनेट से मिले "अस्पताल के नंबर" पर फ़ोन करके एक व्यक्ति ने लिंक से ₹5 दिए। लगभग 30 मिनट बाद क़रीब ₹1.20 लाख जा चुके थे, 6 भुगतानों में।', 'इंदौर: इंटरनेट से मिले "हॉस्पिटल के नंबर" पर फोन करके किसी ने लिंक से ₹5 दिए। करीब 30 मिनट बाद लगभग ₹1.20 लाख जा चुके थे, 6 पेमेंट में।', 'Indore: internet se mile "hospital ke number" par phone karke kisi ne link se ₹5 diye. Kareeb 30 minute baad lagbhag ₹1.20 lakh ja chuke the, 6 payment mein.') },
      { id: 'kerala-police', kind: 'official', d: '2026-09-20', src: 'PTI', text: t('The Kerala police warned everybody: check a hospital number on the hospital\'s own website, and do not open app files from WhatsApp for a booking.', 'केरल पुलिस ने सबको चेताया: अस्पताल का नंबर उसी की वेबसाइट पर मिलाइए, और बुकिंग के लिए व्हाट्सऐप से आई ऐप की फ़ाइल न खोलिए।', 'केरल पुलिस ने सबको चेताया: हॉस्पिटल का नंबर उसी की वेबसाइट पर मिलाओ, और बुकिंग के लिए व्हाट्सऐप से आई ऐप की फाइल मत खोलो।', 'Kerala police ne sabko chetaya: hospital ka number usi ki website par milao, aur booking ke liye WhatsApp se aayi app ki file mat kholo.') },
    ],
  },
  {
    id: 'fake-policy', who, checked, learn: ['summary-sheet', 'premium'],
    name: t('A company without permission', 'बिना अनुमति वाली बीमा कंपनी', 'बिना लाइसेंस वाली इंश्योरेंस कंपनी', 'Bina licence wali insurance company'),
    hear: t('Full cover for only ₹999 a year!', 'पूरा बीमा, केवल ₹999 में साल भर!', 'पूरा कवर, बस ₹999 में साल भर!', 'Poora cover, bas ₹999 mein saal bhar!'),
    tell: t('First I look in the IRDAI list.', 'पहले IRDAI की सूची में देखेंगे।', 'पहले IRDAI की लिस्ट में देखेंगे।', 'Pehle IRDAI ki list mein dekhenge.'),
    steps: [
      t('An advertisement shows a very low price, a nice logo and a name that sounds like a big company.', 'विज्ञापन में बहुत कम मूल्य, सुंदर लोगो और बड़ी कंपनी जैसा नाम दिखता है।', 'ऐड में बहुत कम दाम, बढ़िया लोगो और बड़ी कंपनी जैसा नाम दिखता है।', 'Ad mein bahut kam daam, badhiya logo aur badi company jaisa naam dikhta hai.'),
      t('This company may not sell insurance at all. You get a nice paper, but when somebody is ill, nobody pays the hospital.', 'इस कंपनी को बीमा बेचने की अनुमति ही नहीं है। आपको सुंदर काग़ज़ मिलता है, पर कोई बीमार पड़े, तो अस्पताल का पैसा कोई नहीं देता।', 'इस कंपनी को इंश्योरेंस बेचने की परमिशन ही नहीं है। आपको बढ़िया पेपर मिलता है, पर कोई बीमार पड़े, तो हॉस्पिटल के पैसे कोई नहीं देता।', 'Is company ko insurance bechne ki permission hi nahi hai. Aapko badhiya paper milta hai, par koi beemar pade, toh hospital ke paise koi nahi deta.'),
      t('Look for the name in the list on the IRDAI site. Not there? Pay nothing. Is it there? Then open the company\'s own site and check your policy number.', 'IRDAI की साइट की सूची में नाम देखिए। नहीं है? कुछ न दीजिए। है? तो कंपनी की अपनी साइट खोलकर पॉलिसी नंबर मिलाइए।', 'IRDAI की साइट वाली लिस्ट में नाम देखो। नहीं है? कुछ मत दो। है? तो कंपनी की अपनी साइट खोलकर पॉलिसी नंबर मिलाओ।', 'IRDAI ki site wali list mein naam dekho. Nahi hai? Kuch mat do. Hai? Toh company ki apni site kholkar policy number milao.'),
    ],
    signs: [
      t('The price is far lower than everywhere else.', 'मूल्य बाक़ी सब जगहों से बहुत कम है।', 'दाम बाकी सब जगहों से बहुत कम है।', 'Daam baaki sab jagahon se bahut kam hai.'),
      t('The paper shows no IRDAI registration number of the company.', 'काग़ज़ पर कंपनी का IRDAI पंजीकरण नंबर नहीं है।', 'पेपर पर कंपनी का IRDAI रजिस्ट्रेशन नंबर नहीं है।', 'Paper par company ka IRDAI registration number nahi hai.'),
    ],
    safe: [
      t('Check the policy number with the company on the same day, not when somebody is in hospital.', 'पॉलिसी नंबर उसी दिन कंपनी से मिलाइए, तब नहीं जब कोई अस्पताल में हो।', 'पॉलिसी नंबर उसी दिन कंपनी से मिलाओ, तब नहीं जब कोई हॉस्पिटल में हो।', 'Policy number usi din company se milao, tab nahi jab koi hospital mein ho.'),
      t('Has a friend sent the offer? Check it in the same way. Friends can be cheated too.', 'प्रस्ताव किसी मित्र ने भेजा है? उसे भी इसी तरह जाँचिए। मित्र भी ठगे जा सकते हैं।', 'ऑफर किसी दोस्त ने भेजा है? उसे भी ऐसे ही चेक करो। दोस्त भी ठगे जा सकते हैं।', 'Offer kisi dost ne bheja hai? Use bhi aise hi check karo. Dost bhi thage ja sakte hain.'),
    ],
    cases: [
      { id: 'no-permission', kind: 'official', d: '2023-06-29', src: 'Outlook Business', text: t('IRDAI warned about a company with its own website that sold crop insurance. It had no permission to sell any insurance.', 'IRDAI ने अपनी वेबसाइट वाली एक कंपनी के बारे में चेतावनी दी, जो फ़सल बीमा बेच रही थी। उसे कोई भी बीमा बेचने की अनुमति नहीं थी।', 'IRDAI ने अपनी वेबसाइट वाली एक कंपनी के बारे में चेतावनी दी, जो फसल बीमा बेच रही थी। उसे कोई भी इंश्योरेंस बेचने की परमिशन नहीं थी।', 'IRDAI ne apni website wali ek company ke baare mein chetavni di, jo fasal bima bech rahi thi. Use koi bhi insurance bechne ki permission nahi thi.') },
      { id: 'irdai-list', kind: 'rule', d: '2026-12-25', src: 'IRDAI', url: 'https://irdai.gov.in/list-of-health-insurers', text: t('Here is the official list of health insurance companies. General insurance companies sell health cover too, and they have their own list on the same site.', 'यह स्वास्थ्य बीमा कंपनियों की सरकारी सूची है। सामान्य बीमा कंपनियाँ भी स्वास्थ्य बीमा बेचती हैं, और उसी साइट पर उनकी अलग सूची है।', 'ये हेल्थ इंश्योरेंस कंपनियों की सरकारी लिस्ट है। जनरल इंश्योरेंस कंपनियाँ भी हेल्थ कवर बेचती हैं, और उसी साइट पर उनकी अलग लिस्ट है।', 'Ye health insurance companiyon ki sarkari list hai. General insurance companiyan bhi health cover bechti hain, aur usi site par unki alag list hai.') },
      delhiVisitor,
    ],
  },
] satisfies Trick[];
