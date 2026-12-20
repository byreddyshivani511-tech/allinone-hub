"use client";

import { useEffect, useState } from "react";
import { strings, type LangCode } from "./translations";

export function useLang() {
  const [lang, setLangState] = useState<LangCode>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved && saved in strings) setLangState(saved as LangCode);
    } catch {}
  }, []);

  function setLang(code: LangCode) {
    setLangState(code);
    try {
      localStorage.setItem("lang", code);
    } catch {}
  }

  return { lang, setLang };
}