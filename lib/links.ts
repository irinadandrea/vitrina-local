import { brand } from "./content";

const DEFAULT = "Hola, quiero pedir un diagnóstico gratis para mi negocio.";

export const hasWhatsApp = Boolean(brand.whatsapp);

export const waLink = (text = DEFAULT) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;

// Canal principal de contacto: WhatsApp si está configurado; si no, mensaje directo de Instagram.
export const contactLink = (text = DEFAULT) => (hasWhatsApp ? waLink(text) : brand.instagramDM);

// WhatsApp extra de contacto (se muestra además de Instagram)
export const waContactLink = (text = DEFAULT) =>
  `https://wa.me/${brand.whatsappContact}?text=${encodeURIComponent(text)}`;

export const contactLabel = hasWhatsApp ? "WhatsApp" : "Instagram";

export const mailLink = (subject: string, body: string) =>
  `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
