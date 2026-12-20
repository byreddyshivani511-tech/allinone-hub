import { categories, categoryNames, links, type CategoryId } from "./links";
import { extraRaw, type ExtraCategoryId } from "./extraApps";
import type { LangCode } from "./translations";

export type AnyCategoryId = CategoryId | ExtraCategoryId;

export type CatalogApp = {
  name: string;
  domain: string;
  url: string;
  category: AnyCategoryId;
};

export const allCategories: { id: AnyCategoryId; icon: string; gradient: string }[] = [
  ...categories,
  { id: "hospitals", icon: "🏥", gradient: "linear-gradient(135deg,#f87171,#991b1b)" },
  { id: "restaurants", icon: "🍽️", gradient: "linear-gradient(135deg,#fb923c,#9a3412)" },
  { id: "hotels", icon: "🏨", gradient: "linear-gradient(135deg,#818cf8,#3730a3)" },
  { id: "nearme", icon: "📍", gradient: "linear-gradient(135deg,#4ade80,#166534)" },
  { id: "local", icon: "🔧", gradient: "linear-gradient(135deg,#fcd34d,#b45309)" },
  { id: "sports", icon: "🏏", gradient: "linear-gradient(135deg,#38bdf8,#075985)" },
  { id: "temples", icon: "🛕", gradient: "linear-gradient(135deg,#fdba74,#c2410c)" },
  { id: "lifestyle", icon: "💍", gradient: "linear-gradient(135deg,#f9a8d4,#9d174d)" },
];

const extraNames: Record<ExtraCategoryId, Record<LangCode, string>> = {
  hospitals: {
    en: "Hospitals and Labs", te: "ఆసుపత్రులు, ల్యాబ్‌లు", hi: "अस्पताल और लैब", kn: "ಆಸ್ಪತ್ರೆಗಳು, ಲ್ಯಾಬ್‌ಗಳು", ur: "ہسپتال اور لیبز",
    ta: "மருத்துவமனைகள், ஆய்வகங்கள்", ml: "ആശുപത്രികളും ലാബുകളും", mr: "रुग्णालये आणि लॅब", bn: "হাসপাতাল ও ল্যাব", gu: "હોસ્પિટલ અને લેબ", pa: "ਹਸਪਤਾਲ ਅਤੇ ਲੈਬ",
  },
  restaurants: {
    en: "Restaurants and Cafes", te: "రెస్టారెంట్లు, కేఫ్‌లు", hi: "रेस्टोरेंट और कैफे", kn: "ರೆಸ್ಟೋರೆಂಟ್‌ಗಳು, ಕೆಫೆಗಳು", ur: "ریستوراں اور کیفے",
    ta: "உணவகங்கள், கஃபேக்கள்", ml: "റെസ്റ്റോറന്റുകളും കഫേകളും", mr: "रेस्टॉरंट आणि कॅफे", bn: "রেস্তোরাঁ ও ক্যাফে", gu: "રેસ્ટોરન્ટ અને કેફે", pa: "ਰੈਸਟੋਰੈਂਟ ਅਤੇ ਕੈਫੇ",
  },
  hotels: {
    en: "Hotels and Stays", te: "హోటళ్లు, బస", hi: "होटल और ठहरना", kn: "ಹೋಟೆಲ್‌ಗಳು, ವಾಸ್ತವ್ಯ", ur: "ہوٹل اور قیام",
    ta: "ஹோட்டல்கள், தங்குமிடம்", ml: "ഹോട്ടലുകളും താമസവും", mr: "हॉटेल आणि निवास", bn: "হোটেল ও থাকার জায়গা", gu: "હોટેલ અને રહેઠાણ", pa: "ਹੋਟਲ ਅਤੇ ਠਹਿਰ",
  },
  nearme: {
    en: "Near Me", te: "నా దగ్గర", hi: "मेरे पास", kn: "ನನ್ನ ಹತ್ತಿರ", ur: "میرے قریب",
    ta: "என் அருகில்", ml: "എന്റെ അടുത്ത്", mr: "माझ्या जवळ", bn: "আমার কাছে", gu: "મારી નજીક", pa: "ਮੇਰੇ ਨੇੜੇ",
  },
  local: {
    en: "Local Services", te: "స్థానిక సేవలు", hi: "स्थानीय सेवाएँ", kn: "ಸ್ಥಳೀಯ ಸೇವೆಗಳು", ur: "مقامی خدمات",
    ta: "உள்ளூர் சேவைகள்", ml: "പ്രാദേശിക സേവനങ്ങൾ", mr: "स्थानिक सेवा", bn: "স্থানীয় পরিষেবা", gu: "સ્થાનિક સેવાઓ", pa: "ਸਥਾਨਕ ਸੇਵਾਵਾਂ",
  },
  sports: {
    en: "Sports", te: "క్రీడలు", hi: "खेल", kn: "ಕ್ರೀಡೆ", ur: "کھیل",
    ta: "விளையாட்டு", ml: "കായികം", mr: "क्रीडा", bn: "খেলাধুলা", gu: "રમતગમત", pa: "ਖੇਡਾਂ",
  },
  temples: {
    en: "Temples", te: "దేవాలయాలు", hi: "मंदिर", kn: "ದೇವಾಲಯಗಳು", ur: "مندر",
    ta: "கோவில்கள்", ml: "ക്ഷേത്രങ്ങൾ", mr: "मंदिरे", bn: "মন্দির", gu: "મંદિરો", pa: "ਮੰਦਰ",
  },
  lifestyle: {
    en: "Lifestyle", te: "జీవనశైలి", hi: "जीवनशैली", kn: "ಜೀವನಶೈಲಿ", ur: "طرز زندگی",
    ta: "வாழ்க்கை முறை", ml: "ஜீவிதശൈലി", mr: "जीवनशैली", bn: "জীবনধারা", gu: "જીવનશૈલી", pa: "ਜੀਵਨ ਸ਼ੈਲੀ",
  },
};
extraNames.lifestyle.ml = "ജീവിതശൈലി";

export const allCategoryNames: Record<AnyCategoryId, Record<LangCode, string>> = {
  ...categoryNames,
  ...extraNames,
};

const fromExtra: CatalogApp[] = extraRaw.map(([name, domain, category, fullUrl]) => ({
  name,
  domain,
  url: fullUrl ?? `https://${domain}`,
  category,
}));

// Join old and new lists, and drop repeats (same name in the same category)
const seen = new Set<string>();
export const catalog: CatalogApp[] = [...links, ...fromExtra].filter((a) => {
  const key = `${a.category}|${a.name.toLowerCase()}`;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});