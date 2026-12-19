"use client";

import { useState } from "react";
import { nav } from "@/lib/content";
import { contactLink } from "@/lib/links";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#inicio" aria-label="Vitrina Local, inicio"><Logo /></a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-ink">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={contactLink()} target="_blank" rel="noopener noreferrer" className="hidden rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark sm:inline-block">
            Diagnóstico gratis
          </a>
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden" aria-label="Abrir menú" aria-expanded={open}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line px-5 pb-3 md:hidden" aria-label="Menú móvil">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 font-medium last:border-0">{n.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
