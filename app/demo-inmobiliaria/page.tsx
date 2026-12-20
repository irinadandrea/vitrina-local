import type { Metadata } from "next";
import { LeadDemo } from "@/components/LeadDemo";
import { ContactIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { contactLabel, contactLink } from "@/lib/links";

export const metadata: Metadata = {
  title: "Demo: IA que califica clientes para inmobiliarias | Vitrina Local",
  description: "Mira cómo un asistente de IA responde consultas, califica a cada cliente y lo pasa al equipo de ventas con todos los datos.",
};

const steps = [
  { n: "1", t: "Captar", d: "Responde al instante cada consulta que llega por tus anuncios, la web o WhatsApp, de día y de noche." },
  { n: "2", t: "Calificar", d: "Pregunta zona, presupuesto, plazo y forma de pago, y marca a cada cliente como caliente, tibio o frío." },
  { n: "3", t: "Cerrar", d: "Carga la ficha en tu CRM, avisa al asesor que corresponde y hace el seguimiento si el cliente no responde." },
];

export default function DemoInmoPage() {
  return (
    <main className="min-h-dvh bg-gradient-to-b from-brand-soft/60 to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="/" aria-label="Vitrina Local, inicio"><Logo /></a>
        <a href="/" className="text-sm font-semibold text-muted hover:text-ink">← Volver al sitio</a>
      </header>

      <section className="mx-auto max-w-6xl px-5 pt-2 pb-10 lg:pt-8">
        <p className="inline-block rounded-full bg-ink px-3 py-1 text-sm font-semibold text-white">Vitrina Pro · Demo en vivo</p>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          Que ninguna consulta se enfríe antes de que tu equipo la atienda.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Demo con <strong className="text-ink">Horizonte Propiedades</strong>, una inmobiliaria inventada. Responde como si buscaras una casa y mira cómo se arma la ficha del cliente para el equipo de ventas.
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-14">
        <LeadDemo />
      </div>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Método 3C: captar, calificar y cerrar</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="rounded-2xl border border-line bg-white p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand font-bold text-white">{s.n}</span>
              <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
              <p className="mt-1 text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-xl font-bold">¿Tu empresa recibe consultas que no llegan a venta?</p>
            <p className="mt-1 text-white/70">Lo adaptamos a tus servicios, tu CRM y tu equipo comercial.</p>
          </div>
          <a href={contactLink("Hola, vi la demo para inmobiliarias y quiero algo así para mi empresa.")} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-3 font-semibold transition hover:bg-brand-dark">
            <ContactIcon /> Hablemos por {contactLabel}
          </a>
        </div>
      </section>
    </main>
  );
}
