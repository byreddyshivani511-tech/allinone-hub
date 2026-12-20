"use client";

import Link from "next/link";
import PageShell from "@/components/PageShell";
import AppLogo from "@/components/AppLogo";
import { useLang } from "@/lib/useLang";
import { strings } from "@/lib/translations";

const popular = [
  { name: "Amazon", domain: "amazon.in", url: "https://www.amazon.in" },
  { name: "Flipkart", domain: "flipkart.com", url: "https://www.flipkart.com" },
  { name: "YouTube", domain: "youtube.com", url: "https://www.youtube.com" },
  { name: "WhatsApp", domain: "web.whatsapp.com", url: "https://web.whatsapp.com" },
  { name: "PhonePe", domain: "phonepe.com", url: "https://www.phonepe.com" },
  { name: "Swiggy", domain: "swiggy.com", url: "https://www.swiggy.com" },
  { name: "IRCTC", domain: "irctc.co.in", url: "https://www.irctc.co.in" },
  { name: "Google Maps", domain: "maps.google.com", url: "https://maps.google.com" },
];

export default function Home() {
  const { lang, setLang } = useLang();
  const t = strings[lang];

  const buttons = [
    { label: t.ask, icon: "💬", href: "/ask", gradient: "linear-gradient(135deg,#38bdf8,#2563eb)" },
    { label: t.compare, icon: "⚖️", href: "/compare", gradient: "linear-gradient(135deg,#34d399,#16a34a)" },
    { label: t.myApps, icon: "📱", href: "/apps", gradient: "linear-gradient(135deg,#e879f9,#9333ea)" },
    { label: t.help, icon: "🆘", href: "/help", gradient: "linear-gradient(135deg,#fbbf24,#ea580c)" },
  ];

  return (
    <PageShell lang={lang} onLangChange={setLang}>
      <section className="fade-up glass mt-8 rounded-[2rem] p-8 text-center sm:p-12">
        <div className="text-6xl">🌟</div>
        <h1 className="mt-3 text-4xl font-extrabold drop-shadow sm:text-6xl">{t.title}</h1>
        <p className="mt-3 text-lg text-white/90 sm:text-2xl">{t.tagline}</p>
      </section>

      <section className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {buttons.map((b) => (
          <Link
            key={b.href}
            href={b.href}
            style={{ background: b.gradient }}
            className="tile fade-up flex h-44 flex-col items-center justify-center gap-3 rounded-[2rem] text-white ring-1 ring-white/40 sm:h-56"
          >
            <span className="text-6xl drop-shadow sm:text-7xl">{b.icon}</span>
            <span className="text-2xl font-bold drop-shadow">{b.label}</span>
          </Link>
        ))}
      </section>

      <section className="fade-up glass mt-8 rounded-[2rem] p-5">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          {popular.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              title={p.name}
              className="tile"
            >
              <AppLogo name={p.name} domain={p.domain} size={56} />
            </a>
          ))}
        </div>
      </section>
    </PageShell>
  );
}