import type { Metadata } from "next";
import ActualitesPage from "../components/ActualitesPage";

const title = "Actualités : réglementation et gestion des déchets";
const description = "Articles courts sur l'autorisation d'exploitation, les études environnementales et la gestion des déchets des entreprises en Algérie.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/actualites", languages: { fr: "/actualites", ar: "/ar/actualites" } },
  openGraph: { type: "website", locale: "fr_DZ", url: "https://www.bissa-env.com/actualites", siteName: "Bissa Environnement", title, description },
};

export default function Page() {
  return <ActualitesPage lang="fr" />;
}
