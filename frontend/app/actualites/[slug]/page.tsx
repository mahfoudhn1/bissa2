import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "../../components/ArticlePage";
import { articles } from "../../articles";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  const { title, description } = a.fr;
  return {
    title,
    description,
    alternates: { canonical: `/actualites/${slug}`, languages: { fr: `/actualites/${slug}`, ar: `/ar/actualites/${slug}` } },
    openGraph: { type: "article", locale: "fr_DZ", url: `https://www.bissa-env.com/actualites/${slug}`, siteName: "Bissa Environnement", title, description, images: [{ url: a.cover, width: 980, height: 581, alt: a.fr.coverAlt, type: "image/jpeg" }] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((x) => x.slug === slug);
  if (!article) notFound();
  return <ArticlePage article={article} lang="fr" />;
}
