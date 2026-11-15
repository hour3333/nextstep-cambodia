"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, ExternalLink, Send, User } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Msg {
  role: "user" | "assistant";
  text: string;
  mode?: "ai" | "search";
  sources?: { title: string; url: string }[];
  error?: boolean;
}

/** Renders **bold** headings and "- " bullets from the answer text safely (no HTML injection). */
function AnswerText({ text }: { text: string }) {
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const bullet = /^\s*[-*•]\s+/.test(line);
        const content = line.replace(/^\s*[-*•]\s+/, "");
        const parts = content.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
          p.startsWith("**") && p.endsWith("**") ? <strong key={j} className="font-semibold">{p.slice(2, -2)}</strong> : <span key={j}>{p}</span>,
        );
        return bullet ? (
          <p key={i} className="flex gap-2 pl-1"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden /><span>{parts}</span></p>
        ) : (
          <p key={i}>{parts}</p>
        );
      })}
    </div>
  );
}

export function AssistantChat() {
  const { t, locale } = useI18n();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  // Block body on purpose: newer browsers return a Promise from scrollIntoView,
  // and an effect must return only a cleanup function or undefined.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, locale }),
      });
      if (res.status === 429) {
        // Tell the student it's temporary, not a broken site.
        setMessages((m) => [...m, { role: "assistant", text: t.assistant.rateLimited, error: true }]);
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { answer: string; mode: "ai" | "search"; sources: Msg["sources"] };
      setMessages((m) => [...m, { role: "assistant", text: data.answer, mode: data.mode, sources: data.sources }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", text: t.assistant.error, error: true }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card flex h-[70dvh] min-h-[28rem] flex-col overflow-hidden">
      <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" aria-live="polite">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <Bot className="size-10 text-accent" aria-hidden />
            <p className="mt-3 max-w-md text-sm text-ink-muted">{t.assistant.disclaimer}</p>
            <ul className="mt-6 flex max-w-2xl flex-wrap justify-center gap-2">
              {t.assistant.examples.map((ex) => (
                <li key={ex}>
                  <button type="button" onClick={() => ask(ex)} className="rounded-full border border-line px-3 py-1.5 text-sm text-ink-muted hover:border-accent hover:text-accent">
                    {ex}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
            <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", m.role === "user" ? "bg-ink text-white" : "bg-accent-soft text-accent")} aria-hidden>
              {m.role === "user" ? <User className="size-4" /> : <Bot className="size-4" />}
            </span>
            <div className={cn("max-w-[85%] rounded-2xl px-4 py-3", m.role === "user" ? "bg-ink text-white" : m.error ? "bg-danger-soft text-danger" : "bg-surface-muted")}>
              {m.role === "user" ? <p className="whitespace-pre-wrap text-sm">{m.text}</p> : <AnswerText text={m.text} />}
              {m.mode && (
                <div className="mt-3 border-t border-line pt-2">
                  <Badge tone={m.mode === "ai" ? "accent" : "neutral"}>{m.mode === "ai" ? t.assistant.modeAi : t.assistant.modeSearch}</Badge>
                  {m.sources && m.sources.length > 0 && (
                    <>
                      <p className="mt-2 text-xs font-medium text-ink-subtle">{t.assistant.sources}</p>
                      <ul className="mt-1 flex flex-wrap gap-1.5">
                        {m.sources.map((s) => (
                          <li key={s.url}>
                            <a href={s.url} target={s.url.startsWith("http") && !s.url.includes(window.location.host) ? "_blank" : undefined} rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-0.5 text-xs text-accent hover:underline">
                              {s.title} <ExternalLink className="size-3" aria-hidden />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {busy && <p className="text-sm text-ink-subtle">{t.assistant.thinking}</p>}
        <div ref={endRef} />
      </div>
      <form
        className="flex gap-2 border-t border-line p-3"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <label htmlFor="ask" className="sr-only">{t.assistant.placeholder}</label>
        <input id="ask" value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder={t.assistant.placeholder} className="input h-11" autoComplete="off" />
        <Button type="submit" disabled={busy || input.trim().length < 2} className="h-11">
          <Send className="size-4" aria-hidden /> <span className="hidden sm:inline">{t.assistant.send}</span>
        </Button>
      </form>
    </div>
  );
}
