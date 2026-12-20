import type { LangCode } from "./translations";

export type CategoryId =
  | "shopping"
  | "entertainment"
  | "food"
  | "travel"
  | "money"
  | "government"
  | "learning";

export const categoryNames: Record<CategoryId, Record<LangCode, string>> = {
  shopping: {
    en: "Shopping", te: "షాపింగ్", hi: "खरीदारी", kn: "ಶಾಪಿಂಗ್", ur: "خریداری",
    ta: "ஷாப்பிங்", ml: "ഷോപ്പിംഗ്", mr: "खरेदी", bn: "কেনাকাটা", gu: "ખરીદી", pa: "ਖਰੀਦਦਾਰੀ",
  },
  entertainment: {
    en: "Entertainment", te: "వినోదం", hi: "मनोरंजन", kn: "ಮನರಂಜನೆ", ur: "تفریح",
    ta: "பொழுதுபோக்கு", ml: "വിനോദം", mr: "मनोरंजन", bn: "বিনোদন", gu: "મનોરંજન", pa: "ਮਨੋਰੰਜਨ",
  },
  food: {
    en: "Food", te: "ఆహారం", hi: "खाना", kn: "ಆಹಾರ", ur: "کھانا",
    ta: "உணவு", ml: "ഭക്ഷണം", mr: "जेवण", bn: "খাবার", gu: "ખોરાક", pa: "ਖਾਣਾ",
  },
  travel: {
    en: "Travel", te: "ప్రయాణం", hi: "यात्रा", kn: "ಪ್ರಯಾಣ", ur: "سفر",
    ta: "பயணம்", ml: "യാത്ര", mr: "प्रवास", bn: "ভ্রমণ", gu: "મુસાફરી", pa: "ਸਫ਼ਰ",
  },
  money: {
    en: "Money and Payments", te: "డబ్బు, చెల్లింపులు", hi: "पैसा और भुगतान", kn: "ಹಣ ಮತ್ತು ಪಾವತಿ", ur: "رقم اور ادائیگی",
    ta: "பணம் மற்றும் கட்டணங்கள்", ml: "പണവും പേയ്മെന്റുകളും", mr: "पैसे आणि पेमेंट", bn: "টাকা ও পেমেন্ট", gu: "પૈસા અને ચુકવણી", pa: "ਪੈਸੇ ਅਤੇ ਭੁਗਤਾਨ",
  },
  government: {
    en: "Government Services", te: "ప్రభుత్వ సేవలు", hi: "सरकारी सेवाएँ", kn: "ಸರ್ಕಾರಿ ಸೇವೆಗಳು", ur: "سرکاری خدمات",
    ta: "அரசு சேவைகள்", ml: "സർക്കാർ സേവനങ്ങൾ", mr: "सरकारी सेवा", bn: "সরকারি পরিষেবা", gu: "સરકારી સેવાઓ", pa: "ਸਰਕਾਰੀ ਸੇਵਾਵਾਂ",
  },
  learning: {
    en: "Learning", te: "నేర్చుకోవడం", hi: "सीखना", kn: "ಕಲಿಕೆ", ur: "سیکھنا",
    ta: "கற்றல்", ml: "പഠനം", mr: "शिक्षण", bn: "শেখা", gu: "શીખવું", pa: "ਸਿੱਖਣਾ",
  },
};

export const hubStrings: Record<
  LangCode,
  { title: string; search: string; open: string; back: string; none: string }
