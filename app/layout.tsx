import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import { brand, hero } from "@/lib/content";
import "./globals.css";

const title = "Vitrina Local | Marketing digital para negocios locales";

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title,
  description: hero.text,
  keywords: ["reseñas Google", "Perfil de Empresa", "página web", "chatbot WhatsApp IA", "publicidad Instagram", "agencia de marketing", "negocios locales"],
  openGraph: { type: "website", locale: "es_AR", url: brand.url, title, description: hero.text, siteName: "Vitrina Local" },
  twitter: { card: "summary_large_image", title, description: hero.text },
};

export const viewport: Viewport = { themeColor: "#0d9488" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
