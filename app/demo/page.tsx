import type { Metadata } from "next";
import { DemoChat } from "@/components/DemoChat";
import { ContactIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { contactLabel, contactLink } from "@/lib/links";

export const metadata: Metadata = {
  title: "Demo: asistente de IA para turnos | Vitrina Local",
  description: "Probá cómo un asistente de IA responde consultas y reserva turnos para un negocio, las 24 horas.",
};

const features = [
  "Responde precios, horarios y dirección al instante, también de noche y los fines de semana.",
  "Reserva turnos mostrando solo los horarios libres.",
  "Pide la seña y manda recordatorios para que no falten.",
  "Cuando hace falta, deriva la charla a una persona del equipo.",
];

export default function DemoPage() {
  return (
    <main className="min-h-dvh bg-gradient-to-b from-brand-soft/60 to-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="/" aria-label="Vitrina Local, inicio"><Logo /></a>
        <a href="/" className="text-sm font-semibold text-muted hover:text-ink">← Volver al sitio</a>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 pb-16 pt-2 lg:grid-cols-[minmax(0,1fr)_440px] lg:pt-8">
        <section className="order-2 min-w-0 lg:order-1">
          <p className="inline-block rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-dark">Demo en vivo</p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Tu negocio atendiendo y dando turnos, aunque no estés disponible.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Esto es una demo con <strong className="text-ink">Estética Luna</strong>, un negocio inventado. Escríbele como si fueras un cliente: pregunta precios o pide un turno.
          </p>
          <ul className="mt-6 space-y-3">
            {features.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-white">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-line bg-white p-5 shadow-sm">
            <p className="font-bold">¿Quieres uno así para tu negocio?</p>
            <p className="mt-1 text-sm text-muted">Lo adaptamos a tus servicios, precios y horarios, y lo conectamos a tu WhatsApp.</p>
            <a href={contactLink("Hola, vi la demo del asistente y quiero uno para mi negocio.")} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark">
              <ContactIcon /> Escríbenos por {contactLabel}
            </a>
          </div>
        </section>

        <div className="order-1 min-w-0 lg:order-2">
          <DemoChat />
        </div>
      </div>
    </main>
  );
}
