import type { Metadata } from "next";
import Link from "next/link";
import { Cairo } from "next/font/google";
import VideoButton from "../components/VideoButton";
import { FileText, Recycle, Link2, Phone, Mail, MapPin } from "lucide-react";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

const TITLE = "مكتب دراسات بيئية معتمد في الجزائر – دراسة التأثير ودراسة الخطر ورخصة الاستغلال";
const DESCRIPTION =
  "بيسا للبيئة: دراسة التأثير على البيئة، دراسة الخطر، موجز التأثير ومرافقة ملف رخصة استغلال المؤسسات المصنفة، وجمع النفايات الصناعية ورسكلتها. الشطية، الشلف، وكامل التراب الوطني.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Bissa Environnement` },
  description: DESCRIPTION,
  alternates: { canonical: "/ar", languages: { fr: "/", ar: "/ar" } },
  openGraph: {
    type: "website",
    locale: "ar_DZ",
    url: "https://www.bissa-env.com/ar",
    siteName: "Bissa Environnement",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const WHATSAPP = `https://wa.me/213697228406?text=${encodeURIComponent(
  "السلام عليكم، أود الاستفسار عن خدمات بيسا للبيئة."
)}`;

const studies = [
  { t: "دراسة التأثير على البيئة", fr: "EIE", d: "تقييم آثار المشروع على البيئة واقتراح إجراءات الحد منها." },
  { t: "موجز التأثير على البيئة", fr: "NIE", d: "دراسة مبسطة للمشاريع ذات التأثير الأقل." },
  { t: "دراسة الخطر", fr: "EDD", d: "تحديد المخاطر الصناعية وتدابير الوقاية والحماية." },
  { t: "المخطط الداخلي للتدخل", fr: "PII", d: "تنظيم التدخل والإسعاف داخل المؤسسة عند وقوع حادث." },
  { t: "المراجعة البيئية", fr: "Audit", d: "تشخيص وضعية المؤسسة وتحديد النقائص الواجب تصحيحها." },
  { t: "التصريح والتقارير التقنية", fr: "Déclaration", d: "إعداد الوثائق البيئية للأنشطة الصغيرة." },
];

const figures = [
  { v: "+30 طن", l: "من النفايات المسترجعة شهريا" },
  { v: "6", l: "أصناف من النفايات المعالجة" },
  { v: "8 سنوات", l: "من الخبرة الميدانية" },
];

const steps = [
  { t: "الاتصال", d: "تصفون لنا نشاطكم وموقعه، ونحدد معكم الدراسات المطلوبة." },
  { t: "المعاينة", d: "نجمع المعطيات التقنية ونزور الموقع." },
  { t: "إعداد الدراسة", d: "ننجز الدراسة وفق التنظيم المعمول به." },
  { t: "المرافقة", d: "نساعدكم في تكوين الملف والإجابة عن ملاحظات الإدارة." },
];

const faq = [
  {
    q: "ما هي رخصة استغلال المؤسسات المصنفة؟",
    a: "هي وثيقة إدارية تثبت أن المؤسسة المصنفة تحترم الشروط المتعلقة بحماية البيئة والصحة والأمن. تسلمها الإدارة المختصة حسب صنف المؤسسة، ولا يسلمها مكتب الدراسات.",
  },
  {
    q: "ما هي الدراسات المطلوبة لمشروعي؟",
    a: "يختلف ذلك حسب طبيعة النشاط وحجمه وتصنيفه: دراسة أو موجز التأثير، دراسة أو تقرير حول المخاطر، أو تصريح فقط للأنشطة البسيطة. اتصلوا بنا لتحديد ما يخص حالتكم.",
  },
  {
    q: "هل تعملون خارج ولاية الشلف؟",
    a: "نعم، مقرنا في الشطية بولاية الشلف ونتدخل في كامل التراب الوطني.",
  },
];

export default function ArabicPage() {
  return (
    <div lang="ar" dir="rtl" className="min-h-screen bg-white text-[#2D2D2D]" style={{ fontFamily: `${cairo.style.fontFamily}, Tahoma, Arial, sans-serif` }}>
      <header className="border-b border-gray-100 px-6 lg:px-16">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between">
          <Link href="/ar">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Bissa Environnement" className="h-20 w-auto" />
          </Link>
          <Link href="/" lang="fr" className="rounded-full border border-gray-200 px-5 py-2 text-sm font-bold hover:border-[#00674F] hover:text-[#00674F]">
            Français
          </Link>
        </div>
      </header>

      <main>
        <section className="bg-[#083344] px-6 py-20 text-white lg:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 font-bold text-white/70">بيسا للبيئة · Bissa Environnement</p>
            <h1 className="max-w-4xl text-4xl font-black leading-snug md:text-5xl md:leading-snug">
              مكتب دراسات بيئية معتمد لمرافقتكم في ملف رخصة الاستغلال
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-loose text-white/80">
              ننجز دراسات التأثير ودراسات الخطر للمؤسسات المصنفة، ونجمع النفايات الصناعية القابلة للاسترجاع ونرسكلها، من الشطية بالشلف إلى كامل التراب الوطني.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00674F] px-8 py-4 font-bold hover:bg-white hover:text-[#083344]">
                راسلونا عبر واتساب
              </a>
              <VideoButton label="شاهدوا فيديو BissaLab" closeLabel="إغلاق الفيديو" className="rounded-full border border-white/40 px-8 py-4 font-bold hover:bg-white/10">
                شاهدوا الفيديو
              </VideoButton>
              <a href="tel:+213697228406" className="rounded-full border border-white/40 px-8 py-4 font-bold hover:bg-white/10">
                <span>اتصلوا بنا: </span>
                <span dir="ltr">0697 22 84 06</span>
              </a>
            </div>
          </div>
        </section>

        <section className="border-b border-gray-100 px-6 py-12 lg:px-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            {figures.map((f) => (
              <div key={f.l}>
                <p className="text-4xl font-black text-[#00674F]">{f.v}</p>
                <p className="mt-2 text-gray-600">{f.l}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-20 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-3xl font-black">دراساتنا البيئية</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {studies.map((s) => (
                <div key={s.fr} className="rounded-3xl bg-[#F4F4F1] p-8">
                  <div className="mb-4 flex items-center justify-between">
                    <FileText className="text-[#00674F]" size={26} aria-hidden="true" />
                    <span lang="fr" dir="ltr" className="text-sm font-bold text-gray-500">{s.fr}</span>
                  </div>
                  <h3 className="mb-2 text-xl font-black">{s.t}</h3>
                  <p className="leading-loose text-gray-600">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F4F4F1] px-6 py-20 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-3xl font-black">كيف نرافقكم؟</h2>
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.t} className="rounded-3xl bg-white p-8">
                  <span className="text-3xl font-black text-[#00674F]">{i + 1}</span>
                  <h3 className="mb-2 mt-3 text-xl font-black">{s.t}</h3>
                  <p className="leading-loose text-gray-600">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-16">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
            <Link href="/bissacycle" className="rounded-3xl bg-[#00674F] p-10 text-white">
              <Recycle size={30} aria-hidden="true" />
              <h2 className="mb-2 mt-4 text-2xl font-black">جمع النفايات ورسكلتها</h2>
              <p className="leading-loose text-white/80">BissaCycle: استرجاع البلاستيك والكرتون والورق في ورشتنا بالشطية.</p>
            </Link>
            <Link href="/bissatrack" className="rounded-3xl bg-[#083344] p-10 text-white">
              <Link2 size={30} aria-hidden="true" />
              <h2 className="mb-2 mt-4 text-2xl font-black">تتبع النفايات رقميا</h2>
              <p className="leading-loose text-white/80">BissaLink: أداة لمتابعة نفايات المؤسسة وإعداد التقارير البيئية.</p>
            </Link>
          </div>
        </section>

        <section className="px-6 pb-20 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-3xl font-black">أسئلة شائعة</h2>
            <div className="space-y-4">
              {faq.map((f) => (
                <div key={f.q} className="rounded-3xl border border-gray-200 p-8">
                  <h3 className="mb-2 text-xl font-black">{f.q}</h3>
                  <p className="leading-loose text-gray-600">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#F4F4F1] px-6 pb-28 pt-12 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 font-bold md:flex-row md:flex-wrap md:gap-10">
          <span className="flex items-center gap-2"><Phone size={18} aria-hidden="true" /><span dir="ltr">0697 22 84 06 / 0540 06 69 89</span></span>
          <span className="flex items-center gap-2"><Mail size={18} aria-hidden="true" /><span dir="ltr">BissaEnvironnement@gmail.com</span></span>
          <span className="flex items-center gap-2"><MapPin size={18} aria-hidden="true" />المنطقة B1، الشطية، الشلف</span>
        </div>
        <p className="mx-auto mt-6 max-w-6xl text-gray-500">من السبت إلى الخميس، من 8:00 إلى 16:00</p>
      </footer>
    </div>
  );
}
