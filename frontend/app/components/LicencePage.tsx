import Link from "next/link";
import Header from "./home/header";
import Footer from "./home/footer";
import VideoButton from "./VideoButton";
import { FileText, Recycle, Link2 } from "lucide-react";

// Page « autorisation d'exploitation » : même mise en page en français et en arabe
const content = {
  fr: {
    brand: "BissaLab · Bissa Environnement",
    h1: "Votre dossier d'autorisation d'exploitation, avec un bureau d'études agréé",
    intro: "Nous réalisons les études d'impact et de danger des établissements classés, et nous collectons et recyclons les déchets industriels valorisables. Basés à Chettia (Chlef), nous intervenons partout en Algérie.",
    message: "Bonjour, je souhaite des informations sur le dossier d'autorisation d'exploitation.",
    whatsapp: "Écrivez-nous sur WhatsApp", video: "Voir la vidéo", videoLabel: "Voir la vidéo de BissaLab", call: "Appelez-nous :",
    studiesTitle: "Nos études environnementales", stepsTitle: "Comment nous vous accompagnons", faqTitle: "Questions fréquentes",
    cycleTitle: "Collecte et recyclage", cycleText: "BissaCycle : récupération du plastique, du carton et du papier dans notre atelier de Chettia.",
    linkTitle: "Suivi numérique des déchets", linkText: "BissaLink : un outil pour suivre les déchets de l'entreprise et préparer les rapports environnementaux.",
    figures: [
      { v: "+30 t", l: "de déchets valorisés chaque mois" },
      { v: "6", l: "catégories de déchets traitées" },
      { v: "8 ans", l: "d'expérience sur le terrain" },
    ],
    studies: [
      { t: "Étude d'impact sur l'environnement", fr: "EIE", d: "Évaluer les effets du projet sur l'environnement et proposer des mesures pour les réduire." },
      { t: "Notice d'impact sur l'environnement", fr: "NIE", d: "Une étude simplifiée pour les projets dont l'impact est plus faible." },
      { t: "Étude de danger", fr: "EDD", d: "Identifier les risques industriels et les mesures de prévention et de protection." },
      { t: "Plan interne d'intervention", fr: "PII", d: "Organiser l'intervention et les secours dans l'établissement en cas d'accident." },
      { t: "Audit environnemental", fr: "Audit", d: "Faire le point sur la situation de l'établissement et les écarts à corriger." },
      { t: "Déclaration et rapports techniques", fr: "Déclaration", d: "Préparer les documents environnementaux des petites activités." },
    ],
    steps: [
      { t: "Contact", d: "Vous nous décrivez votre activité et son emplacement, et nous précisons les études nécessaires." },
      { t: "Visite", d: "Nous recueillons les données techniques et visitons le site." },
      { t: "Étude", d: "Nous réalisons l'étude selon la réglementation en vigueur." },
      { t: "Suivi", d: "Nous vous aidons à constituer le dossier et à répondre aux remarques de l'administration." },
    ],
    faq: [
      { q: "Qu'est-ce que l'autorisation d'exploitation d'un établissement classé ?", a: "C'est un document administratif qui atteste que l'établissement classé respecte les conditions de protection de l'environnement, de santé et de sécurité. Elle est délivrée par l'administration compétente selon la catégorie de l'établissement, et non par le bureau d'études." },
      { q: "Quelles études faut-il pour mon projet ?", a: "Cela dépend de la nature de l'activité, de sa taille et de son classement : étude ou notice d'impact, étude de danger ou rapport sur les produits dangereux, ou simple déclaration pour les petites activités. Contactez-nous pour préciser votre cas." },
      { q: "Travaillez-vous en dehors de la wilaya de Chlef ?", a: "Oui. Notre siège est à Chettia, dans la wilaya de Chlef, et nous intervenons partout en Algérie." },
    ],
  },
  ar: {
    brand: "بيسا للبيئة · Bissa Environnement",
    h1: "مكتب دراسات بيئية معتمد لمرافقتكم في ملف رخصة الاستغلال",
    intro: "ننجز دراسات التأثير ودراسات الخطر للمؤسسات المصنفة، ونجمع النفايات الصناعية القابلة للاسترجاع ونرسكلها، من الشطية بالشلف إلى كامل التراب الوطني.",
    message: "السلام عليكم، أود الاستفسار عن ملف رخصة الاستغلال.",
    whatsapp: "راسلونا عبر واتساب", video: "شاهدوا الفيديو", videoLabel: "شاهدوا فيديو BissaLab", call: "اتصلوا بنا:",
    studiesTitle: "دراساتنا البيئية", stepsTitle: "كيف نرافقكم؟", faqTitle: "أسئلة شائعة",
    cycleTitle: "جمع النفايات ورسكلتها", cycleText: "BissaCycle: استرجاع البلاستيك والكرتون والورق في ورشتنا بالشطية.",
    linkTitle: "تتبع النفايات رقميا", linkText: "BissaLink: أداة لمتابعة نفايات المؤسسة وإعداد التقارير البيئية.",
    figures: [
  { v: "+30 طن", l: "من النفايات المسترجعة شهريا" },
  { v: "6", l: "أصناف من النفايات المعالجة" },
  { v: "8 سنوات", l: "من الخبرة الميدانية" },
],
    studies: [
  { t: "دراسة التأثير على البيئة", fr: "EIE", d: "تقييم آثار المشروع على البيئة واقتراح إجراءات الحد منها." },
  { t: "موجز التأثير على البيئة", fr: "NIE", d: "دراسة مبسطة للمشاريع ذات التأثير الأقل." },
  { t: "دراسة الخطر", fr: "EDD", d: "تحديد المخاطر الصناعية وتدابير الوقاية والحماية." },
  { t: "المخطط الداخلي للتدخل", fr: "PII", d: "تنظيم التدخل والإسعاف داخل المؤسسة عند وقوع حادث." },
  { t: "المراجعة البيئية", fr: "Audit", d: "تشخيص وضعية المؤسسة وتحديد النقائص الواجب تصحيحها." },
  { t: "التصريح والتقارير التقنية", fr: "Déclaration", d: "إعداد الوثائق البيئية للأنشطة الصغيرة." },
],
    steps: [
  { t: "الاتصال", d: "تصفون لنا نشاطكم وموقعه، ونحدد معكم الدراسات المطلوبة." },
  { t: "المعاينة", d: "نجمع المعطيات التقنية ونزور الموقع." },
  { t: "إعداد الدراسة", d: "ننجز الدراسة وفق التنظيم المعمول به." },
  { t: "المرافقة", d: "نساعدكم في تكوين الملف والإجابة عن ملاحظات الإدارة." },
],
    faq: [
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
],
  },
};