> = {
  en: { title: "My Apps", search: "Search apps and websites", open: "Open", back: "Back", none: "Nothing found" },
  te: { title: "నా యాప్‌లు", search: "యాప్‌లు, వెబ్‌సైట్‌లు వెతకండి", open: "తెరవండి", back: "వెనుకకు", none: "ఏమీ దొరకలేదు" },
  hi: { title: "मेरे ऐप", search: "ऐप और वेबसाइट खोजें", open: "खोलें", back: "वापस", none: "कुछ नहीं मिला" },
  kn: { title: "ನನ್ನ ಆ್ಯಪ್‌ಗಳು", search: "ಆ್ಯಪ್‌ಗಳು, ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಹುಡುಕಿ", open: "ತೆರೆಯಿರಿ", back: "ಹಿಂದೆ", none: "ಏನೂ ಸಿಗಲಿಲ್ಲ" },
  ur: { title: "میری ایپس", search: "ایپس اور ویب سائٹس تلاش کریں", open: "کھولیں", back: "واپس", none: "کچھ نہیں ملا" },
  ta: { title: "என் ஆப்ஸ்", search: "ஆப்ஸ், இணையதளங்களைத் தேடுங்கள்", open: "திறக்க", back: "பின்", none: "எதுவும் கிடைக்கவில்லை" },
  ml: { title: "എന്റെ ആപ്പുകൾ", search: "ആപ്പുകളും വെബ്സൈറ്റുകളും തിരയുക", open: "തുറക്കുക", back: "തിരികെ", none: "ഒന്നും കണ്ടെത്തിയില്ല" },
  mr: { title: "माझे अ‍ॅप्स", search: "अ‍ॅप्स आणि वेबसाइट्स शोधा", open: "उघडा", back: "मागे", none: "काहीही सापडले नाही" },
  bn: { title: "আমার অ্যাপ", search: "অ্যাপ ও ওয়েবসাইট খুঁজুন", open: "খুলুন", back: "পিছনে", none: "কিছু পাওয়া যায়নি" },
  gu: { title: "મારી એપ્સ", search: "એપ્સ અને વેબસાઇટ્સ શોધો", open: "ખોલો", back: "પાછળ", none: "કંઈ મળ્યું નહીં" },
  pa: { title: "ਮੇਰੀਆਂ ਐਪਾਂ", search: "ਐਪਾਂ ਅਤੇ ਵੈੱਬਸਾਈਟਾਂ ਖੋਜੋ", open: "ਖੋਲ੍ਹੋ", back: "ਪਿੱਛੇ", none: "ਕੁਝ ਨਹੀਂ ਮਿਲਿਆ" },
};

export const links: { name: string; url: string; category: CategoryId }[] = [
  { name: "Amazon India", url: "https://www.amazon.in", category: "shopping" },
  { name: "Flipkart", url: "https://www.flipkart.com", category: "shopping" },
  { name: "Myntra", url: "https://www.myntra.com", category: "shopping" },
  { name: "Meesho", url: "https://www.meesho.com", category: "shopping" },
  { name: "Croma", url: "https://www.croma.com", category: "shopping" },
  { name: "Reliance Digital", url: "https://www.reliancedigital.in", category: "shopping" },

  { name: "YouTube", url: "https://www.youtube.com", category: "entertainment" },
  { name: "Netflix", url: "https://www.netflix.com", category: "entertainment" },
  { name: "Prime Video", url: "https://www.primevideo.com", category: "entertainment" },
  { name: "JioHotstar", url: "https://www.hotstar.com", category: "entertainment" },
  { name: "Spotify", url: "https://open.spotify.com", category: "entertainment" },

  { name: "Swiggy", url: "https://www.swiggy.com", category: "food" },
  { name: "Zomato", url: "https://www.zomato.com", category: "food" },

  { name: "IRCTC (Train tickets)", url: "https://www.irctc.co.in", category: "travel" },
  { name: "MakeMyTrip", url: "https://www.makemytrip.com", category: "travel" },
  { name: "redBus", url: "https://www.redbus.in", category: "travel" },
  { name: "Google Maps", url: "https://maps.google.com", category: "travel" },

  { name: "PhonePe", url: "https://www.phonepe.com", category: "money" },
  { name: "Paytm", url: "https://paytm.com", category: "money" },
  { name: "Google Pay", url: "https://pay.google.com", category: "money" },

  { name: "DigiLocker", url: "https://www.digilocker.gov.in", category: "government" },
  { name: "UMANG", url: "https://web.umang.gov.in", category: "government" },
  { name: "Passport Seva", url: "https://www.passportindia.gov.in", category: "government" },
  { name: "India.gov.in", url: "https://www.india.gov.in", category: "government" },

  { name: "SWAYAM", url: "https://swayam.gov.in", category: "learning" },
  { name: "Khan Academy", url: "https://www.khanacademy.org", category: "learning" },
];