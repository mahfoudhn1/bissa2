import type { Metadata } from "next";
import BissaLinkPage from "../../bissatrack/page";

export const metadata: Metadata = {
  title: "BissaLink – تتبع النفايات والتقارير البيئية",
  description: "تساعد BissaLink المؤسسات على متابعة نفاياتها وإعداد تقاريرها البيئية.",
  alternates: { canonical: "/ar/bissatrack", languages: { fr: "/bissatrack", ar: "/ar/bissatrack" } },
  openGraph: { type: "website", locale: "ar_DZ", url: "https://www.bissa-env.com/ar/bissatrack", siteName: "Bissa Environnement", title: "BissaLink – تتبع النفايات والتقارير البيئية", description: "تساعد BissaLink المؤسسات على متابعة نفاياتها وإعداد تقاريرها البيئية." },
};

export default function Page() {
  return <BissaLinkPage />;
}
