"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { languages, strings, type LangCode } from "@/lib/translations";
import LanguageSelect from "@/components/LanguageSelect";

export default function Home() {
  const router = useRouter();
  const [lang, setLang] = useState<LangCode>("en");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang") as LangCode | null;
      if (saved && saved in strings) setLang(saved);
    } catch {}
  }, []);

  function chooseLang(code: LangCode) {
    setLang(code);
    setNotice("");
    try {
      localStorage.setItem("lang", code);
    } catch {}
  }

  const t = strings[lang];
  const dir = languages.find((l) => l.code === lang)?.dir ?? "ltr";

  const buttons: {
    label: string;
    icon: string;
    color: string;
    href?: string;
  }[] = [
    { label: t.ask, icon: "💬", color: "bg-blue-600" },
    { label: t.compare, icon: "⚖️", color: "bg-green-600" },
    { label: t.myApps, icon: "📱", color: "bg-purple-600", href: "/apps" },
    { label: t.help, icon: "🆘", color: "bg-orange-500" },
  ];

  return (
    <main
      dir={dir}
      lang={lang}
      className="min-h-screen bg-slate-50 text-slate-900 px-4 py-6"
    >
      <div className="mx-auto max-w-md">
        <div className="flex justify-end">
          <LanguageSelect lang={lang} onChange={chooseLang} />
        </div>

        <h1 className="mt-6 text-center text-3xl font-bold">{t.title}</h1>
        <p className="mt-2 text-center text-lg text-slate-600">{t.tagline}</p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {buttons.map((b) => (
            <button
              key={b.icon}
              onClick={() =>
                b.href
                  ? router.push(b.href)
                  : setNotice(`${b.label}: ${t.comingSoon}`)
              }
              className={`${b.color} flex h-36 flex-col items-center justify-center gap-2 rounded-2xl text-white shadow-md active:scale-95`}
            >
              <span className="text-5xl">{b.icon}</span>
              <span className="text-xl font-semibold">{b.label}</span>
            </button>
          ))}
        </div>

        {notice && (
          <p className="mt-6 rounded-xl bg-yellow-100 p-4 text-center text-lg">
            {notice}
          </p>
        )}
      </div>
    </main>
  );
}