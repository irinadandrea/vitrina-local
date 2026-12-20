"use client";

import { useEffect, useRef, useState } from "react";
import { budgets, inmo, matches, priceOf, type Op } from "@/lib/demo-inmo";

type Msg = { role: "user" | "assistant"; text: string; time: string };
type Step = "chat" | "op" | "zone" | "budget" | "type" | "rooms" | "timing" | "payment" | "name" | "done";

type Lead = {
  op?: Op;
  zone?: string;
  budget?: string;
  budgetMax?: number;
  propType?: string;
  rooms?: number;
  timing?: string;
  payment?: string;
  name?: string;
};

const now = () => new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const TIMING = [
  { label: "Lo antes posible", pts: 3 },
  { label: "En 1 a 3 meses", pts: 2 },
  { label: "Estoy mirando", pts: 0 },
];
const PAYMENT = [
  { label: "Contado", pts: 3 },
  { label: "Crédito aprobado", pts: 3 },
  { label: "Crédito en trámite", pts: 2 },
  { label: "Todavía no sé", pts: 0 },
];
const TYPES = ["Casa", "Departamento", "PH", "Terreno"];
const OP_LABEL: Record<Op, string> = { comprar: "Compra", alquilar: "Alquiler", vender: "Venta / tasación" };

function score(l: Lead) {
  const t = TIMING.find((x) => x.label === l.timing)?.pts ?? 0;
  const p = l.op === "comprar" ? (PAYMENT.find((x) => x.label === l.payment)?.pts ?? 0) : l.op === "vender" ? 2 : 1;
  const total = t + p;
  if (!l.timing) return null;
  if (total >= 5) return { label: "Caliente", color: "bg-red-100 text-red-700", next: "Llamar hoy: está listo para avanzar" };
  if (total >= 3) return { label: "Tibio", color: "bg-amber-100 text-amber-800", next: "Contactar en 24 h y enviar opciones" };
  return { label: "Frío", color: "bg-sky-100 text-sky-800", next: "Seguimiento automático por 30 días" };
}

const WELCOME = "¡Hola! 👋 Soy el asistente de Horizonte Propiedades. Te ayudo a encontrar tu próxima propiedad en un minuto. ¿Qué estás buscando?";

