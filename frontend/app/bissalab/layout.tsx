import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BissaLab – Bureau d'études environnementales agréé (EIE, EDD, PII)",
  alternates: { canonical: "/bissalab" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}