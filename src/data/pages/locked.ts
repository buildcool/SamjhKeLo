import type { T4 } from '../schema';
const t = (...x: [string, string, string, string]): T4 => x;
export const LOCKED = {
  h: t('Real policies', 'वास्तविक पॉलिसी', 'असली पॉलिसी', 'Asli policy'),
  sub: t('Real policies in plain words: weak points, claim records, compare, and help for your city.', 'सरल शब्दों में वास्तविक पॉलिसी: कमज़ोर बातें, दावों का रिकॉर्ड, तुलना, और आपके शहर की मदद।', 'असली पॉलिसी आसान भाषा में: कमज़ोर बातें, क्लेम रिकॉर्ड, तुलना, और आपके शहर की हेल्प।', 'Asli policy aasaan bhasha mein: kamzor baatein, claim record, tulna, aur aapke shehar ki help.'),
  lifeH: t('Real term plans', 'वास्तविक टर्म प्लान', 'असली टर्म प्लान', 'Asli term plan'),
  lifeSub: t('Real term life plans in plain words: weak points, what they pay in 6 situations, prices and claim records.', 'सरल शब्दों में वास्तविक टर्म प्लान: कमज़ोर बातें, 6 स्थितियों में क्या मिलता है, मूल्य और दावों का रिकॉर्ड।', 'आसान शब्दों में असली टर्म प्लान: कमज़ोर बातें, 6 हालात में क्या मिलता है, प्राइस और क्लेम का रिकॉर्ड।', 'Aasaan shabdon mein asli term plan: kamzor baatein, 6 haalaat mein kya milta hai, price aur claim ka record.'),
  why: t('This part is locked. A lawyer has not checked it yet, so only invited people can open it.', 'यह भाग बंद है। अभी वकील ने इसे नहीं जाँचा है, इसलिए केवल आमंत्रित लोग इसे खोल सकते हैं।', 'ये हिस्सा लॉक है। अभी वकील ने चेक नहीं किया है, इसलिए सिर्फ बुलाए गए लोग खोल सकते हैं।', 'Ye hissa lock hai. Abhi vakeel ne check nahi kiya hai, isliye sirf bulaye gaye log khol sakte hain.'),
  user: t('Username', 'यूज़रनेम', 'यूज़रनेम', 'Username'), pass: t('Password', 'पासवर्ड', 'पासवर्ड', 'Password'), show: t('Show password', 'पासवर्ड दिखाएँ', 'पासवर्ड दिखाओ', 'Password dikhao'),
  keep: t('Keep it open on this phone', 'इस फ़ोन में खुला रखें', 'इस फोन में खुला रखो', 'Is phone mein khula rakho'),
  open: t('Open', 'खोलें', 'खोलो', 'Kholo'), busy: t('Opening. This can take a few seconds.', 'खुल रहा है। कुछ सेकंड लग सकते हैं।', 'खुल रहा है। कुछ सेकंड लगेंगे।', 'Khul raha hai. Kuch second lagenge.'),
  bad: t('The username or password is not right. Check the spelling of each word.', 'यूज़रनेम या पासवर्ड सही नहीं है। हर शब्द की वर्तनी जाँचिए।', 'यूज़रनेम या पासवर्ड गलत है। हर शब्द की स्पेलिंग चेक करो।', 'Username ya password galat hai. Har shabd ki spelling check karo.'),
  net: t('The locked file did not load. Check your internet and try again.', 'बंद फ़ाइल नहीं आई। इंटरनेट जाँचकर फिर कोशिश कीजिए।', 'लॉक वाली फाइल नहीं आई। इंटरनेट चेक करके फिर ट्राई करो।', 'Lock wali file nahi aayi. Internet check karke phir try karo.'),
  old: t('This browser is too old to open the lock. Please update it.', 'यह ब्राउज़र ताला खोलने के लिए बहुत पुराना है। कृपया इसे अपडेट कीजिए।', 'ये ब्राउज़र बहुत पुराना है, लॉक नहीं खुलेगा। इसे अपडेट करो।', 'Ye browser bahut purana hai, lock nahi khulega. Ise update karo.'),
  phone: t('It opens on your phone. Your password is not sent anywhere.', 'यह आपके फ़ोन में ही खुलता है। पासवर्ड कहीं नहीं भेजा जाता।', 'ये आपके फोन में ही खुलता है। पासवर्ड कहीं नहीं जाता।', 'Ye aapke phone mein hi khulta hai. Password kahin nahi jaata.'),
  shut: t('Lock again', 'फिर से बंद करें', 'फिर से लॉक करो', 'Phir se lock karo'), made: t('Made on', 'बनने की तारीख़', 'बनने की तारीख', 'Banne ki date'),
};
