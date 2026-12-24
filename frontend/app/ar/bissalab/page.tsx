import type { Metadata } from "next";
import BissaLabPage from "../../bissalab/page";

export const metadata: Metadata = {
  title: "BissaLab – مكتب دراسات بيئية معتمد: دراسة التأثير ودراسة الخطر",
  description: "دراسة التأثير على البيئة، دراسة الخطر، موجز التأثير، المخطط الداخلي للتدخل والمراجعة البيئية. مكتب دراسات معتمد في الجزائر.",
  alternates: { canonical: "/ar/bissalab", languages: { fr: "/bissalab", ar: "/ar/bissalab" } },
  openGraph: { type: "website", locale: "ar_DZ", url: "https://www.bissa-env.com/ar/bissalab", siteName: "Bissa Environnement", title: "BissaLab – مكتب دراسات بيئية معتمد: دراسة التأثير ودراسة الخطر", description: "دراسة التأثير على البيئة، دراسة الخطر، موجز التأثير، المخطط الداخلي للتدخل والمراجعة البيئية. مكتب دراسات معتمد في الجزائر." },
};

export default function Page() {
  return <BissaLabPage />;
}
