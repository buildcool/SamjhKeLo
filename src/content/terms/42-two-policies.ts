import type { Term } from '../../data/schema';
export default {
  id: 'two-policies', level: 3, order: 11, visual: 'twoPol', checked: '2026-12-23', sources: ['paperC', 'irdai2024'],
  name: ['Claiming from two policies', 'दो पॉलिसियों से दावा', 'दो पॉलिसी से क्लेम', 'Do policy se claim'],
  line: ['One big bill can be paid by two policies. You choose which one goes first.', 'एक बड़ा बिल दो पॉलिसियों से चुक सकता है। पहले कौन सी, यह आप चुनते हैं।', 'एक बड़ा बिल दो पॉलिसी से भर सकते हो। पहले कौन सी, ये आप चुनोगे।', 'Ek bada bill do policy se bhar sakte ho. Pehle kaun si, ye aap chunoge.'],
  story: [
    'Two brothers share the cost of a wedding. The first pays what he can. The second pays what is left. Nobody pays the same shop twice.',
    'दो भाई शादी का ख़र्च बाँटते हैं। पहला जितना दे सकता है देता है। शेष दूसरा देता है। एक दुकान को दो बार भुगतान नहीं होता।',
    'दो भाई शादी का खर्चा बाँटते हैं। पहला जितना दे सकता है देता है। बाकी दूसरा देता है। एक ही दुकान को दो बार पैसे नहीं देते।',
    'Do bhai shaadi ka kharcha baantte hain. Pehla jitna de sakta hai deta hai. Baaki doosra deta hai. Ek hi dukaan ko do baar paise nahi dete.'],
  number: [
    'The bill is ₹6 lakh. The office policy has ₹3 lakh and pays all of it. Your own ₹5 lakh policy pays the other ₹3 lakh. You pay nothing, and ₹2 lakh is still left in your policy.',
    'बिल ₹6 लाख। कार्यालय की पॉलिसी में ₹3 लाख हैं, वह पूरे देती है। आपकी ₹5 लाख की पॉलिसी शेष ₹3 लाख देती है। आप कुछ नहीं देते, और आपकी पॉलिसी में ₹2 लाख बचे हैं।',
    'बिल ₹6 लाख का। ऑफिस की पॉलिसी ₹3 लाख की है, वो पूरे दे देती है। आपकी ₹5 लाख वाली बाकी ₹3 लाख भरती है। आपकी जेब से कुछ नहीं, और पॉलिसी में अभी ₹2 लाख बचे हैं।',
    'Bill ₹6 lakh ka. Office ki policy ₹3 lakh ki hai, woh poore de deti hai. Aapki ₹5 lakh wali baaki ₹3 lakh bharti hai. Aapki jeb se kuch nahi, aur policy mein abhi ₹2 lakh bache hain.'],
  clause: { text: 'If the amount to be claimed exceeds the sum insured under a single policy, the insured person shall have the right to choose insurers from whom he/she wants to claim the balance amount.', source: 'paperC',
    said: [
      'यदि दावे की राशि एक पॉलिसी की बीमा राशि से अधिक हो, तो बीमित व्यक्ति को यह चुनने का अधिकार है कि शेष राशि का दावा किन बीमा कंपनियों से करे।',
      'अगर क्लेम का पैसा एक पॉलिसी के कवर से ज़्यादा है, तो पॉलिसी वाले को हक है कि वो खुद चुने कि बाकी पैसा कौन सी कंपनी से लेना है।',
      'Agar claim ka paisa ek policy ke cover se zyada hai, toh policy wale ko haq hai ki woh khud chune ki baaki paisa kaun si company se lena hai.'],
    plain: ['You decide the order. Paper C also lets you ask the second company for amounts the first one did not pay.', 'क्रम आप तय करते हैं। दस्तावेज़ C के अनुसार पहली कंपनी जो न दे, वह दूसरी से माँग सकते हैं।', 'किसका नंबर पहले, ये आप तय करोगे। पेपर C में तो पहली कंपनी ने जो काटा, वो भी दूसरी से मांग सकते हो।', 'Kiska number pehle, ye aap tay karoge. Paper C mein toh pehli company ne jo kaata, woh bhi doosri se maang sakte ho.'] },
  trap: [
    'The first company keeps the original bills. Without them the second one stops. Before you give the papers, ask for a set of certified copies and the "settlement letter" that shows what was paid.',
    'पहली कंपनी मूल बिल रख लेती है। उनके बिना दूसरी रुक जाती है। काग़ज़ देने से पहले प्रमाणित प्रतियाँ और "सेटलमेंट लेटर" माँगिए, जिसमें लिखा हो कि कितना चुकाया गया।',
    'पहली कंपनी असली बिल रख लेती है। उनके बिना दूसरी वाली अटक जाती है। पेपर देने से पहले मुहर वाली कॉपी, और बाद में "सेटलमेंट लेटर" मांगो, जिसमें लिखा हो कितना दिया।',
    'Pehli company asli bill rakh leti hai. Unke bina doosri wali atak jaati hai. Paper dene se pehle mohar wali copy, aur baad mein "settlement letter" maango, jismein likha ho kitna diya.'],
  ask: [
    'If I claim from my office policy first, which papers do you need from me for the balance? By how many days?',
    'यदि मैं पहले कार्यालय की पॉलिसी से दावा करूँ, तो शेष राशि के लिए आपको कौन से काग़ज़ चाहिए? कितने दिन में?',
    'पहले ऑफिस की पॉलिसी से क्लेम लूँ, तो बाकी के लिए आपको कौन से पेपर चाहिए? कितने दिन के अंदर?',
    'Pehle office ki policy se claim loon, toh baaki ke liye aapko kaun se paper chahiye? Kitne din ke andar?'],
  quiz: [
    { q: ['Bill ₹4 lakh. Office policy ₹3 lakh, own policy ₹5 lakh. Office goes first. What does your own policy pay?', 'बिल ₹4 लाख। कार्यालय की पॉलिसी ₹3 लाख, अपनी ₹5 लाख। पहले कार्यालय। आपकी पॉलिसी कितना देगी?', 'बिल ₹4 लाख। ऑफिस की पॉलिसी ₹3 लाख, अपनी ₹5 लाख। पहले ऑफिस वाली। अपनी वाली कितना देगी?', 'Bill ₹4 lakh. Office ki policy ₹3 lakh, apni ₹5 lakh. Pehle office wali. Apni wali kitna degi?'],
      a: [['₹1 lakh', '₹1 लाख', '₹1 लाख', '₹1 lakh'], ['₹4 lakh', '₹4 लाख', '₹4 लाख', '₹4 lakh'], ['₹5 lakh', '₹5 लाख', '₹5 लाख', '₹5 lakh']], right: 0,
      why: ['Only the balance after the first policy.', 'पहली पॉलिसी के बाद की शेष राशि।', 'पहली पॉलिसी के बाद जो बचा, बस वही।', 'Pehli policy ke baad jo bacha, bas wahi.'] },
    { q: ['Why use the office policy first?', 'कार्यालय की पॉलिसी पहले क्यों?', 'ऑफिस वाली पहले क्यों?', 'Office wali pehle kyun?'],
      a: [['It is the law', 'यह क़ानून है', 'ये कानून है', 'Ye kanoon hai'], ['Your own no-claim bonus may stay safe', 'आपका अपना बोनस सुरक्षित रह सकता है', 'अपनी पॉलिसी का बोनस सेफ रह सकता है', 'Apni policy ka bonus safe reh sakta hai']], right: 1,
      why: ['You choose the order. A claim can reduce the bonus in some papers.', 'क्रम आप चुनते हैं। कुछ दस्तावेज़ों में दावा करने से बोनस घटता है।', 'नंबर आप तय करते हो। कुछ पेपर में क्लेम लेने से बोनस घटता है।', 'Number aap tay karte ho. Kuch paper mein claim lene se bonus ghatta hai.'] },
  ],
} satisfies Term;
