import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos solutions environnementales pour les industriels",
  alternates: { canonical: "/solutions" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}