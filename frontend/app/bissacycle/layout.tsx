import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BissaCycle – Collecte et recyclage des déchets industriels",
  alternates: { canonical: "/bissacycle" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}