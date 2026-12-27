import type { Metadata } from "next";
import ActualitesPage from "../../components/ActualitesPage";

const title = "المستجدات: التنظيم وتسيير النفايات";
const description = "مقالات قصيرة حول رخصة الاستغلال والدراسات البيئية وتسيير نفايات المؤسسات في الجزائر.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ar/actualites", languages: { fr: "/actualites", ar: "/ar/actualites" } },
  openGraph: { type: "website", locale: "ar_DZ", url: "https://www.bissa-env.com/ar/actualites", siteName: "Bissa Environnement", title, description },
};

export default function Page() {
  return <ActualitesPage lang="ar" />;
}
