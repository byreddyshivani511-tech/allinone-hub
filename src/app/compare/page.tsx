"use client";

import { useState } from "react";
import PageShell from "@/components/PageShell";
import AppLogo from "@/components/AppLogo";
import { useLang } from "@/lib/useLang";
import { strings } from "@/lib/translations";
import { hubStrings } from "@/lib/links";

const stores = [
  { name: "Amazon India", domain: "amazon.in", url: (q: string) => `https://www.amazon.in/s?k=${encodeURIComponent(q)}` },
  { name: "Flipkart", domain: "flipkart.com", url: (q: string) => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}` },
  { name: "Reliance Digital", domain: "reliancedigital.in", url: (q: string) => `https://www.reliancedigital.in/search?q=${encodeURIComponent(q)}` },
  { name: "Meesho", domain: "meesho.com", url: (q: string) => `https://www.meesho.com/search?q=${encodeURIComponent(q)}` },
];

const examples = ["cheapest earbuds", "smartphone under 15000", "smart TV 43 inch", "running shoes"];

export default function ComparePage() {
  const { lang, setLang } = useLang();
  const t = strings[lang];
  const [q, setQ] = useState("");
  const ready = q.trim().length > 0;

  return (
    <PageShell lang={lang} onLangChange={setLang} backHref="/" backLabel={hubStrings[lang].back}>
      <h1 className="fade-up mt-8 text-4xl font-extrabold drop-shadow sm:text-5xl">
        ⚖️ {t.compare}
      </h1>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="🔍 What do you want to buy? e.g. cheapest earbuds"
        className="mt-5 w-full rounded-2xl bg-white p-4 text-lg text-slate-900 shadow-lg outline-none"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {examples.map((e) => (
          <button
            key={e}
            onClick={() => setQ(e)}
            className="glass rounded-full px-4 py-2 text-base"
          >
            {e}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {stores.map((s, i) => {
          const inner = (
            <>
              <span className="text-sm font-bold text-slate-500">#{i + 1}</span>
              <AppLogo name={s.name} domain={s.domain} size={64} />
              <span className="text-lg font-semibold">{s.name}</span>
              <span className="rounded-full bg-indigo-600 px-4 py-1 text-sm font-semibold text-white">
                🔎 {ready ? q : "..."}
              </span>
            </>
          );
          const cls =
            "tile fade-up flex flex-col items-center gap-3 rounded-3xl bg-white/95 p-5 text-center text-slate-900 shadow-lg";
          return ready ? (
            <a key={s.name} href={s.url(q.trim())} target="_blank" rel="noopener noreferrer" className={cls}>
              {inner}
            </a>
          ) : (
            <div key={s.name} className={cls + " opacity-60"}>
              {inner}
            </div>
          );
        })}
      </div>

      <p className="glass mt-6 rounded-2xl p-4 text-center text-lg">
        🚧 {t.comingSoon}: live prices, deals, ratings, and the Cheapest / Best value / Overall best picks.
        For now, type a product and tap a store to search it there.
      </p>
    </PageShell>
  );
}