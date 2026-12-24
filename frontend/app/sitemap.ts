// Génère automatiquement https://www.bissa-env.com/sitemap.xml
import type { MetadataRoute } from "next";

const BASE = "https://www.bissa-env.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`,           lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/ar`,         lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/autorisation-exploitation`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ar/autorisation-exploitation`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ar/bissalab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ar/bissacycle`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ar/bissatrack`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ar/solutions`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/bissalab`,   lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/bissacycle`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/bissatrack`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/solutions`,  lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/secteurs`,   lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ar/secteurs`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    // Ajouter /contact quand la page existera (actuellement 404)
  ];
}