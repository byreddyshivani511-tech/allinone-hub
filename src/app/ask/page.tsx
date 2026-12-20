"use client";

import { useState } from "react";
import PageShell from "@/components/PageShell";
import { useLang } from "@/lib/useLang";
import { strings } from "@/lib/translations";
import { hubStrings } from "@/lib/links";

type Msg = { from: "me" | "bot"; text: string };

export default function AskPage() {
  const { lang, setLang } = useLang();
  const t = strings[lang];
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Hi! 👋 Ask me anything: prices, apps, offers, or any question." },
  ]);

  function send(userText: string) {
    const v = userText.trim();
    if (!v) return;
    setMsgs((m) => [
      ...m,
      { from: "me", text: v },
      { from: "bot", text: `🤖 ${t.comingSoon}. The smart chatbot is being built next.` },
    ]);
    setText("");
  }

  return (
    <PageShell lang={lang} onLangChange={setLang} backHref="/" backLabel={hubStrings[lang].back}>
      <h1 className="fade-up mt-8 text-4xl font-extrabold drop-shadow sm:text-5xl">
        💬 {t.ask}
      </h1>

      <div className="glass fade-up mt-5 flex h-[60vh] flex-col gap-3 overflow-y-auto rounded-[2rem] p-5">
        {msgs.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl px-4 py-3 text-lg shadow ${
              m.from === "me"
                ? "self-end bg-white text-slate-900"
                : "self-start bg-indigo-600 text-white"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(text)}
          placeholder="Type your question..."
          className="flex-1 rounded-2xl bg-white p-4 text-lg text-slate-900 shadow-lg outline-none"
        />
        <button
          onClick={() => send("🎤")}
          className="tile rounded-2xl bg-pink-500 px-5 text-2xl shadow-lg"
          aria-label="Microphone"
        >
          🎤
        </button>
        <button
          onClick={() => send(text)}
          className="tile rounded-2xl bg-emerald-500 px-5 text-2xl shadow-lg"
          aria-label="Send"
        >
          ➤
        </button>
      </div>
    </PageShell>
  );
}