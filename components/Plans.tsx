"use client";

import { useEffect, useState } from "react";
import { plans, pricingNotes } from "@/lib/content";
import { contactLink } from "@/lib/links";
import { CheckIcon } from "./Icons";

type Cur = "ars" | "usd";

const fmt = (n: number, cur: Cur) =>
  cur === "ars" ? `$${n.toLocaleString("es-AR")}` : `USD ${n.toLocaleString("en-US")}`;

export function Plans() {
  const [cur, setCur] = useState<Cur>("ars");

  // Si la visita no es desde Argentina, mostramos dólares por defecto
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (!tz.includes("Argentina") && tz !== "America/Buenos_Aires") setCur("usd");
    } catch {}
  }, []);

  return (
    <section id="planes" className="mx-auto max-w-6xl px-5 py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-semibold text-brand">Planes</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">Elige cómo quieres crecer</h2>
          <p className="mt-3 text-muted">Abono mensual, sin permanencia. Pago único de alta al comenzar.</p>
        </div>
        <div className="flex w-fit rounded-full border border-line p-1 text-sm font-semibold" role="group" aria-label="Moneda">
          {(["ars", "usd"] as Cur[]).map((c) => (
            <button
              key={c}
              onClick={() => setCur(c)}
              aria-pressed={cur === c}
              className={`rounded-full px-4 py-2 transition ${cur === c ? "bg-ink text-white" : "text-muted hover:text-ink"}`}
            >
              {c === "ars" ? "🇦🇷 Pesos" : "🌎 Dólares"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((p) => (
          <article
            key={p.name}
            className={`flex flex-col rounded-2xl border p-7 ${p.featured ? "border-brand bg-ink text-white shadow-2xl shadow-brand/20 lg:col-span-2" : "border-line"}`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-bold">{p.name}</h3>
              {p.featured && <span className="rounded-full bg-star px-2.5 py-0.5 text-xs font-bold text-ink">Más completo</span>}
            </div>
            <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-muted"}`}>{p.for}</p>
            <p className="mt-6">
              <span className="text-4xl font-extrabold tracking-tight">{fmt(p.monthly[cur], cur)}</span>
              <span className={p.featured ? "text-white/70" : "text-muted"}> /mes</span>
            </p>
            <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-muted"}`}>Alta única: {fmt(p.setup[cur], cur)}</p>
            {p.extra && <p className={`mt-1 text-xs ${p.featured ? "text-white/60" : "text-muted"}`}>{p.extra}</p>}
            <ul className="mt-6 flex-1 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm">
                  <CheckIcon className={`h-5 w-5 shrink-0 ${p.featured ? "text-star" : "text-brand"}`} /> {f}
                </li>
              ))}
            </ul>
            <a
              href={contactLink(`Hola, me interesa el plan ${p.name} de Vitrina Local.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-7 rounded-full px-5 py-3 text-center font-semibold transition ${p.featured ? "bg-brand text-white hover:bg-brand-dark" : "border border-line hover:border-ink"}`}
            >
              Quiero este plan
            </a>
          </article>
        ))}
      </div>

      <div className="mt-8 space-y-1 text-sm text-muted">
        <p>{cur === "ars" ? pricingNotes.ars : pricingNotes.usd}</p>
        <p className="font-semibold text-brand-dark">⭐ {pricingNotes.pilot}</p>
      </div>
    </section>
  );
}