export function LeadDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState<Step>("op");
  const [lead, setLead] = useState<Lead>({});
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => setMsgs([{ role: "assistant", text: WELCOME, time: now() }]), []);
  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, step]);

  const say = (text: string, delay = 700) =>
    new Promise<void>((r) => {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMsgs((m) => [...m, { role: "assistant", text, time: now() }]);
        r();
      }, delay);
    });
  const addUser = (text: string) => {
    const next = [...msgs, { role: "user" as const, text, time: now() }];
    setMsgs(next);
    return next;
  };

  async function choose(label: string, patch: Lead, next: Step, reply: string) {
    if (typing) return;
    addUser(label);
    setStep("chat");
    setLead((l) => ({ ...l, ...patch }));
    await say(reply);
    setStep(next);
  }

  function reset() {
    setMsgs([{ role: "assistant", text: WELCOME, time: now() }]);
    setLead({});
    setStep("op");
  }

  async function finish(name: string) {
    const l = { ...lead, name };
    setLead(l);
    const first = cap(name.trim().split(/\s+/)[0] ?? "");
    const s = score(l);
    if (l.op === "vender") {
      await say(`¡Gracias, ${first}! ✅ Un tasador te va a escribir hoy para coordinar la visita sin cargo a tu ${l.propType?.toLowerCase()} en ${l.zone}.`, 1000);
    } else if (l.op && l.zone && l.budgetMax && l.rooms) {
      const found = matches(l.op, l.zone, l.budgetMax, l.rooms);
      const list = found.map((p) => `🏠 ${p.title} · ${p.zone} · ${p.m2} m² · ${priceOf(p)}`).join("\n");
      await say(
        found.length
          ? `¡Gracias, ${first}! Encontré estas opciones para vos:\n\n${list}\n\n${s?.label === "Caliente" ? "Un asesor te llama hoy para coordinar visitas 📞" : "Un asesor te escribe para mostrarte más opciones 🙌"}`
          : `¡Gracias, ${first}! Ahora no tengo publicada una opción exacta, pero un asesor te escribe con propiedades que todavía no subimos 🙌`,
        1100,
      );
    }
    setStep("done");
  }

  async function send(text: string) {
    const t = text.trim();
    if (!t || typing) return;
    setInput("");
    if (step === "name") {
      addUser(t);
      setStep("chat");
      await finish(t);
      return;
    }
    const history = addUser(t);
    setTyping(true);
    try {
      const res = await fetch("/api/demo-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business: "inmobiliaria", messages: history.map(({ role, text }) => ({ role, text })) }),
      });
      const data = await res.json();
      setMsgs((m) => [...m, { role: "assistant", text: data.reply ?? "Perdón, ¿me lo repetís?", time: now() }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", text: "Uy, se me cortó la conexión. ¿Me lo repetís?", time: now() }]);
    } finally {
      setTyping(false);
    }
  }

  const chip = "shrink-0 rounded-full border border-[#25d366]/40 bg-white px-3 py-1.5 text-sm font-medium text-[#075e54] shadow-sm transition hover:bg-[#e7fce9]";

  const chips = () => {
    switch (step) {
      case "op":
      case "done":
        return (
          <>
            <button className={chip} onClick={() => (step === "done" ? reset() : choose("Quiero comprar", { op: "comprar" }, "zone", "¡Genial! ¿En qué zona te gustaría?"))}>
              {step === "done" ? "🔄 Probar otra consulta" : "🏠 Comprar"}
            </button>
            {step === "op" && (
              <>
                <button className={chip} onClick={() => choose("Quiero alquilar", { op: "alquilar" }, "zone", "¡Perfecto! ¿En qué zona buscás?")}>🔑 Alquilar</button>
                <button className={chip} onClick={() => choose("Quiero vender o tasar", { op: "vender" }, "type", "¡Buenísimo! Hacemos tasaciones sin cargo. ¿Qué tipo de propiedad es?")}>💰 Vender o tasar</button>
              </>
            )}
          </>
        );
      case "zone":
        return inmo.zones.map((z) => (
          <button key={z} className={chip} onClick={() => choose(z, { zone: z }, lead.op === "vender" ? "timing" : "budget", lead.op === "vender" ? "¿Para cuándo pensás vender?" : "¿Qué presupuesto manejás?")}>{z}</button>
        ));
      case "type":
        return TYPES.map((x) => (
          <button key={x} className={chip} onClick={() => choose(x, { propType: x }, "zone", "¿En qué zona está?")}>{x}</button>
        ));
      case "budget":
        return budgets[lead.op === "alquilar" ? "alquilar" : "comprar"].map((b) => (
          <button key={b.label} className={chip} onClick={() => choose(b.label, { budget: b.label, budgetMax: b.max }, "rooms", "¿Cuántos ambientes necesitás?")}>{b.label}</button>
        ));
      case "rooms":
        return [2, 3, 4].map((r) => (
          <button key={r} className={chip} onClick={() => choose(r === 4 ? "4 o más" : `${r} ambientes`, { rooms: r }, "timing", lead.op === "alquilar" ? "¿Para cuándo necesitás mudarte?" : "¿Para cuándo pensás comprar?")}>
            {r === 4 ? "4 o más" : `${r} amb.`}
          </button>
        ));
      case "timing":
        return TIMING.map((x) => (
          <button key={x.label} className={chip} onClick={() => choose(x.label, { timing: x.label }, lead.op === "comprar" ? "payment" : "name", lead.op === "comprar" ? "¿Cómo pensás pagarla?" : "¡Listo! ¿Me decís tu nombre para que te contacte un asesor?")}>
            {x.label}
          </button>
        ));
      case "payment":
        return PAYMENT.map((x) => (
          <button key={x.label} className={chip} onClick={() => choose(x.label, { payment: x.label }, "name", "¡Listo! ¿Me decís tu nombre para que te contacte un asesor?")}>{x.label}</button>
        ));
      default:
        return null;
    }
  };

  const s = score(lead);
  const allRows: [string, string | undefined, Op[]][] = [
    ["Nombre", lead.name, ["comprar", "alquilar", "vender"]],
    ["Operación", lead.op && OP_LABEL[lead.op], ["comprar", "alquilar", "vender"]],
    ["Tipo de propiedad", lead.propType, ["vender"]],
    ["Zona", lead.zone, ["comprar", "alquilar", "vender"]],
    ["Presupuesto", lead.budget, ["comprar", "alquilar"]],
    ["Ambientes", lead.rooms ? (lead.rooms >= 4 ? "4 o más" : String(lead.rooms)) : undefined, ["comprar", "alquilar"]],
    ["Plazo", lead.timing, ["comprar", "alquilar", "vender"]],
    ["Forma de pago", lead.payment, ["comprar"]],
  ];
  const rows = allRows.filter(([, , ops]) => !lead.op || ops.includes(lead.op));

  return (
    <div className="grid w-full min-w-0 items-start gap-6 lg:grid-cols-[420px_minmax(0,1fr)]">
      {/* Chat */}
      <div className="mx-auto flex h-[min(680px,calc(100dvh-7rem))] w-full min-w-0 max-w-[420px] flex-col overflow-hidden rounded-[2rem] border-[6px] border-ink bg-[#efeae2] shadow-2xl shadow-ink/20">
        <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sky-100 text-sm font-bold text-sky-700">{inmo.initials}</div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold leading-tight">{inmo.name}</p>
            <p className="text-xs text-white/80">{typing ? "escribiendo…" : "en línea"}</p>
          </div>
          <button onClick={reset} className="rounded-full px-2 py-1 text-xs text-white/80 hover:bg-white/10">Reiniciar</button>
        </div>
        <div ref={scroller} className="flex-1 space-y-2 overflow-y-auto px-3 py-4" aria-live="polite">
          <p className="mx-auto mb-2 w-fit rounded-md bg-[#fff5c4] px-3 py-1 text-center text-[11px] text-[#54656f]">
            🔒 Demo de una inmobiliaria ficticia. Escribe como si buscaras una propiedad.
          </p>
          {msgs.map((m, i) => (
            <div key={i} className={`w-fit max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-[15px] leading-snug shadow-sm ${m.role === "user" ? "ml-auto rounded-tr-none bg-[#d9fdd3]" : "rounded-tl-none bg-white"}`}>
              {m.text}
              <span className="ml-2 inline-block translate-y-1 text-[10px] text-[#667781]">{m.time}</span>
            </div>
          ))}
          {typing && (
            <div className="flex w-fit gap-1 rounded-lg rounded-tl-none bg-white px-3 py-3 shadow-sm" aria-label="Escribiendo">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-[#8696a0]" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          )}
        </div>
        {!typing && <div className="flex gap-2 overflow-x-auto px-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{chips()}</div>}
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 bg-[#f0f2f5] px-3 py-2.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={300}
            placeholder={step === "name" ? "Escribí tu nombre" : "Escribí un mensaje"}
            aria-label="Mensaje"
            className="min-w-0 flex-1 rounded-full bg-white px-4 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#25d366]/50"
          />
          <button type="submit" disabled={!input.trim() || typing} aria-label="Enviar" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#00a884] text-white transition disabled:opacity-40">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" /></svg>
          </button>
        </form>
      </div>

      {/* Lo que ve el equipo de ventas */}
      <div className="min-w-0 rounded-[1.5rem] border border-line bg-white p-5 shadow-xl shadow-ink/5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">Lo que ve tu equipo de ventas</p>
            <h3 className="mt-1 text-xl font-extrabold">Ficha del cliente en el CRM</h3>
          </div>
          <span className={`rounded-full px-3 py-1 text-sm font-bold ${s ? s.color : "bg-soft text-muted"}`}>{s ? `🔥 ${s.label}` : "Calificando…"}</span>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="min-w-0 border-b border-line pb-2">
              <dt className="text-xs text-muted">{k}</dt>
              <dd className={`break-words font-semibold ${v ? "text-ink" : "text-muted/50"}`}>{v ?? "—"}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 rounded-xl bg-soft p-4 text-sm">
          <p className="font-semibold">Próximo paso automático</p>
          <p className="mt-1 text-muted">{step === "done" && s ? s.next : "Se completa cuando termina la conversación."}</p>
          {step === "done" && (
            <ul className="mt-3 space-y-1.5 text-ink">
              <li>✅ Cliente cargado en el CRM</li>
              <li>✅ Aviso por WhatsApp al asesor de {lead.zone}</li>
              <li>✅ Seguimiento programado si no responde</li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
