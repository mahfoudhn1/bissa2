"use client";

import { usePathname } from "next/navigation";
import { AR } from "./ar/translations";

// Les pages /ar/... réutilisent les composants français : t() traduit, l() adapte les liens.
export function useLang() {
  const pathname = usePathname() ?? "/";
  const isAr = pathname === "/ar" || pathname.startsWith("/ar/");

  const t = (fr: string) => (isAr ? AR[fr] ?? fr : fr);

  const l = (href: string) => {
    // la connexion et le tableau de bord n'existent qu'en français
    if (!isAr || !href.startsWith("/") || /^\/(login|register|dashboard)/.test(href)) return href;
    if (href === "/") return "/ar";
    return href.startsWith("/#") ? `/ar${href.slice(1)}` : `/ar${href}`;
  };

  let otherLang = isAr ? pathname.slice(3) || "/" : pathname === "/" ? "/ar" : `/ar${pathname}`;
  if (pathname === "/ar/rukhsat-istighlal") otherLang = "/bissalab";

  return { isAr, t, l, otherLang };
}
