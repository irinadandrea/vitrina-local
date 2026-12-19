import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <section id="preguntas" className="bg-soft">
      <div className="mx-auto max-w-3xl px-5 py-24">
        <p className="font-semibold text-brand">Preguntas frecuentes</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">Lo que todos nos preguntan</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-white p-5 open:shadow-lg open:shadow-ink/5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-soft text-brand transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
