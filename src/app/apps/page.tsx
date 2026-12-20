"use client";

import { useState } from "react";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import AppCard from "@/components/AppCard";
import { useLang } from "@/lib/useLang";
import { hubStrings } from "@/lib/links";
import { catalog, allCategories, allCategoryNames } from "@/lib/catalog";

export default function AppsPage() {
  const { lang, setLang } = useLang();
  const [query, setQuery] = useState("");
  const h = hubStrings[lang];
  const q = query.trim().toLowerCase();

  const results = q
    ? catalog.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.domain.toLowerCase().includes(q) ||
          allCategoryNames[l.category][lang].toLowerCase().includes(q)
      )
    : [];

  return (
    <PageShell lang={lang} onLangChange={setLang} backHref="/" backLabel={h.back}>
      <h1 className="fade-up mt-8 text-4xl font-extrabold drop-shadow sm:text-5xl">
        📱 {h.title}
      </h1>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={"🔍 " + h.search}
        className="mt-5 w-full rounded-2xl bg-white p-4 text-lg text-slate-900 shadow-lg outline-none"
      />

      {q ? (
        <>
          {results.length === 0 && (
            <p className="mt-8 text-center text-xl text-white/90">{h.none}</p>
          )}
          {results.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
              {results.map((a) => (
                <AppCard key={a.name + a.category} app={a} />
              ))}
            </div>
          )}
          <a
            href={`https://www.google.com/search?q=${encodeURIComponent(query.trim())}`}
            target="_blank"
            rel="noopener noreferrer"
            className="tile mt-6 flex items-center justify-center gap-3 rounded-2xl bg-white p-4 text-lg font-semibold text-slate-900 shadow-lg"
          >
            🔎 Can&apos;t find it? Search Google for &quot;{query.trim()}&quot;
          </a>
        </>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {allCategories.map((c) => {
            const count = catalog.filter((l) => l.category === c.id).length;
            return (
              <Link
                key={c.id}
                href={`/apps/${c.id}`}
                style={{ background: c.gradient }}
                className="tile fade-up flex h-44 flex-col items-center justify-center gap-2 rounded-[2rem] p-4 text-center text-white ring-1 ring-white/40"
              >
                <span className="text-6xl drop-shadow">{c.icon}</span>
                <span className="text-xl font-bold drop-shadow">
                  {allCategoryNames[c.id][lang]}
                </span>
                <span className="rounded-full bg-white/25 px-3 py-0.5 text-sm font-semibold">
                  {count}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </PageShell>
  );
}