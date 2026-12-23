import type { Term } from '../../data/schema';
export default {
  id: 'reimbursement', level: 1, order: 6, visual: 'papers', checked: '2026-12-22',
  name: ['Reimbursement', 'प्रतिपूर्ति (रीइंबर्समेंट)', 'रीइंबर्समेंट', 'Reimbursement'],
  line: ['You pay the hospital first. Then you send the papers, and the company returns the covered money.', 'पहले आप अस्पताल को भुगतान करते हैं। फिर काग़ज़ भेजते हैं और कंपनी मान्य राशि लौटाती है।', 'पहले आप हॉस्पिटल को पैसे देते हैं। फिर पेपर भेजते हैं, और कंपनी जितना कवर है उतना वापस देती है।', 'Pehle aap hospital ko paise dete hain. Phir paper bhejte hain, aur company jitna cover hai utna wapas deti hai.'],
  story: [
    'You travel for office work and pay for the ticket yourself. Later you give the bill to accounts, and the money comes to your bank. No bill, no money. Reimbursement is the same.',
    'आप कार्यालय के काम से यात्रा करते हैं और टिकट के पैसे स्वयं देते हैं। बाद में बिल देने पर पैसे बैंक में आते हैं। बिल नहीं, तो पैसे नहीं। प्रतिपूर्ति भी ऐसी ही है।',
    'ऑफिस के काम से गए और टिकट अपने पैसे से ली। बाद में अकाउंट्स को बिल दिया, तो पैसा बैंक में आ गया। बिल नहीं, तो पैसा नहीं। रीइंबर्समेंट भी यही है।',
    'Office ke kaam se gaye aur ticket apne paise se li. Baad mein accounts ko bill diya, toh paisa bank mein aa gaya. Bill nahi, toh paisa nahi. Reimbursement bhi yahi hai.'],
  number: [
    'Keep 5 things: the discharge summary, the final bill with details, the payment receipts, the prescriptions with reports, and your bank details with ID. In one real policy, the company must settle or reject the claim within 15 days after you submit it.',
    '5 चीज़ें रखिए: डिस्चार्ज सारांश, विवरण सहित अंतिम बिल, भुगतान की रसीदें, पर्चे और रिपोर्ट, तथा पहचान पत्र सहित बैंक विवरण। एक वास्तविक पॉलिसी में दावा जमा होने के 15 दिनों में कंपनी को निर्णय देना होता है।',
    '5 चीज़ें संभालकर रखिए: डिस्चार्ज समरी, डिटेल वाला फाइनल बिल, पेमेंट की रसीद, पर्चे और रिपोर्ट, और ID के साथ बैंक डिटेल। एक असली पॉलिसी में क्लेम जमा होने के 15 दिन के अंदर कंपनी को फैसला देना होता है।',
    '5 cheezein sambhalkar rakhiye: discharge summary, detail wala final bill, payment ki raseed, parche aur report, aur ID ke saath bank detail. Ek asli policy mein claim jama hone ke 15 din ke andar company ko faisla dena hota hai.'],
  clause: { text: 'The Company shall settle or reject a claim, as the case may be, within 15 days from the claim submission date.', source: 'paperB',
    said: [
      'कंपनी दावा जमा होने की तारीख़ से 15 दिनों के भीतर, जैसी स्थिति हो, दावे का भुगतान करेगी या उसे अस्वीकार करेगी।',
      'क्लेम जमा होने की तारीख से 15 दिन के अंदर कंपनी या तो क्लेम का पैसा देगी या क्लेम रिजेक्ट करेगी, जैसा भी केस हो।',
      'Claim jama hone ki tareekh se 15 din ke andar company ya toh claim ka paisa degi ya claim reject karegi, jaisa bhi case ho.'],
    plain: ['Once all papers are in, the clock runs for the company.', 'सभी काग़ज़ जमा होते ही कंपनी की समय सीमा शुरू हो जाती है।', 'सारे पेपर जमा होते ही कंपनी की घड़ी चालू हो जाती है।', 'Saare paper jama hote hi company ki ghadi chaalu ho jaati hai.'] },
  trap: [
    'Every policy has a last day to inform the company and to send the papers. A late or missing original paper is a common way to lose time and money.',
    'हर पॉलिसी में कंपनी को सूचना देने और काग़ज़ भेजने की अंतिम तिथि होती है। देर या किसी मूल काग़ज़ के न होने से समय और पैसा दोनों जा सकते हैं।',
    'हर पॉलिसी में कंपनी को बताने और पेपर भेजने की लास्ट डेट होती है। लेट हुए या कोई ओरिजिनल पेपर गुम हुआ, तो टाइम और पैसा दोनों अटक सकते हैं।',
    'Har policy mein company ko batane aur paper bhejne ki last date hoti hai. Late hue ya koi original paper gum hua, toh time aur paisa dono atak sakte hain.'],
  ask: [
    'In how many hours must I inform you, and in how many days must I send the papers?',
    'मुझे कितने घंटों में सूचना देनी है और कितने दिनों में काग़ज़ भेजने हैं?',
    'मुझे कितने घंटे में बताना है और कितने दिन में पेपर भेजने हैं?',
    'Mujhe kitne ghante mein batana hai aur kitne din mein paper bhejne hain?'],
  quiz: [
    { q: ['You are going home from a hospital where you paid yourself. What must you take first?', 'जिस अस्पताल में आपने स्वयं भुगतान किया, वहाँ से घर जाते समय सबसे पहले क्या लेना चाहिए?', 'जिस हॉस्पिटल में आपने खुद पैसे दिए, वहाँ से घर जाते टाइम सबसे पहले क्या लेना है?', 'Jis hospital mein aapne khud paise diye, wahan se ghar jaate time sabse pehle kya lena hai?'],
      a: [['Only the medicines', 'केवल दवाएँ', 'बस दवाई', 'Bas dawai'], ['Discharge summary, detailed final bill and receipts', 'डिस्चार्ज सारांश, विस्तृत अंतिम बिल और रसीदें', 'डिस्चार्ज समरी, डिटेल वाला फाइनल बिल और रसीदें', 'Discharge summary, detail wala final bill aur raseedein'], ['A photo of the hospital', 'अस्पताल की फ़ोटो', 'हॉस्पिटल की फोटो', 'Hospital ki photo']], right: 1,
      why: ['It is much harder to get these papers after you leave.', 'जाने के बाद ये काग़ज़ लेना बहुत कठिन होता है।', 'निकलने के बाद ये पेपर लेना बहुत मुश्किल होता है।', 'Nikalne ke baad ye paper lena bahut mushkil hota hai.'] },
    { q: ['Which one is easier on your savings at the time of illness?', 'बीमारी के समय आपकी बचत के लिए कौन सा तरीका सरल है?', 'बीमारी के टाइम आपकी सेविंग के लिए कौन सा तरीका आसान है?', 'Bimari ke time aapki saving ke liye kaunsa tareeka aasaan hai?'],
      a: [['Cashless', 'कैशलेस', 'कैशलेस', 'Cashless'], ['Reimbursement', 'प्रतिपूर्ति', 'रीइंबर्समेंट', 'Reimbursement']], right: 0,
      why: ['In cashless you do not arrange the full bill first. Reimbursement is your backup when cashless is not possible.', 'कैशलेस में पहले पूरा बिल नहीं जुटाना पड़ता। कैशलेस संभव न हो, तब प्रतिपूर्ति काम आती है।', 'कैशलेस में पहले पूरा पैसा अरेंज नहीं करना पड़ता। कैशलेस न हो पाए, तब रीइंबर्समेंट काम आता है।', 'Cashless mein pehle poora paisa arrange nahi karna padta. Cashless na ho paaye, tab reimbursement kaam aata hai.'] },
  ],
} satisfies Term;