export default function LicencePage({ lang }: { lang: "fr" | "ar" }) {
  const c = content[lang];
  const prefix = lang === "ar" ? "/ar" : "";

  return (
    <div className="min-h-screen bg-white text-[#2D2D2D]">
      <Header />

      <main className="pt-20">
        <section className="bg-[#083344] px-6 py-20 text-white lg:px-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 font-bold text-white/70">{c.brand}</p>
            <h1 className="max-w-4xl text-4xl font-black leading-snug md:text-5xl md:leading-snug">
              {c.h1}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-loose text-white/80">
              {c.intro}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={`https://wa.me/213697228406?text=${encodeURIComponent(c.message)}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00674F] px-8 py-4 font-bold hover:bg-white hover:text-[#083344]">
                {c.whatsapp}
              </a>
              <VideoButton label={c.videoLabel} className="rounded-full border border-white/40 px-8 py-4 font-bold hover:bg-white/10">
                {c.video}
              </VideoButton>
              <a href="tel:+213697228406" className="rounded-full border border-white/40 px-8 py-4 font-bold hover:bg-white/10">
                <span>{c.call} </span>
                <span dir="ltr">0697 22 84 06</span>
              </a>
            </div>
          </div>
        </section>

        <section className="border-b border-gray-100 px-6 py-12 lg:px-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            {c.figures.map((f) => (
              <div key={f.l}>
                <p className="text-4xl font-black text-[#00674F]">{f.v}</p>
                <p className="mt-2 text-gray-600">{f.l}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-20 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-3xl font-black">{c.studiesTitle}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {c.studies.map((s) => (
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
            <h2 className="mb-10 text-3xl font-black">{c.stepsTitle}</h2>
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {c.steps.map((s, i) => (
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
            <Link href={`${prefix}/bissacycle`} className="rounded-3xl bg-[#00674F] p-10 text-white">
              <Recycle size={30} aria-hidden="true" />
              <h2 className="mb-2 mt-4 text-2xl font-black">{c.cycleTitle}</h2>
              <p className="leading-loose text-white/80">{c.cycleText}</p>
            </Link>
            <Link href={`${prefix}/bissatrack`} className="rounded-3xl bg-[#083344] p-10 text-white">
              <Link2 size={30} aria-hidden="true" />
              <h2 className="mb-2 mt-4 text-2xl font-black">{c.linkTitle}</h2>
              <p className="leading-loose text-white/80">{c.linkText}</p>
            </Link>
          </div>
        </section>

        <section className="px-6 pb-20 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-3xl font-black">{c.faqTitle}</h2>
            <div className="space-y-4">
              {c.faq.map((f) => (
                <div key={f.q} className="rounded-3xl border border-gray-200 p-8">
                  <h3 className="mb-2 text-xl font-black">{f.q}</h3>
                  <p className="leading-loose text-gray-600">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
