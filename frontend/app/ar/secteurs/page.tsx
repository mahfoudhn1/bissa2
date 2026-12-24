import type { Metadata } from "next";
import SecteursPage from "../../components/SecteursPage";

const title = "تسيير النفايات حسب القطاع: المكاتب والمتاجر والصناعة";
const description = "فرز وجمع ورسكلة النفايات للمكاتب والمتاجر والمصانع وحدائق التسلية، ودراسات بيئية للمشاريع. الشطية بالشلف وكامل التراب الوطني.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ar/secteurs", languages: { fr: "/secteurs", ar: "/ar/secteurs" } },
  openGraph: { type: "website", locale: "ar_DZ", url: "https://www.bissa-env.com/ar/secteurs", siteName: "Bissa Environnement", title, description },
};

export default function Page() {
  return <SecteursPage lang="ar" />;
}
