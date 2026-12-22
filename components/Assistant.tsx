"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { brand } from "@/lib/content";
import { assistantChips, assistantWelcome, waContactUrl } from "@/lib/assistant";
import { BotIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

type Msg = { role: "user" | "assistant"; text: string };

// Convierte URLs y rutas internas (/demo, /demo-inmobiliaria) en enlaces
const LINK = /(https?:\/\/[^\s)]+|(?<![\w/])\/demo(?:-inmobiliaria)?\b)/g;
function linkify(text: string): ReactNode[] {
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const clean = part.replace(/[.,;:!?]+$/, "");
    const tail = part.slice(clean.length);
    const external = clean.startsWith("http");
    const label = external ? clean.replace(/^https?:\/\/(www\.)?/, "") : clean;
    return (
      <Fragment key={i}>
        <a
          href={clean}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="font-semibold break-words text-brand-dark underline underline-offset-2"
        >
          {label}
        </a>
        {tail}
      </Fragment>
    );
  });
}

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: assistantWelcome }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    if (window.matchMedia("(min-width: 640px)").matches) inputRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    const next = [...msgs, { role: "user" as const, text: q }];
    setMsgs(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: "assistant", text: data.reply || "Perdón, no pude responder. ¿Probamos de nuevo?" }]);
    } catch {
      setMsgs((m) => [
        ...m,
        { role: "assistant", text: `Uy, se cortó la conexión. Puedes escribirnos por Instagram: ${brand.instagramDM}` },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  const asked = msgs.some((m) => m.role === "user");

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir el asistente de Vitrina Local"
          className="fixed right-4 bottom-[5.25rem] z-50 flex h-14 items-center gap-2 rounded-full bg-brand px-4 text-white shadow-xl shadow-ink/20 transition hover:scale-105 hover:bg-brand-dark sm:right-6 sm:bottom-[6.25rem]"
        >
          <BotIcon className="h-7 w-7" />
          <span className="hidden pr-1 text-sm font-semibold sm:inline">¿Dudas? Pregúntame</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Asistente de Vitrina Local"
          className="fixed inset-2 z-[60] flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-ink/25 sm:inset-auto sm:right-6 sm:bottom-[6.25rem] sm:h-[min(580px,calc(100dvh-8.5rem))] sm:w-[390px]"
        >
          <div className="flex items-center gap-3 bg-ink px-4 py-3 text-white">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand">
              <BotIcon className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold leading-tight">Asistente de Vitrina Local</p>
              <p className="flex items-center gap-1.5 text-xs text-white/60">
                <span className="h-2 w-2 rounded-full bg-emerald-400" /> IA · responde al instante
              </p>
            </div>
            <a href={brand.instagramDM} target="_blank" rel="noopener noreferrer" aria-label="Escribir por Instagram" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10">
              <InstagramIcon />
            </a>
            <a href={waContactUrl} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10">
              <WhatsAppIcon />
            </a>
            <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar el asistente" className="grid h-9 w-9 place-items-center rounded-full text-2xl leading-none hover:bg-white/10">
              ×
            </button>
          </div>

          <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-soft px-4 py-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-snug whitespace-pre-wrap ${
                    m.role === "user" ? "rounded-br-md bg-brand text-white" : "rounded-bl-md border border-line bg-white text-ink"
                  }`}
                >
                  {m.role === "assistant" ? linkify(m.text) : m.text}
                </p>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start" aria-label="Escribiendo">
                <span className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-white px-4 py-3.5">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-muted/60" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </span>
              </div>
            )}
          </div>

          <div className="border-t border-line bg-white">
            <div className={`flex gap-2 overflow-x-auto px-3 pt-3 ${asked ? "pb-1" : "flex-wrap pb-1"}`}>
              {assistantChips.map((c) => (
                <button
                  key={c}
                  type="button"
                  disabled={loading}
                  onClick={() => send(c)}
                  className="shrink-0 rounded-full border border-brand/30 bg-brand-soft px-3 py-1.5 text-sm font-semibold text-brand-dark transition hover:border-brand disabled:opacity-50"
                >
                  {c}
                </button>
              ))}
            </div>
            <form onSubmit={submit} className="flex items-center gap-2 p-3">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Escribe tu pregunta…"
                aria-label="Tu pregunta"
                className="min-w-0 flex-1 rounded-full border border-line bg-soft px-4 py-2.5 text-base outline-none focus:border-brand"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Enviar"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-brand-dark disabled:opacity-40"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
            <p className="px-4 pb-2 text-center text-[11px] text-muted">Asistente con IA: puede equivocarse. Para cotizar, escríbenos.</p>
          </div>
        </div>
      )}
    </>
  );
}
