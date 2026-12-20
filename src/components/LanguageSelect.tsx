"use client";

import { languages, strings, type LangCode } from "@/lib/translations";

export default function LanguageSelect({
  lang,
  onChange,
}: {
  lang: LangCode;
  onChange: (code: LangCode) => void;
}) {
  return (
    <label className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-white ring-1 ring-white/30 backdrop-blur-md">
      <span className="text-sm font-semibold">
        🌐 {strings[lang].chooseLanguage}
      </span>
      <select
        value={lang}
        onChange={(e) => onChange(e.target.value as LangCode)}
        className="rounded-full bg-white px-3 py-1 text-base font-medium text-slate-900"
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
}