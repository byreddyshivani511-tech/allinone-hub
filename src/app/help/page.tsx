"use client";

import PageShell from "@/components/PageShell";
import { useLang } from "@/lib/useLang";
import { strings } from "@/lib/translations";
import { hubStrings } from "@/lib/links";

const numbers = [
  { num: "112", label: "All emergencies", icon: "🚨", gradient: "linear-gradient(135deg,#f87171,#b91c1c)" },
  { num: "100", label: "Police", icon: "👮", gradient: "linear-gradient(135deg,#60a5fa,#1d4ed8)" },
  { num: "108", label: "Ambulance", icon: "🚑", gradient: "linear-gradient(135deg,#fb7185,#be123c)" },
  { num: "101", label: "Fire", icon: "🚒", gradient: "linear-gradient(135deg,#fb923c,#c2410c)" },
  { num: "102", label: "Ambulance (mother and child)", icon: "🤰", gradient: "linear-gradient(135deg,#f9a8d4,#be185d)" },
  { num: "1091", label: "Women helpline", icon: "👩", gradient: "linear-gradient(135deg,#c084fc,#7e22ce)" },
  { num: "1098", label: "Child helpline", icon: "🧒", gradient: "linear-gradient(135deg,#4ade80,#15803d)" },
  { num: "1930", label: "Cyber fraud / online scam", icon: "💻", gradient: "linear-gradient(135deg,#22d3ee,#0e7490)" },
  { num: "14567", label: "Senior citizens (Elderline)", icon: "👴", gradient: "linear-gradient(135deg,#fbbf24,#b45309)" },
  { num: "14416", label: "Mental health (Tele-MANAS)", icon: "💚", gradient: "linear-gradient(135deg,#2dd4bf,#0f766e)" },
  { num: "1033", label: "Highway helpline", icon: "🛣️", gradient: "linear-gradient(135deg,#94a3b8,#334155)" },
];

export default function HelpPage() {
  const { lang, setLang } = useLang();
  const t = strings[lang];

  return (
    <PageShell lang={lang} onLangChange={setLang} backHref="/" backLabel={hubStrings[lang].back}>
      <h1 className="fade-up mt-8 text-4xl font-extrabold drop-shadow sm:text-5xl">
        🆘 {t.help} / SOS
      </h1>
      <p className="mt-2 text-lg text-white/90">Tap a number to call.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {numbers.map((n) => (
          <a
            key={n.num}
            href={`tel:${n.num}`}
            style={{ background: n.gradient }}
            className="tile fade-up flex items-center gap-4 rounded-3xl p-5 text-white ring-1 ring-white/40"
          >
            <span className="text-5xl drop-shadow">{n.icon}</span>
            <div>
              <div className="text-3xl font-extrabold drop-shadow">{n.num}</div>
              <div className="text-lg">{n.label}</div>
            </div>
          </a>
        ))}
      </div>

      <p className="glass mt-6 rounded-2xl p-4 text-center text-base">
        Helpline numbers can change. Please confirm them on the official government sites.
      </p>
    </PageShell>
  );
}