import { brand } from "./content";

export const waLink = (text = "Hola, quiero pedir un diagnóstico gratis para mi negocio.") =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;
