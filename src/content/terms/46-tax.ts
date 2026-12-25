import type { Term } from '../../data/schema';
export default {
  id: 'tax', level: 3, order: 15, visual: 'tax', checked: '2026-12-23', sources: ['tax126'],
  name: ['Tax: 80D and GST', 'कर: 80D और GST', 'टैक्स: 80D और GST', 'Tax: 80D aur GST'],
  line: ['The premium can lower your income tax in the old tax system. And family policies now have no GST.', 'पुरानी कर व्यवस्था में प्रीमियम आपका आयकर घटा सकता है। और पारिवारिक पॉलिसियों पर अब GST नहीं है।', 'पुराने टैक्स सिस्टम में प्रीमियम से इनकम टैक्स कम हो सकता है। और फैमिली पॉलिसी पर अब GST नहीं है।', 'Purane tax system mein premium se income tax kam ho sakta hai. Aur family policy par ab GST nahi hai.'],
  story: [
    'The shop gives you a coupon for buying rice you needed anyway. Nice. But nobody buys 100 kilos of rice for a coupon. Buy the policy for the hospital. The tax help is the coupon.',
    'आपको चावल वैसे भी चाहिए थे, दुकान ने कूपन दे दिया। अच्छा है। पर कूपन के लिए कोई 100 किलो चावल नहीं ख़रीदता। पॉलिसी अस्पताल के लिए लीजिए। कर छूट वह कूपन है।',
    'चावल तो वैसे भी लेने थे, दुकान वाले ने कूपन दे दिया। बढ़िया। पर कूपन के लिए कोई 100 किलो चावल नहीं लेता। पॉलिसी हॉस्पिटल के लिए लो। टैक्स की छूट वो कूपन है।',
    'Chawal toh waise bhi lene the, dukaan wale ne coupon de diya. Badhiya. Par coupon ke liye koi 100 kilo chawal nahi leta. Policy hospital ke liye lo. Tax ki chhoot woh coupon hai.'],
  number: [
    'You pay ₹20,000 for your family and ₹40,000 for parents above 60. ₹60,000 is taken off your income before tax. If your tax rate is 20%, that saves about ₹12,000.',
    'आप परिवार के लिए ₹20,000 और 60 से बड़े माता-पिता के लिए ₹40,000 देते हैं। कर से पहले आय में से ₹60,000 घटते हैं। कर दर 20% हो, तो लगभग ₹12,000 की बचत।',
    'आप फैमिली का ₹20,000 और 60 से ऊपर के मम्मी-पापा का ₹40,000 भरते हो। टैक्स लगने से पहले इनकम में से ₹60,000 घट जाते हैं। टैक्स रेट 20% है, तो करीब ₹12,000 बचे।',
    'Aap family ka ₹20,000 aur 60 se upar ke mummy-papa ka ₹40,000 bharte ho. Tax lagne se pehle income mein se ₹60,000 ghat jaate hain. Tax rate 20% hai, toh kareeb ₹12,000 bache.'],
  clause: { text: 'The policies covered under the exemption recommended on health insurance are all individual health insurance policies including family floater plans and senior citizen policies and the reinsurance services thereof.', source: 'gst2025',
    said: [
      'स्वास्थ्य बीमा पर अनुशंसित छूट में सभी व्यक्तिगत स्वास्थ्य बीमा पॉलिसियाँ शामिल हैं, जिनमें फ़ैमिली फ़्लोटर योजनाएँ और वरिष्ठ नागरिक पॉलिसियाँ भी हैं, और उनकी पुनर्बीमा सेवाएँ भी।',
      'हेल्थ इंश्योरेंस पर जो छूट बताई गई है, उसमें अपने लिए ली गई सारी हेल्थ पॉलिसी आती हैं, फैमिली फ्लोटर और सीनियर सिटीज़न वाली भी, और उनका रीइंश्योरेंस भी।',
      'Health insurance par jo chhoot batayi gayi hai, usmein apne liye li gayi saari health policy aati hain, family floater aur senior citizen wali bhi, aur unka reinsurance bhi.'],
    plain: ['Since 22 September 2025 there is no GST on a policy you buy for yourself or your family. Office (group) policies are not in this list.', '22 सितंबर 2025 से अपने या परिवार के लिए ली गई पॉलिसी पर GST नहीं है। कार्यालय (समूह) पॉलिसियाँ इस सूची में नहीं हैं।', '22 सितंबर 2025 से अपने या फैमिली के लिए ली गई पॉलिसी पर GST नहीं है। ऑफिस (ग्रुप) वाली पॉलिसी इस लिस्ट में नहीं है।', '22 September 2025 se apne ya family ke liye li gayi policy par GST nahi hai. Office (group) wali policy is list mein nahi hai.'] },
  trap: [
    'Two common mistakes: paying the premium in cash gives no tax help, and the new tax system usually does not give this help at all. In the new tax law the old "80D" is section 126. Money for a health check-up counts too, up to ₹5,000 a year inside the same limit, even if you pay it in cash. Ask a tax person about your own case.',
    'दो आम भूलें: नक़द प्रीमियम पर कर छूट नहीं मिलती, और नई कर व्यवस्था में प्रायः यह छूट है ही नहीं। नए आयकर क़ानून में पुरानी "80D" धारा 126 है। स्वास्थ्य जाँच का ख़र्च भी गिना जाता है, उसी सीमा के भीतर वर्ष में ₹5,000 तक, नक़द दिया हो तब भी। अपने मामले में कर सलाहकार से पूछिए।',
    'दो आम गलतियाँ: कैश में प्रीमियम भरा, तो टैक्स की छूट नहीं। और नए टैक्स सिस्टम में ये छूट आमतौर पर मिलती ही नहीं। नए इनकम टैक्स कानून में पुरानी "80D" अब धारा 126 है। हेल्थ चेक-अप का खर्चा भी गिना जाता है, उसी लिमिट के अंदर साल में ₹5,000 तक, कैश में दिया हो तब भी। अपने केस के लिए टैक्स वाले से पूछो।',
    'Do aam galtiyan: cash mein premium bhara, toh tax ki chhoot nahi. Aur naye tax system mein ye chhoot aam taur par milti hi nahi. Naye income tax kanoon mein purani "80D" ab section 126 hai. Health check-up ka kharcha bhi gina jaata hai, usi limit ke andar saal mein ₹5,000 tak, cash mein diya ho tab bhi. Apne case ke liye tax wale se poochho.'],
  ask: [
    'Is GST zero on this policy? Will you give me a tax certificate for the premium? If I pay for 3 years together, how is it shown for each year?',
    'क्या इस पॉलिसी पर GST शून्य है? क्या प्रीमियम का कर प्रमाणपत्र मिलेगा? 3 वर्ष का भुगतान एक साथ करूँ, तो हर वर्ष का कैसे दिखेगा?',
    'इस पॉलिसी पर GST ज़ीरो है ना? प्रीमियम का टैक्स सर्टिफिकेट मिलेगा? 3 साल का एक साथ भरूँ, तो हर साल का कैसे दिखेगा?',
    'Is policy par GST zero hai na? Premium ka tax certificate milega? 3 saal ka ek saath bharoon, toh har saal ka kaise dikhega?'],
  quiz: [
    { q: ['You pay ₹30,000 for yourself (age 35). How much counts for tax help in the old system?', 'आप अपने लिए (आयु 35) ₹30,000 देते हैं। पुरानी व्यवस्था में कितनी राशि पर छूट है?', 'अपने लिए (उम्र 35) ₹30,000 भरे। पुराने सिस्टम में कितने पर छूट मिलेगी?', 'Apne liye (umar 35) ₹30,000 bhare. Purane system mein kitne par chhoot milegi?'],
      a: [['₹30,000', '₹30,000', '₹30,000', '₹30,000'], ['₹25,000', '₹25,000', '₹25,000', '₹25,000'], ['₹50,000', '₹50,000', '₹50,000', '₹50,000']], right: 1,
      why: ['The line for people below 60 is ₹25,000.', '60 से कम आयु वालों की सीमा ₹25,000 है।', '60 से कम उम्र वालों की लिमिट ₹25,000 है।', '60 se kam umar walon ki limit ₹25,000 hai.'] },
    { q: ['Which policy has no GST now?', 'अब किस पॉलिसी पर GST नहीं है?', 'अब किस पॉलिसी पर GST नहीं लगता?', 'Ab kis policy par GST nahi lagta?'],
      a: [['A family policy you buy', 'आपकी ख़रीदी पारिवारिक पॉलिसी', 'आपकी ली हुई फैमिली पॉलिसी', 'Aapki li hui family policy'], ['An office group policy', 'कार्यालय की समूह पॉलिसी', 'ऑफिस की ग्रुप पॉलिसी', 'Office ki group policy']], right: 0,
      why: ['The exemption is for individual and family policies.', 'छूट व्यक्तिगत और पारिवारिक पॉलिसियों के लिए है।', 'छूट अपनी और फैमिली वाली पॉलिसी के लिए है।', 'Chhoot apni aur family wali policy ke liye hai.'] },
  ],
} satisfies Term;
