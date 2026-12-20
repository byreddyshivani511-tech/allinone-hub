export type LangCode =
  | "en" | "te" | "hi" | "kn" | "ur"
  | "ta" | "ml" | "mr" | "bn" | "gu" | "pa";

export const languages: {
  code: LangCode;
  native: string;
  dir: "ltr" | "rtl";
}[] = [
  { code: "en", native: "English", dir: "ltr" },
  { code: "te", native: "తెలుగు", dir: "ltr" },
  { code: "hi", native: "हिन्दी", dir: "ltr" },
  { code: "kn", native: "ಕನ್ನಡ", dir: "ltr" },
  { code: "ur", native: "اردو", dir: "rtl" },
  { code: "ta", native: "தமிழ்", dir: "ltr" },
  { code: "ml", native: "മലയാളം", dir: "ltr" },
  { code: "mr", native: "मराठी", dir: "ltr" },
  { code: "bn", native: "বাংলা", dir: "ltr" },
  { code: "gu", native: "ગુજરાતી", dir: "ltr" },
  { code: "pa", native: "ਪੰਜਾਬੀ", dir: "ltr" },
];

export const strings: Record<
  LangCode,
  {
    title: string;
    tagline: string;
    chooseLanguage: string;
    ask: string;
    compare: string;
    myApps: string;
    help: string;
    comingSoon: string;
  }
> = {
  en: {
    title: "All-in-One Hub",
    tagline: "All apps and websites in one place",
    chooseLanguage: "Choose language",
    ask: "Ask",
    compare: "Compare",
    myApps: "My Apps",
    help: "Help",
    comingSoon: "Coming soon",
  },
  te: {
    title: "ఆల్-ఇన్-వన్ హబ్",
    tagline: "అన్ని యాప్‌లు, వెబ్‌సైట్‌లు ఒకే చోట",
    chooseLanguage: "భాష ఎంచుకోండి",
    ask: "అడగండి",
    compare: "పోల్చండి",
    myApps: "నా యాప్‌లు",
    help: "సహాయం",
    comingSoon: "త్వరలో వస్తుంది",
  },
  hi: {
    title: "ऑल-इन-वन हब",
    tagline: "सभी ऐप और वेबसाइट एक ही जगह",
    chooseLanguage: "भाषा चुनें",
    ask: "पूछें",
    compare: "तुलना करें",
    myApps: "मेरे ऐप",
    help: "मदद",
    comingSoon: "जल्द आ रहा है",
  },
  kn: {
    title: "ಆಲ್-ಇನ್-ಒನ್ ಹಬ್",
    tagline: "ಎಲ್ಲಾ ಆ್ಯಪ್‌ಗಳು ಮತ್ತು ವೆಬ್‌ಸೈಟ್‌ಗಳು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ",
    chooseLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    ask: "ಕೇಳಿ",
    compare: "ಹೋಲಿಸಿ",
    myApps: "ನನ್ನ ಆ್ಯಪ್‌ಗಳು",
    help: "ಸಹಾಯ",
    comingSoon: "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ",
  },
  ur: {
    title: "آل اِن ون حب",
    tagline: "تمام ایپس اور ویب سائٹس ایک ہی جگہ",
    chooseLanguage: "زبان منتخب کریں",
    ask: "پوچھیں",
    compare: "موازنہ کریں",
    myApps: "میری ایپس",
    help: "مدد",
    comingSoon: "جلد آ رہا ہے",
  },
  ta: {
    title: "ஆல்-இன்-ஒன் ஹப்",
    tagline: "அனைத்து ஆப்ஸ் மற்றும் இணையதளங்கள் ஒரே இடத்தில்",
    chooseLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
    ask: "கேளுங்கள்",
    compare: "ஒப்பிடுங்கள்",
    myApps: "என் ஆப்ஸ்",
    help: "உதவி",
    comingSoon: "விரைவில் வருகிறது",
  },
  ml: {
    title: "ഓൾ-ഇൻ-വൺ ഹബ്",
    tagline: "എല്ലാ ആപ്പുകളും വെബ്സൈറ്റുകളും ഒരിടത്ത്",
    chooseLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക",
    ask: "ചോദിക്കൂ",
    compare: "താരതമ്യം ചെയ്യുക",
    myApps: "എന്റെ ആപ്പുകൾ",
    help: "സഹായം",
    comingSoon: "ഉടൻ വരുന്നു",
  },
  mr: {
    title: "ऑल-इन-वन हब",
    tagline: "सर्व अ‍ॅप्स आणि वेबसाइट्स एकाच ठिकाणी",
    chooseLanguage: "भाषा निवडा",
    ask: "विचारा",
    compare: "तुलना करा",
    myApps: "माझे अ‍ॅप्स",
    help: "मदत",
    comingSoon: "लवकरच येत आहे",
  },
  bn: {
    title: "অল-ইন-ওয়ান হাব",
    tagline: "সব অ্যাপ ও ওয়েবসাইট এক জায়গায়",
    chooseLanguage: "ভাষা বেছে নিন",
    ask: "জিজ্ঞাসা করুন",
    compare: "তুলনা করুন",
    myApps: "আমার অ্যাপ",
    help: "সাহায্য",
    comingSoon: "শীঘ্রই আসছে",
  },
  gu: {
    title: "ઓલ-ઇન-વન હબ",
    tagline: "બધી એપ્સ અને વેબસાઇટ્સ એક જ જગ્યાએ",
    chooseLanguage: "ભાષા પસંદ કરો",
    ask: "પૂછો",
    compare: "સરખામણી કરો",
    myApps: "મારી એપ્સ",
    help: "મદદ",
    comingSoon: "જલ્દી આવી રહ્યું છે",
  },
  pa: {
    title: "ਆਲ-ਇਨ-ਵਨ ਹੱਬ",
    tagline: "ਸਾਰੀਆਂ ਐਪਾਂ ਅਤੇ ਵੈੱਬਸਾਈਟਾਂ ਇੱਕ ਥਾਂ 'ਤੇ",
    chooseLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",
    ask: "ਪੁੱਛੋ",
    compare: "ਤੁਲਨਾ ਕਰੋ",
    myApps: "ਮੇਰੀਆਂ ਐਪਾਂ",
    help: "ਮਦਦ",
    comingSoon: "ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ",
  },
};