import type { Metadata } from "next";
import SecteursPage from "../components/SecteursPage";

const title = "Gestion des déchets par secteur : bureaux, commerces, industrie";
const description = "Tri, collecte et recyclage adaptés aux bureaux, commerces, usines et parcs de loisirs, et études environnementales pour les projets. Chettia (Chlef) et partout en Algérie.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/secteurs", languages: { fr: "/secteurs", ar: "/ar/secteurs" } },
  openGraph: { type: "website", locale: "fr_DZ", url: "https://www.bissa-env.com/secteurs", siteName: "Bissa Environnement", title, description },
};

export default function Page() {
  return <SecteursPage lang="fr" />;
}
