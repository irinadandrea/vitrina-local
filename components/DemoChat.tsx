"use client";

import { useEffect, useRef, useState } from "react";
import { BOOKING_INTENT, HUMAN_INTENT, SLOTS, demoBusiness, peso, priceList, services, type Service } from "@/lib/demo";

type Msg = { role: "user" | "assistant"; text: string; time: string };
type Mode = "chat" | "service" | "day" | "time" | "name" | "done";
type Day = { key: string; label: string; long: string; dow: number };

const now = () => new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// Feriados en los que el negocio cierra (mes-día)
const CLOSED = ["12-25", "1-1", "5-1", "7-9"];
const WEEKDAYS: [RegExp, number][] = [[/lunes/i, 1], [/martes/i, 2], [/mi[eé]rcoles/i, 3], [/jueves/i, 4], [/viernes/i, 5], [/s[aá]bado/i, 6]];

// Próximos 6 días hábiles (lunes a sábado), desde mañana
function nextDays(): Day[] {
  const out: Day[] = [];
  const d = new Date();
  while (out.length < 6) {
    d.setDate(d.getDate() + 1);
    const md = `${d.getMonth() + 1}-${d.getDate()}`;
    if (d.getDay() === 0 || CLOSED.includes(md)) continue;
    const wd = d.toLocaleDateString("es-AR", { weekday: "short" }).replace(".", "").slice(0, 3);
    const short = `${wd} ${d.getDate()}/${d.getMonth() + 1}`;
    const long = d.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" }).replace(",", "");
    out.push({ key: d.toISOString().slice(0, 10), label: cap(short), long, dow: d.getDay() });
  }
  return out;
}

// Algunos horarios aparecen ocupados para que se vea realista
function freeSlots(dayKey: string) {
  return SLOTS.filter((s) => {
    let h = 0;
    for (const c of dayKey + s) h = (h * 31 + c.charCodeAt(0)) % 997;
    return h % 3 !== 0;
  });
}

const WELCOME = "¡Hola! 👋 Soy el asistente virtual de Estética Luna. Te puedo pasar precios, horarios o reservarte un turno en un minuto. ¿En qué te ayudo?";

