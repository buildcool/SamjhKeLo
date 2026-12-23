import type { Term } from '../../data/schema';
export default {
  id: 'city-zone', level: 2, order: 13, visual: 'zone', checked: '2026-12-23', sources: ['paperB'],
  name: ['City zone', 'शहर का ज़ोन', 'शहर का ज़ोन', 'Shehar ka zone'],
  line: ['Companies divide India into zones. Your city decides your zone, and the zone changes your price.', 'कंपनियाँ भारत को ज़ोन में बाँटती हैं। आपका शहर ज़ोन तय करता है और ज़ोन से मूल्य बदलता है।', 'कंपनियाँ इंडिया को ज़ोन में बाँटती हैं। आपके शहर से ज़ोन तय होता है और ज़ोन से दाम बदलता है।', 'Companiyaan India ko zone mein baantti hain. Aapke shehar se zone tay hota hai aur zone se daam badalta hai.'],
  story: [
    'The same auto ride costs more in one city and less in another. Hospital rooms are like that too. So a company puts costly cities in one group and others in another. But each company draws its own map.',
    'ऑटो का वही सफ़र एक शहर में महँगा और दूसरे में सस्ता होता है। अस्पताल के कमरे भी ऐसे ही हैं। इसलिए कंपनी महँगे शहरों को एक समूह में और बाक़ी को दूसरे में रखती है। पर हर कंपनी अपना नक़्शा स्वयं बनाती है।',
    'वही ऑटो की सवारी एक शहर में महंगी और दूसरे में सस्ती होती है। हॉस्पिटल के रूम भी ऐसे ही हैं। इसलिए कंपनी महंगे शहरों को एक ग्रुप में डालती है और बाकी को दूसरे में। पर हर कंपनी का नक्शा अपना होता है।',
    'Wahi auto ki sawari ek shehar mein mehngi aur doosre mein sasti hoti hai. Hospital ke room bhi aise hi hain. Isliye company mehnge sheharon ko ek group mein daalti hai aur baaki ko doosre mein. Par har company ka naksha apna hota hai.'],
  number: [
    'Two real papers: Mumbai is zone 2 in paper A but zone 1 in paper B. Pune is zone 4 in paper A but zone 2 in paper B. So a friend in another city, or a friend with another company, can have a different price for the same cover.',
    'दो वास्तविक दस्तावेज़: मुंबई दस्तावेज़ A में ज़ोन 2 है, पर दस्तावेज़ B में ज़ोन 1। पुणे दस्तावेज़ A में ज़ोन 4 है, पर दस्तावेज़ B में ज़ोन 2। इसलिए दूसरे शहर या दूसरी कंपनी वाले मित्र का मूल्य उसी कवर के लिए अलग हो सकता है।',
    'दो असली पेपर: मुंबई पेपर A में ज़ोन 2 है, पर पेपर B में ज़ोन 1। पुणे पेपर A में ज़ोन 4 है, पर पेपर B में ज़ोन 2। तो दूसरे शहर वाले या दूसरी कंपनी वाले दोस्त का दाम उसी कवर के लिए अलग हो सकता है।',
    'Do asli paper: Mumbai paper A mein zone 2 hai, par paper B mein zone 1. Pune paper A mein zone 4 hai, par paper B mein zone 2. Toh doosre shehar wale ya doosri company wale dost ka daam usi cover ke liye alag ho sakta hai.'],
  clause: { text: 'For the purpose of calculating premium, the country has been divided into the following 4 zones. Your premium depends upon your residential city. Please inform us immediately in case of change in your city.', source: 'paperA',
    said: [
      'प्रीमियम की गणना के लिए देश को आगे लिखे 4 ज़ोन में बाँटा गया है। आपका प्रीमियम आपके निवास के शहर पर निर्भर है। शहर बदलने पर कृपया हमें तुरंत सूचित करें।',
      'प्रीमियम निकालने के लिए देश को इन 4 ज़ोन में बाँटा गया है। आपका प्रीमियम इस पर है कि आप किस शहर में रहते हैं। शहर बदलें, तो हमें फौरन बताएँ।',
      'Premium nikaalne ke liye desh ko in 4 zone mein baanta gaya hai. Aapka premium is par hai ki aap kis shehar mein rehte hain. Shehar badlein, toh humein fauran batayein.'],
    plain: ['Your home city sets the price. If you move, you must tell the company.', 'आपके रहने का शहर मूल्य तय करता है। शहर बदलने पर कंपनी को बताना होगा।', 'जिस शहर में रहते हो, उससे दाम तय होता है। शहर बदला, तो कंपनी को बताना पड़ेगा।', 'Jis shehar mein rehte ho, usse daam tay hota hai. Shehar badla, toh company ko batana padega.'] },
  trap: [
    'Some people give a village address to get a lower price while they live in a big city. Later the hospital papers show the real city and the claim gets stuck. Give the true address, and ask one more thing: if I get treated in a costlier city, will anything be cut?',
    'कुछ लोग बड़े शहर में रहते हुए कम मूल्य के लिए गाँव का पता देते हैं। बाद में अस्पताल के काग़ज़ों से असली शहर पता चलता है और दावा अटक जाता है। सही पता दीजिए, और एक बात और पूछिए: महँगे शहर में इलाज कराऊँ तो क्या कुछ कटेगा?',
    'कुछ लोग रहते बड़े शहर में हैं और सस्ते दाम के लिए गाँव का पता दे देते हैं। बाद में हॉस्पिटल के पेपर से असली शहर पता चलता है और क्लेम फंस जाता है। सही पता दो, और एक चीज़ और पूछो: महंगे शहर में इलाज कराया, तो कुछ कटेगा क्या?',
    'Kuch log rehte bade shehar mein hain aur saste daam ke liye gaon ka pata de dete hain. Baad mein hospital ke paper se asli shehar pata chalta hai aur claim phans jaata hai. Sahi pata do, aur ek cheez aur poochho: mehnge shehar mein ilaaj karaya, toh kuch katega kya?'],
  ask: [
    'Which zone is my city in? If I go to a hospital in a higher zone, do I pay a share? What do I do if I move to another city?',
    'मेरा शहर किस ज़ोन में है? ऊँचे ज़ोन के अस्पताल में जाऊँ तो क्या मुझे हिस्सा देना होगा? शहर बदलने पर क्या करना है?',
    'मेरा शहर किस ज़ोन में है? महंगे ज़ोन के हॉस्पिटल में गया, तो मुझे कुछ भरना पड़ेगा क्या? शहर बदला, तो क्या करना है?',
    'Mera shehar kis zone mein hai? Mehnge zone ke hospital mein gaya, toh mujhe kuch bharna padega kya? Shehar badla, toh kya karna hai?'],
  quiz: [
    { q: ['You moved from your home town to Mumbai for work. What should you do?', 'आप काम के लिए अपने नगर से मुंबई आ गए। क्या करना चाहिए?', 'आप काम के लिए अपने शहर से मुंबई आ गए। क्या करना चाहिए?', 'Aap kaam ke liye apne shehar se Mumbai aa gaye. Kya karna chahiye?'],
      a: [['Nothing, it does not matter', 'कुछ नहीं, अंतर नहीं पड़ता', 'कुछ नहीं, क्या फर्क पड़ता है', 'Kuch nahi, kya fark padta hai'], ['Tell the company your new city', 'कंपनी को नया शहर बताना चाहिए', 'कंपनी को नया शहर बता दो', 'Company ko naya shehar bata do'], ['Cancel the policy', 'पॉलिसी रद्द करनी चाहिए', 'पॉलिसी कैंसिल कर दो', 'Policy cancel kar do']], right: 1,
      why: ['The policy asks for it, and it avoids trouble in a claim.', 'पॉलिसी में यह माँगा गया है और दावे में परेशानी नहीं होती।', 'पॉलिसी में ये लिखा है, और क्लेम में झंझट नहीं होता।', 'Policy mein ye likha hai, aur claim mein jhanjhat nahi hota.'] },
    { q: ['Is the zone of a city the same in every company?', 'क्या एक शहर का ज़ोन हर कंपनी में समान होता है?', 'एक शहर का ज़ोन हर कंपनी में एक जैसा होता है क्या?', 'Ek shehar ka zone har company mein ek jaisa hota hai kya?'],
      a: [['Yes', 'हाँ', 'हाँ', 'Haan'], ['No, each company makes its own list', 'नहीं, हर कंपनी अपनी सूची बनाती है', 'नहीं, हर कंपनी अपनी लिस्ट बनाती है', 'Nahi, har company apni list banati hai']], right: 1,
      why: ['Pune was zone 4 in one paper and zone 2 in the other.', 'पुणे एक दस्तावेज़ में ज़ोन 4 था और दूसरे में ज़ोन 2।', 'पुणे एक पेपर में ज़ोन 4 था और दूसरे में ज़ोन 2।', 'Pune ek paper mein zone 4 tha aur doosre mein zone 2.'] },
  ],
} satisfies Term;
