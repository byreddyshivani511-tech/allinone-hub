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
    <label className="flex items-center gap-2">
      <span className="text-sm font-semibold text-slate-500">
        🌐 {strings[lang].chooseLanguage}
      </span>
      <select
        value={lang}
        onChange={(e) => onChange(e.target.value as LangCode)}
        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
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