export function DemoChat() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [mode, setMode] = useState<Mode>("chat");
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [days] = useState(nextDays);
  const booking = useRef<{ service?: Service; day?: Day; time?: string }>({});
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMsgs([{ role: "assistant", text: WELCOME, time: now() }]);
  }, []);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, mode]);

  const say = (text: string, delay = 700) =>
    new Promise<void>((resolve) => {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMsgs((m) => [...m, { role: "assistant", text, time: now() }]);
        resolve();
      }, delay);
    });

  const addUser = (text: string) => {
    const next = [...msgs, { role: "user" as const, text, time: now() }];
    setMsgs(next);
    return next;
  };

  async function showTimes(d: Day) {
    booking.current.day = d;
    const free = freeSlots(d.key);
    if (!free.length) {
      await say(`Uh, el ${d.long} ya está completo. ¿Probamos con otro día?`);
      setMode("day");
      return;
    }
    await say(`Para el ${d.long} tengo libres estos horarios 👇 (los demás ya están reservados)`);
    setMode("time");
  }

  async function startBooking(preset?: Service, dayHint?: Day) {
    booking.current = {};
    if (preset) {
      booking.current.service = preset;
      if (dayHint) {
        await say(`¡Genial! ${preset.name} (${peso(preset.price)}).`);
        await showTimes(dayHint);
        return;
      }
      await say(`¡Genial! ${preset.name} (${peso(preset.price)}). ¿Qué día te queda mejor?`);
      setMode("day");
    } else {
      await say("¡Dale! ¿Qué servicio te querés hacer? 😊");
      setMode("service");
    }
  }

  async function pickService(s: Service) {
    addUser(s.name);
    setMode("chat");
    booking.current.service = s;
    await say(`Perfecto, ${s.name} (${peso(s.price)}, unos ${s.minutes} min). ¿Qué día te queda mejor?`);
    setMode("day");
  }

  async function pickDay(d: Day) {
    addUser(d.label);
    setMode("chat");
    await showTimes(d);
  }

  async function pickTime(t: string) {
    addUser(t);
    setMode("chat");
    booking.current.time = t;
    await say("¡Bárbaro! ¿A nombre de quién lo reservo?");
    setMode("name");
  }

  async function confirm(name: string) {
    const { service, day, time } = booking.current;
    setMode("chat");
    if (!service || !day || !time) return;
    const first = cap(name.trim().split(/\s+/)[0] ?? "");
    await say(
      `¡Listo, ${first}! ✅ Te reservé:\n\n💆 ${service.name}\n📅 ${cap(day.long)}, ${time} hs\n📍 ${demoBusiness.address.replace(" (dirección de ejemplo)", "")}\n💵 ${peso(service.price)}\n\nPara confirmarlo te pedimos una seña de ${peso(Math.round(service.price * 0.2))} por transferencia. El día anterior te mando un recordatorio. ¡Te esperamos! 💕`,
      1100,
    );
    setMode("done");
  }

  async function human() {
    await say("¡Claro! Le paso tu consulta a Luna, la dueña, y te responde personalmente en un rato 🙌 Mientras tanto, si querés, te sigo ayudando yo.");
  }

  async function quick(label: string, action: () => Promise<void>) {
    if (typing) return;
    addUser(label);
    setMode("chat");
    await action();
  }

  async function send(text: string) {
    const t = text.trim();
    if (!t || typing) return;
    setInput("");

    if (mode === "name") {
      addUser(t);
      await confirm(t);
      return;
    }

    const history = addUser(t);
    setMode("chat");

    const service = services.find((s) => s.keywords.test(t.toLowerCase()));
    const dow = WEEKDAYS.find(([re]) => re.test(t))?.[1];
    const dayHint = dow ? days.find((d) => d.dow === dow) : undefined;
    if (BOOKING_INTENT.test(t)) return startBooking(service, dayHint);
    if (HUMAN_INTENT.test(t)) return human();

    setTyping(true);
    try {
      const res = await fetch("/api/demo-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map(({ role, text }) => ({ role, text })) }),
      });
      const data = await res.json();
      setTyping(false);
      setMsgs((m) => [...m, { role: "assistant", text: data.reply ?? "Perdón, no te entendí. ¿Me lo repetís?", time: now() }]);
    } catch {
      setTyping(false);
      setMsgs((m) => [...m, { role: "assistant", text: "Uy, se me cortó la conexión. ¿Me lo repetís?", time: now() }]);
    }
  }

  const chip = "shrink-0 rounded-full border border-[#25d366]/40 bg-white px-3 py-1.5 text-sm font-medium text-[#075e54] shadow-sm transition hover:bg-[#e7fce9] disabled:opacity-50";

  return (
    <div className="mx-auto flex h-[min(720px,calc(100dvh-7rem))] w-full min-w-0 max-w-[420px] flex-col overflow-hidden rounded-[2rem] border-[6px] border-ink bg-[#efeae2] shadow-2xl shadow-ink/20">
      {/* Barra superior estilo WhatsApp */}
      <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose-100 text-sm font-bold text-rose-600">{demoBusiness.initials}</div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold leading-tight">{demoBusiness.name}</p>
          <p className="text-xs text-white/80">{typing ? "escribiendo…" : "en línea"}</p>
        </div>
        <button
          onClick={() => {
            setMsgs([{ role: "assistant", text: WELCOME, time: now() }]);
            setMode("chat");
            booking.current = {};
          }}
          className="rounded-full px-2 py-1 text-xs text-white/80 hover:bg-white/10"
        >
          Reiniciar
        </button>
      </div>

      {/* Mensajes */}
      <div ref={scroller} className="flex-1 space-y-2 overflow-y-auto px-3 py-4" aria-live="polite">
        <p className="mx-auto mb-2 w-fit rounded-md bg-[#fff5c4] px-3 py-1 text-center text-[11px] text-[#54656f]">
          🔒 Demo de un negocio ficticio. Prueba escribir como si fueras un cliente.
        </p>
        {msgs.map((m, i) => (
          <div
            key={i}
            className={`w-fit max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-[15px] leading-snug shadow-sm ${
              m.role === "user" ? "ml-auto rounded-tr-none bg-[#d9fdd3]" : "rounded-tl-none bg-white"
            }`}
          >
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

      {/* Opciones rápidas */}
      {!typing && (
        <div className="flex gap-2 overflow-x-auto px-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {mode === "chat" || mode === "done" ? (
            <>
              <button className={chip} onClick={() => quick("Reservar turno", () => startBooking())}>📅 Reservar turno</button>
              <button className={chip} onClick={() => quick("¿Precios?", () => say(`¡Claro! Estos son nuestros precios:\n\n${priceList()}\n\n¿Te interesa alguno?`))}>💲 Precios</button>
              <button className={chip} onClick={() => quick("¿Qué horarios tienen?", () => say(`Atendemos de ${demoBusiness.hours}.`))}>🕘 Horarios</button>
              <button className={chip} onClick={() => quick("¿Dónde están?", () => say(`Estamos en ${demoBusiness.address} 📍`))}>📍 Dirección</button>
              <button className={chip} onClick={() => quick("Quiero hablar con una persona", human)}>🙋 Hablar con una persona</button>
            </>
          ) : mode === "service" ? (
            services.map((s) => (
              <button key={s.id} className={chip} onClick={() => pickService(s)}>{s.name}</button>
            ))
          ) : mode === "day" ? (
            days.map((d) => (
              <button key={d.key} className={chip} onClick={() => pickDay(d)}>{d.label}</button>
            ))
          ) : mode === "time" && booking.current.day ? (
            freeSlots(booking.current.day.key).map((t) => (
              <button key={t} className={chip} onClick={() => pickTime(t)}>{t}</button>
            ))
          ) : null}
        </div>
      )}

      {/* Caja de texto */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 bg-[#f0f2f5] px-3 py-2.5"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={300}
          placeholder={mode === "name" ? "Escribí tu nombre" : "Escribí un mensaje"}
          aria-label="Mensaje"
          className="min-w-0 flex-1 rounded-full bg-white px-4 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#25d366]/50"
        />
        <button type="submit" disabled={!input.trim() || typing} aria-label="Enviar" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#00a884] text-white transition disabled:opacity-40">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10l12.6 2-12.6 2z" /></svg>
        </button>
      </form>
    </div>
  );
}
