"use client";

import { useState, type FormEvent } from "react";
import { brand, contact } from "@/lib/content";
import { waLink } from "@/lib/links";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { Logo } from "./Logo";

export function Contact() {
  const [form, setForm] = useState({ name: "", business: "", city: "", interest: contact.interests[0] });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text =
      `Hola, quiero un diagnóstico gratis.\n` +
      `Nombre: ${form.name}\nNegocio: ${form.business}\nCiudad: ${form.city}\nMe interesa: ${form.interest}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  const input = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/40 outline-none focus:border-brand";

  return (
    <section id="contacto" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{contact.title}</h2>
          <p className="mt-4 max-w-md text-lg text-white/70">{contact.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-ink">
              <WhatsAppIcon /> WhatsApp
            </a>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold">
              <InstagramIcon /> {brand.instagramHandle}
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
            <WhatsAppIcon /> {contact.submit}
          </button>
        </form>
      </div>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-white/60 sm:flex-row">
          <span className="[&_span]:text-white"><Logo /></span>
          <span>© {new Date().getFullYear()} Vitrina Local · Marketing digital para negocios locales</span>
        </div>
      </footer>
    </section>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed right-4 bottom-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-ink shadow-xl shadow-ink/20 transition hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
