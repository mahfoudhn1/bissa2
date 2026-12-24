import type { Metadata } from "next";
import Home from "../page";

export const metadata: Metadata = {
  title: { absolute: "بيسا للبيئة – دراسات بيئية وجمع النفايات ورسكلتها في الجزائر" },
  description: "مكتب دراسات بيئية معتمد (دراسة التأثير، دراسة الخطر، رخصة الاستغلال)، جمع النفايات الصناعية ورسكلتها وتتبعها رقميا. الشطية، الشلف، وكامل التراب الوطني.",
  alternates: { canonical: "/ar", languages: { fr: "/", ar: "/ar" } },
  openGraph: { type: "website", locale: "ar_DZ", url: "https://www.bissa-env.com/ar", siteName: "Bissa Environnement", title: "بيسا للبيئة – دراسات بيئية وجمع النفايات ورسكلتها في الجزائر", description: "مكتب دراسات بيئية معتمد (دراسة التأثير، دراسة الخطر، رخصة الاستغلال)، جمع النفايات الصناعية ورسكلتها وتتبعها رقميا. الشطية، الشلف، وكامل التراب الوطني." },
};

export default function Page() {
  return <Home />;
}
