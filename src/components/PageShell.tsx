"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { languages, type LangCode } from "@/lib/translations";
import LanguageSelect from "./LanguageSelect";

export default function PageShell({
  lang,
  onLangChange,
  backHref,
  backLabel,
  children,
}: {
  lang: LangCode;
  onLangChange: (code: LangCode) => void;
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
}) {
  const dir = languages.find((l) => l.code === lang)?.dir ?? "ltr";

  return (
    <main
      dir={dir}
      lang={lang}
      className="relative min-h-screen overflow-hidden px-4 py-6 text-white sm:px-8"
    >
      <div className="blob" style={{ top: -90, left: -90, width: 320, height: 320, background: "#22d3ee" }} />
      <div className="blob" style={{ bottom: -110, right: -70, width: 360, height: 360, background: "#f472b6", animationDelay: "2s" }} />
      <div className="blob" style={{ top: "40%", right: "30%", width: 220, height: 220, background: "#fbbf24", animationDelay: "4s" }} />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <header className="flex items-center justify-between gap-3">
          {backHref ? (
            <Link href={backHref} className="glass rounded-full px-5 py-2 text-lg font-semibold">
              ← {backLabel}
            </Link>
          ) : (
            <span className="text-xl font-extrabold drop-shadow">🌟 All-in-One</span>
          )}
          <LanguageSelect lang={lang} onChange={onLangChange} />
        </header>
        {children}
      </div>
    </main>
  );
}