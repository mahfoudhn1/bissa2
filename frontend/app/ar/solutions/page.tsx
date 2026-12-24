import type { Metadata } from "next";
import SolutionsPage from "../../solutions/page";

export const metadata: Metadata = {
  title: "حلولنا البيئية للمؤسسات الصناعية",
  description: "التشخيص والتكوين على الفرز والجمع والتثمين والتتبع: مرافقة بيسا للبيئة للمؤسسات في الجزائر.",
  alternates: { canonical: "/ar/solutions", languages: { fr: "/solutions", ar: "/ar/solutions" } },
  openGraph: { type: "website", locale: "ar_DZ", url: "https://www.bissa-env.com/ar/solutions", siteName: "Bissa Environnement", title: "حلولنا البيئية للمؤسسات الصناعية", description: "التشخيص والتكوين على الفرز والجمع والتثمين والتتبع: مرافقة بيسا للبيئة للمؤسسات في الجزائر." },
};

export default function Page() {
  return <SolutionsPage />;
}
