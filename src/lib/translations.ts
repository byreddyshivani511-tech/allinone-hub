export type LangCode = "en" | "te" | "hi" | "kn" | "ur";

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
};