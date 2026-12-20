import type { LangCode } from "./translations";

export type CategoryId =
  | "shopping" | "entertainment" | "food" | "travel" | "money" | "government"
  | "learning" | "social" | "health" | "jobs" | "news" | "tools";

export const categories: { id: CategoryId; icon: string; gradient: string }[] = [
  { id: "shopping", icon: "🛍️", gradient: "linear-gradient(135deg,#f472b6,#e11d48)" },
  { id: "entertainment", icon: "🎬", gradient: "linear-gradient(135deg,#a78bfa,#6d28d9)" },
  { id: "food", icon: "🍔", gradient: "linear-gradient(135deg,#fbbf24,#ea580c)" },
  { id: "travel", icon: "✈️", gradient: "linear-gradient(135deg,#38bdf8,#2563eb)" },
  { id: "money", icon: "💳", gradient: "linear-gradient(135deg,#34d399,#059669)" },
  { id: "government", icon: "🏛️", gradient: "linear-gradient(135deg,#60a5fa,#1e40af)" },
  { id: "learning", icon: "📚", gradient: "linear-gradient(135deg,#2dd4bf,#0f766e)" },
  { id: "social", icon: "💬", gradient: "linear-gradient(135deg,#f0abfc,#c026d3)" },
  { id: "health", icon: "🩺", gradient: "linear-gradient(135deg,#fb7185,#be123c)" },
  { id: "jobs", icon: "💼", gradient: "linear-gradient(135deg,#94a3b8,#334155)" },
  { id: "news", icon: "📰", gradient: "linear-gradient(135deg,#fde047,#ca8a04)" },
  { id: "tools", icon: "🧰", gradient: "linear-gradient(135deg,#22d3ee,#0e7490)" },
];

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
  social: {
    en: "Social and Chat", te: "సోషల్, చాట్", hi: "सोशल और चैट", kn: "ಸಾಮಾಜಿಕ, ಚಾಟ್", ur: "سوشل اور چیٹ",
    ta: "சமூகம், அரட்டை", ml: "സോഷ്യൽ, ചാറ്റ്", mr: "सोशल आणि चॅट", bn: "সোশ্যাল ও চ্যাট", gu: "સોશિયલ અને ચેટ", pa: "ਸੋਸ਼ਲ ਅਤੇ ਚੈਟ",
  },
  health: {
    en: "Health", te: "ఆరోగ్యం", hi: "स्वास्थ्य", kn: "ಆರೋಗ್ಯ", ur: "صحت",
    ta: "ஆரோக்கியம்", ml: "ആരോഗ്യം", mr: "आरोग्य", bn: "স্বাস্থ্য", gu: "આરોગ્ય", pa: "ਸਿਹਤ",
  },
  jobs: {
    en: "Jobs", te: "ఉద్యోగాలు", hi: "नौकरियाँ", kn: "ಉದ್ಯೋಗಗಳು", ur: "ملازمتیں",
    ta: "வேலைகள்", ml: "ജോലികൾ", mr: "नोकऱ्या", bn: "চাকরি", gu: "નોકરીઓ", pa: "ਨੌਕਰੀਆਂ",
  },
  news: {
    en: "News", te: "వార్తలు", hi: "समाचार", kn: "ಸುದ್ದಿ", ur: "خبریں",
    ta: "செய்திகள்", ml: "വാർത്തകൾ", mr: "बातम्या", bn: "খবর", gu: "સમાચાર", pa: "ਖ਼ਬਰਾਂ",
  },
  tools: {
    en: "Tools", te: "టూల్స్", hi: "टूल्स", kn: "ಟೂಲ್ಸ್", ur: "ٹولز",
    ta: "கருவிகள்", ml: "ടൂളുകൾ", mr: "साधने", bn: "টুলস", gu: "ટૂલ્સ", pa: "ਟੂਲ",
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

// Each line: [name, website address, category]. To add an app, add one line here.
const raw: [string, string, CategoryId][] = [
  // Shopping
  ["Amazon India", "amazon.in", "shopping"],
  ["Flipkart", "flipkart.com", "shopping"],
  ["Myntra", "myntra.com", "shopping"],
  ["Meesho", "meesho.com", "shopping"],
  ["Ajio", "ajio.com", "shopping"],
  ["Nykaa", "nykaa.com", "shopping"],
  ["Croma", "croma.com", "shopping"],
  ["Reliance Digital", "reliancedigital.in", "shopping"],
  ["Tata CLiQ", "tatacliq.com", "shopping"],
  ["JioMart", "jiomart.com", "shopping"],
  ["BigBasket", "bigbasket.com", "shopping"],
  ["Blinkit", "blinkit.com", "shopping"],
  ["Zepto", "zeptonow.com", "shopping"],
  ["Snapdeal", "snapdeal.com", "shopping"],
  ["FirstCry", "firstcry.com", "shopping"],
  ["Lenskart", "lenskart.com", "shopping"],
  ["Vijay Sales", "vijaysales.com", "shopping"],
  ["Decathlon", "decathlon.in", "shopping"],
  ["OLX", "olx.in", "shopping"],

  // Entertainment
  ["YouTube", "youtube.com", "entertainment"],
  ["Netflix", "netflix.com", "entertainment"],
  ["Prime Video", "primevideo.com", "entertainment"],
  ["JioHotstar", "hotstar.com", "entertainment"],
  ["SonyLIV", "sonyliv.com", "entertainment"],
  ["ZEE5", "zee5.com", "entertainment"],
  ["aha", "aha.video", "entertainment"],
  ["Sun NXT", "sunnxt.com", "entertainment"],
  ["MX Player", "mxplayer.in", "entertainment"],
  ["Spotify", "open.spotify.com", "entertainment"],
  ["JioSaavn", "jiosaavn.com", "entertainment"],
  ["Gaana", "gaana.com", "entertainment"],
  ["YouTube Music", "music.youtube.com", "entertainment"],
  ["BookMyShow", "in.bookmyshow.com", "entertainment"],
  ["Audible", "audible.in", "entertainment"],

  // Food
  ["Swiggy", "swiggy.com", "food"],
  ["Zomato", "zomato.com", "food"],
  ["EatSure", "eatsure.com", "food"],
  ["Magicpin", "magicpin.in", "food"],
  ["Dineout", "dineout.co.in", "food"],
  ["Domino's", "dominos.co.in", "food"],
  ["Pizza Hut", "pizzahut.co.in", "food"],
  ["Starbucks", "starbucks.in", "food"],
  ["Licious", "licious.in", "food"],
  ["FreshToHome", "freshtohome.com", "food"],

  // Travel
  ["IRCTC (Trains)", "irctc.co.in", "travel"],
  ["MakeMyTrip", "makemytrip.com", "travel"],
  ["Goibibo", "goibibo.com", "travel"],
  ["ixigo", "ixigo.com", "travel"],
  ["EaseMyTrip", "easemytrip.com", "travel"],
  ["Cleartrip", "cleartrip.com", "travel"],
  ["Yatra", "yatra.com", "travel"],
  ["redBus", "redbus.in", "travel"],
  ["AbhiBus", "abhibus.com", "travel"],
  ["TGSRTC (Telangana Bus)", "tgsrtc.telangana.gov.in", "travel"],
  ["KSRTC", "ksrtc.in", "travel"],
  ["Hyderabad Metro", "ltmetro.com", "travel"],
  ["Google Maps", "maps.google.com", "travel"],
  ["Ola", "olacabs.com", "travel"],
  ["Uber", "uber.com", "travel"],
  ["Rapido", "rapido.bike", "travel"],
  ["IndiGo", "goindigo.in", "travel"],
  ["Air India", "airindia.com", "travel"],
  ["Akasa Air", "akasaair.com", "travel"],
  ["SpiceJet", "spicejet.com", "travel"],
  ["OYO", "oyorooms.com", "travel"],
  ["Booking.com", "booking.com", "travel"],
  ["Agoda", "agoda.com", "travel"],
  ["Airbnb", "airbnb.co.in", "travel"],

  // Money and payments
  ["PhonePe", "phonepe.com", "money"],
  ["Paytm", "paytm.com", "money"],
  ["Google Pay", "pay.google.com", "money"],
  ["BHIM", "bhimupi.org.in", "money"],
  ["CRED", "cred.club", "money"],
  ["MobiKwik", "mobikwik.com", "money"],
  ["Freecharge", "freecharge.in", "money"],
  ["Groww", "groww.in", "money"],
  ["Zerodha", "zerodha.com", "money"],
  ["Upstox", "upstox.com", "money"],
  ["SBI", "onlinesbi.sbi", "money"],
  ["HDFC Bank", "hdfcbank.com", "money"],
  ["ICICI Bank", "icicibank.com", "money"],
  ["Axis Bank", "axisbank.com", "money"],
  ["Kotak Bank", "kotak.com", "money"],
  ["Punjab National Bank", "pnbindia.in", "money"],
  ["Bank of Baroda", "bankofbaroda.in", "money"],
  ["Canara Bank", "canarabank.com", "money"],
  ["Union Bank", "unionbankofindia.co.in", "money"],
  ["PolicyBazaar", "policybazaar.com", "money"],
  ["LIC", "licindia.in", "money"],

  // Government
  ["DigiLocker", "digilocker.gov.in", "government"],
  ["UMANG", "web.umang.gov.in", "government"],
  ["India.gov.in", "india.gov.in", "government"],
  ["MyGov", "mygov.in", "government"],
  ["Passport Seva", "passportindia.gov.in", "government"],
  ["Aadhaar (UIDAI)", "uidai.gov.in", "government"],
  ["Income Tax", "incometax.gov.in", "government"],
  ["GST Portal", "gst.gov.in", "government"],
  ["EPFO (PF)", "epfindia.gov.in", "government"],
  ["Parivahan (Vehicles, Licence)", "parivahan.gov.in", "government"],
  ["Voter Portal", "voters.eci.gov.in", "government"],
  ["Ayushman Bharat", "pmjay.gov.in", "government"],
  ["PM-KISAN", "pmkisan.gov.in", "government"],
  ["e-Shram", "eshram.gov.in", "government"],
  ["National Scholarship Portal", "scholarships.gov.in", "government"],
  ["Telangana Government", "telangana.gov.in", "government"],
  ["Andhra Pradesh Government", "ap.gov.in", "government"],
  ["Karnataka Government", "karnataka.gov.in", "government"],
  ["Tamil Nadu Government", "tn.gov.in", "government"],
  ["Kerala Government", "kerala.gov.in", "government"],
  ["Maharashtra Government", "maharashtra.gov.in", "government"],
  ["PIB (Press Information)", "pib.gov.in", "government"],

  // Learning
  ["SWAYAM", "swayam.gov.in", "learning"],
  ["NPTEL", "nptel.ac.in", "learning"],
  ["DIKSHA", "diksha.gov.in", "learning"],
  ["NCERT", "ncert.nic.in", "learning"],
  ["Khan Academy", "khanacademy.org", "learning"],
  ["Unacademy", "unacademy.com", "learning"],
  ["PhysicsWallah", "pw.live", "learning"],
  ["Vedantu", "vedantu.com", "learning"],
  ["Coursera", "coursera.org", "learning"],
  ["Udemy", "udemy.com", "learning"],
  ["Duolingo", "duolingo.com", "learning"],
  ["Google Classroom", "classroom.google.com", "learning"],
  ["Wikipedia", "wikipedia.org", "learning"],

  // Social and chat
  ["WhatsApp", "web.whatsapp.com", "social"],
  ["Instagram", "instagram.com", "social"],
  ["Facebook", "facebook.com", "social"],
  ["X (Twitter)", "x.com", "social"],
  ["Telegram", "web.telegram.org", "social"],
  ["LinkedIn", "linkedin.com", "social"],
  ["Snapchat", "snapchat.com", "social"],
  ["Pinterest", "pinterest.com", "social"],
  ["Reddit", "reddit.com", "social"],
  ["Quora", "quora.com", "social"],
  ["ShareChat", "sharechat.com", "social"],
  ["Threads", "threads.net", "social"],

  // Health
  ["Practo", "practo.com", "health"],
  ["Apollo 24|7", "apollo247.com", "health"],
  ["Tata 1mg", "1mg.com", "health"],
  ["PharmEasy", "pharmeasy.in", "health"],
  ["Netmeds", "netmeds.com", "health"],
  ["cult.fit", "cult.fit", "health"],
  ["HealthifyMe", "healthifyme.com", "health"],
  ["ABHA (Health ID)", "abha.abdm.gov.in", "health"],
  ["eSanjeevani (Free doctor)", "esanjeevani.mohfw.gov.in", "health"],
  ["CoWIN", "cowin.gov.in", "health"],

  // Jobs
  ["Naukri", "naukri.com", "jobs"],
  ["Indeed India", "in.indeed.com", "jobs"],
  ["foundit", "foundit.in", "jobs"],
  ["Apna", "apna.co", "jobs"],
  ["Internshala", "internshala.com", "jobs"],
  ["Shine", "shine.com", "jobs"],
  ["WorkIndia", "workindia.in", "jobs"],
  ["Unstop", "unstop.com", "jobs"],
  ["Glassdoor", "glassdoor.co.in", "jobs"],
  ["National Career Service", "ncs.gov.in", "jobs"],

  // News
  ["Google News", "news.google.com", "news"],
  ["The Hindu", "thehindu.com", "news"],
  ["Times of India", "timesofindia.indiatimes.com", "news"],
  ["NDTV", "ndtv.com", "news"],
  ["Hindustan Times", "hindustantimes.com", "news"],
  ["Indian Express", "indianexpress.com", "news"],
  ["Eenadu", "eenadu.net", "news"],
  ["Sakshi", "sakshi.com", "news"],
  ["Dainik Bhaskar", "bhaskar.com", "news"],
  ["Mathrubhumi", "mathrubhumi.com", "news"],
  ["Prajavani", "prajavani.net", "news"],
  ["Dinamalar", "dinamalar.com", "news"],
  ["Inshorts", "inshorts.com", "news"],

  // Tools
  ["Gmail", "mail.google.com", "tools"],
  ["Google Drive", "drive.google.com", "tools"],
  ["Google Docs", "docs.google.com", "tools"],
  ["Google Photos", "photos.google.com", "tools"],
  ["Google Translate", "translate.google.com", "tools"],
  ["Google Meet", "meet.google.com", "tools"],
  ["Google Play Store", "play.google.com", "tools"],
  ["Outlook", "outlook.com", "tools"],
  ["Zoom", "zoom.us", "tools"],
  ["Dropbox", "dropbox.com", "tools"],
  ["Canva", "canva.com", "tools"],
  ["iLovePDF", "ilovepdf.com", "tools"],
  ["Speedtest", "speedtest.net", "tools"],
  ["Truecaller", "truecaller.com", "tools"],
  ["IMD Weather", "mausam.imd.gov.in", "tools"],
  ["ChatGPT", "chatgpt.com", "tools"],
  ["Gemini", "gemini.google.com", "tools"],
  ["Claude", "claude.ai", "tools"],
];

export type AppLink = {
  name: string;
  domain: string;
  url: string;
  category: CategoryId;
};

export const links: AppLink[] = raw.map(([name, domain, category]) => ({
  name,
  domain,
  url: `https://${domain}`,
  category,
}));