import { problems, services, steps, type Service } from "@/lib/content";
import { AdsIcon, BotIcon, CheckIcon, StarIcon, WebIcon } from "./Icons";

const icons: Record<Service["icon"], typeof StarIcon> = { star: StarIcon, web: WebIcon, bot: BotIcon, ads: AdsIcon };

export function Problems() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-2xl font-bold sm:text-3xl">{problems.title}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {problems.items.map((p) => (
            <li key={p} className="flex gap-3 rounded-xl bg-white/5 p-5 text-white/85">
              <span className="mt-0.5 text-star">✕</span> {p}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-lg font-semibold">Todo eso tiene solución, y no necesitas saber de tecnología. 👇</p>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl px-5 py-24">
      <p className="font-semibold text-brand">Servicios</p>
      <h2 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">Todo lo que tu negocio necesita para crecer en internet</h2>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {services.map((s) => {
          const Icon = icons[s.icon];
          return (
            <article key={s.title} className="rounded-2xl border border-line p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-soft text-brand"><Icon /></span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm"><CheckIcon className="h-5 w-5 shrink-0 text-brand" /> {p}</li>
                ))}
              </ul>
              {s.demo && (
                <a href={s.demo} className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark">
                  Probar la demo en vivo →
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section id="como-funciona" className="bg-soft">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <p className="font-semibold text-brand">Cómo funciona</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">{steps.title}</h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.items.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-white p-7">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-bold text-white">{i + 1}</span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
