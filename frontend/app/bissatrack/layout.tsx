import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BissaLink – Traçabilité des déchets et reporting RSE",
  alternates: { canonical: "/bissatrack" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}