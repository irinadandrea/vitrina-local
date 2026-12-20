import { hero } from "@/lib/content";
import { contactLink } from "@/lib/links";
import { ContactIcon, StarIcon, WhatsAppIcon } from "./Icons";

function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="flex text-star" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5Z" /></svg>
      ))}
    </span>
  );
}

// Ilustración del servicio: ficha de Google + chat de WhatsApp con el asistente (datos de ejemplo)
function Showcase() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-soft via-white to-amber-50" />
      {/* Ficha de Google */}
      <div className="rounded-2xl border border-line bg-white p-5 shadow-xl shadow-ink/5">
        <div className="flex items-start gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-rose-100 text-lg font-bold text-rose-600">EL</div>
          <div className="min-w-0">
            <p className="font-bold">Estética Luna</p>
            <p className="text-sm text-muted">Centro de estética · Abierto ahora</p>
            <div className="mt-1 flex items-center gap-2 text-sm">
              <span className="font-bold">4,9</span>
              <Stars />
              <span className="text-muted">(128)</span>
            </div>
          </div>
        </div>
        <div className="mt-4 rounded-xl bg-soft p-3 text-sm">
          <div className="flex items-center gap-2">
            <Stars />
            <span className="text-xs text-muted">hace 2 días</span>
          </div>
          <p className="mt-1">“Súper atentas y me dieron turno al toque por WhatsApp.”</p>
          <p className="mt-2 border-l-2 border-brand pl-2 text-xs text-muted">Respuesta del propietario: ¡Gracias, Sofía! Te esperamos 💕</p>
        </div>
      </div>

      {/* Chat de WhatsApp */}
      <div className="relative z-10 -mt-6 ml-auto w-[88%] rounded-2xl border border-line bg-[#efeae2] p-4 shadow-xl shadow-ink/10">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#075e54]">
          <WhatsAppIcon className="h-4 w-4" /> Asistente IA · responde 24/7
        </p>
        <div className="space-y-2 text-sm">
          <p className="ml-auto w-fit max-w-[85%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2">Hola! ¿Tienen turno para limpieza facial el sábado? <span className="ml-1 text-[10px] text-muted">23:47</span></p>
          <p className="w-fit max-w-[85%] rounded-lg rounded-tl-none bg-white px-3 py-2">¡Hola! 😊 Sí, el sábado tenemos 10:00 y 15:30. La limpieza facial cuesta $25.000. ¿Te reservo alguno? <span className="ml-1 text-[10px] text-muted">23:47</span></p>
          <p className="ml-auto w-fit rounded-lg rounded-tr-none bg-[#d9fdd3] px-3 py-2">15:30 porfa 🙌 <span className="ml-1 text-[10px] text-muted">23:48</span></p>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        Ejemplo ilustrativo · <a href="/demo" className="font-semibold text-brand underline-offset-2 hover:underline">Pruébalo en vivo →</a>
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-20 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-dark">
            <StarIcon className="h-4 w-4" /> {hero.kicker}
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">{hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contactLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark">
              <ContactIcon /> {hero.cta}
            </a>
            <a href="#planes" className="rounded-full border border-line px-6 py-3.5 font-semibold transition hover:border-ink">{hero.secondary}</a>
          </div>
          <p className="mt-5 text-sm text-muted">{hero.note}</p>
        </div>
        <Showcase />
      </div>
    </section>
  );
}
