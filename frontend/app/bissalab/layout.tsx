import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BissaLab – Bureau d'études environnementales agréé (EIE, EDD, PII)",
  description: "Études d'impact (EIE), études de danger (EDD), notices d'impact, plans d'intervention (PII) et audits environnementaux. Bureau d'études agréé, partout en Algérie.",
  alternates: { canonical: "/bissalab", languages: { fr: "/bissalab", ar: "/ar/bissalab" } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}