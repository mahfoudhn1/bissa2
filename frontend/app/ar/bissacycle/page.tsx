import type { Metadata } from "next";
import BissaCyclePage from "../../bissacycle/page";

export const metadata: Metadata = {
  title: "BissaCycle – جمع النفايات الصناعية ورسكلتها",
  description: "جمع ورسكلة النفايات الصناعية والبلاستيك والكرتون والورق في ورشة التثمين بالشطية، ولاية الشلف.",
  alternates: { canonical: "/ar/bissacycle", languages: { fr: "/bissacycle", ar: "/ar/bissacycle" } },
  openGraph: { type: "website", locale: "ar_DZ", url: "https://www.bissa-env.com/ar/bissacycle", siteName: "Bissa Environnement", title: "BissaCycle – جمع النفايات الصناعية ورسكلتها", description: "جمع ورسكلة النفايات الصناعية والبلاستيك والكرتون والورق في ورشة التثمين بالشطية، ولاية الشلف." },
};

export default function Page() {
  return <BissaCyclePage />;
}
