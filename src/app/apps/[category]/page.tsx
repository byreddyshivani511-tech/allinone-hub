"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import PageShell from "@/components/PageShell";
import AppCard from "@/components/AppCard";
import { useLang } from "@/lib/useLang";
import { hubStrings } from "@/lib/links";
import {
  catalog,
  allCategories,
  allCategoryNames,
  type AnyCategoryId,
} from "@/lib/catalog";

export default function CategoryPage() {
  const { lang, setLang } = useLang();
  const params = useParams<{ category: string }>();
  const [query, setQuery] = useState("");
  const h = hubStrings[lang];

  const id = params.category as AnyCategoryId;
  const cat = allCategories.find((c) => c.id === id);
  const q = query.trim().toLowerCase();

  const items = catalog.filter(
    (l) => l.category === id && (!q || l.name.toLowerCase().includes(q))
  );

  return (
    <PageShell lang={lang} onLangChange={setLang} backHref="/apps" backLabel={h.back}>
      {!cat ? (
        <p className="mt-10 text-center text-xl">{h.none}</p>
      ) : (
        <>
          <div
            style={{ background: cat.gradient }}
            className="fade-up mt-8 flex items-center gap-4 rounded-[2rem] p-6 ring-1 ring-white/40 sm:p-8"
          >
            <span className="text-6xl drop-shadow sm:text-7xl">{cat.icon}</span>
            <div>
              <h1 className="text-3xl font-extrabold drop-shadow sm:text-5xl">
                {allCategoryNames[id][lang]}
              </h1>
              <p className="mt-1 text-lg text-white/90">{items.length}</p>
            </div>
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={"🔍 " + h.search}
            className="mt-5 w-full rounded-2xl bg-white p-4 text-lg text-slate-900 shadow-lg outline-none"
          />

          {items.length === 0 ? (
            <p className="mt-8 text-center text-xl text-white/90">{h.none}</p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
              {items.map((a) => (
                <AppCard key={a.name} app={a} />
              ))}
            </div>
          )}

          {q && (
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(query.trim())}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tile mt-6 flex items-center justify-center gap-3 rounded-2xl bg-white p-4 text-lg font-semibold text-slate-900 shadow-lg"
            >
              🔎 Can&apos;t find it? Search Google for &quot;{query.trim()}&quot;
            </a>
          )}
        </>
      )}
    </PageShell>
  );
}