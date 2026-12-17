// Génère automatiquement https://www.bissa-env.com/robots.txt
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard"] }],
    sitemap: "https://www.bissa-env.com/sitemap.xml",
    host: "https://www.bissa-env.com",
  };
}