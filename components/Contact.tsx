"use client";

import { useState, type FormEvent } from "react";
import { brand, contact } from "@/lib/content";
import { contactLabel, contactLink, hasWhatsApp, mailLink, waContactLink, waLink } from "@/lib/links";
import { ContactIcon, InstagramIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from "./Icons";
import { Logo } from "./Logo";

export function Contact() {
  const [form, setForm] = useState({ name: "", business: "", city: "", interest: contact.interests[0] });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const body =
      `Hola, quiero un diagnóstico gratis.\n\n` +
      `Nombre: ${form.name}\nNegocio: ${form.business}\nCiudad: ${form.city}\nMe interesa: ${form.interest}`;
    if (hasWhatsApp) window.open(waLink(body), "_blank", "noopener,noreferrer");
    else window.location.href = mailLink(`Diagnóstico gratis – ${form.business}`, body);
  };

  const input = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/40 outline-none focus:border-brand";

  return (
    <section id="contacto" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{contact.title}</h2>
          <p className="mt-4 max-w-md text-lg text-white/70">{contact.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {!hasWhatsApp && brand.whatsappContact && (
              <a href={waContactLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-ink">
                <WhatsAppIcon /> {brand.whatsappContactLabel}
              </a>
            )}
            {hasWhatsApp && (
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-ink">
                <WhatsAppIcon /> WhatsApp
              </a>
            )}
            <a href={brand.instagramDM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] px-5 py-3 font-semibold text-white">
              <InstagramIcon /> {brand.instagramHandle}
            </a>
            <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold">
              <MailIcon /> {brand.email}
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4 rounded-2xl bg-white/5 p-6 sm:p-8">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">{contact.fields.name}</span>
            <input id="name" required value={form.name} onChange={set("name")} className={input} autoComplete="name" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">{contact.fields.business}</span>
            <input id="business" required value={form.business} onChange={set("business")} className={input} autoComplete="organization" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">{contact.fields.city}</span>
            <input id="city" required value={form.city} onChange={set("city")} className={input} autoComplete="address-level2" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">{contact.fields.interest}</span>
            <select id="interest" value={form.interest} onChange={set("interest")} className={`${input} [&>option]:text-ink`}>
              {contact.interests.map((i) => (
                <option key={i}>{i}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 font-semibold transition hover:bg-brand-dark">
            {hasWhatsApp ? <WhatsAppIcon /> : <MailIcon />} {contact.submit}
          </button>
          {!hasWhatsApp && <p className="text-center text-xs text-white/50">Se abrirá tu app de correo con los datos cargados.</p>}
        </form>
      </div>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 pt-8 pb-24 text-center text-sm text-white/60 sm:flex-row sm:pb-8 sm:text-left">
          <span className="[&_span]:text-white"><Logo /></span>
          <nav aria-label="Redes" className="flex items-center gap-4">
            <a href="/demo" className="font-semibold text-white/80 hover:text-white">Demo</a>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white"><InstagramIcon /></a>
            <a href={brand.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white"><LinkedInIcon /></a>
            <a href={waContactLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-white"><WhatsAppIcon /></a>
          </nav>
          <span>© {new Date().getFullYear()} Vitrina Local · Marketing digital para negocios locales</span>
        </div>
      </footer>
    </section>
  );
}

export function FloatingContact() {
  return (
    <a
      href={contactLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escríbenos por ${contactLabel}`}
      className={`fixed right-4 bottom-4 z-50 grid h-14 w-14 place-items-center rounded-full text-white shadow-xl shadow-ink/20 transition hover:scale-105 sm:right-6 sm:bottom-6 ${
        hasWhatsApp ? "bg-[#25D366] text-ink" : "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]"
      }`}
    >
      <ContactIcon className="h-7 w-7" />
    </a>
  );
}
