import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BissaCycle – Collecte et recyclage des déchets industriels",
  description: "Collecte et recyclage de déchets industriels, plastique, carton et papier : BissaCycle, atelier de valorisation à Chettia (Chlef).",
  alternates: { canonical: "/bissacycle", languages: { fr: "/bissacycle", ar: "/ar/bissacycle" } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}