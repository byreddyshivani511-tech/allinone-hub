"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { languages, strings, type LangCode } from "@/lib/translations";
import { links, categoryNames, hubStrings, type CategoryId } from "@/lib/links";
import LanguageSelect from "@/components/LanguageSelect";

export default function AppsPage() {
  const [lang, setLang] = useState<LangCode>("en");
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang") as LangCode | null;
      if (saved && saved in strings) setLang(saved);
    } catch {}
  }, []);

  function chooseLang(code: LangCode) {
    setLang(code);
    try {
      localStorage.setItem("lang", code);
    } catch {}
  }

  const h = hubStrings[lang];
  const dir = languages.find((l) => l.code === lang)?.dir ?? "ltr";
  const q = query.trim().toLowerCase();

  const categories = Object.keys(categoryNames) as CategoryId[];
  const visible = links.filter((l) => {
    if (!q) return true;
    return (
      l.name.toLowerCase().includes(q) ||
      categoryNames[l.category][lang].toLowerCase().includes(q)
    );
  });

  return (
    <main dir={dir} lang={lang} className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900">
      <div className="mx-auto max-w-md">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="text-lg text-blue-700">
            ← {h.back}
          </Link>
          <LanguageSelect lang={lang} onChange={chooseLang} />
        </div>

        <h1 className="mt-4 text-3xl font-bold">{h.title}</h1>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={h.search}
          className="mt-4 w-full rounded-xl border border-slate-300 bg-white p-4 text-lg"
        />

        {visible.length === 0 && (
          <p className="mt-6 text-center text-lg text-slate-500">{h.none}</p>
        )}

        {categories.map((cat) => {
          const items = visible.filter((l) => l.category === cat);
          if (items.length === 0) return null;
          return (
            <section key={cat} className="mt-6">
              <h2 className="mb-2 text-xl font-semibold text-slate-700">
                {categoryNames[cat][lang]}
              </h2>
              <ul className="space-y-2">
                {items.map((l) => (
                  <li key={l.url}>
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-lg shadow-sm active:scale-95"
                    >
                      <span>{l.name}</span>
                      <span className="font-semibold text-blue-700">{h.open} ↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}