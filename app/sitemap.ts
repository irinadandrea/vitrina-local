import type { MetadataRoute } from "next";
import { brand } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: brand.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${brand.url}/demo`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${brand.url}/demo-inmobiliaria`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  ];
}
