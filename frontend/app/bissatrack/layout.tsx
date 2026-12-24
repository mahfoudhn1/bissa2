import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BissaLink – Traçabilité des déchets et reporting RSE",
  description: "BissaLink aide les entreprises à suivre leurs déchets et à préparer leur reporting RSE et environnemental.",
  alternates: { canonical: "/bissatrack", languages: { fr: "/bissatrack", ar: "/ar/bissatrack" } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}