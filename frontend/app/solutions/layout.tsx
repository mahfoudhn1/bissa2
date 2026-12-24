import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos solutions environnementales pour les industriels",
  description: "Diagnostic, formation au tri, collecte, valorisation et traçabilité : l'accompagnement de Bissa Environnement pour les entreprises en Algérie.",
  alternates: { canonical: "/solutions", languages: { fr: "/solutions", ar: "/ar/solutions" } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}