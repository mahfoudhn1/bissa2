import Link from "next/link";
import Image from "next/image";
import Header from "./home/header";
import Footer from "./home/footer";
import { Check } from "lucide-react";

// Page « Secteurs » : même mise en page en français et en arabe
// Photos : public/secteurs/<id>.jpg (Unsplash, licence gratuite, usage commercial autorisé)
type Id = "bureaux" | "commerces" | "industrie" | "loisirs" | "recyclage" | "projets";
type Sector = { id: Id; alt: string; nav: string; t: string; who: string; d: string; waste: string[]; does: string[]; offer: string; cta: string; msg: string; link?: { href: string; label: string } };

const content: Record<"fr" | "ar", {
  h1: string; intro: string; quote: string; quoteMsg: string; call: string; img: string;
  wasteTitle: string; needTitle: string; doesTitle: string; offerTitle: string;
  sectors: Sector[];
  stepsTitle: string; steps: { t: string; d: string }[];
  faqTitle: string; faq: { q: string; a: string }[];
  endTitle: string; endText: string;
}> = {
  fr: {
    h1: "Une solution de tri et de recyclage pour chaque secteur",
    intro: "Un bureau, un supermarché et une usine ne produisent pas les mêmes déchets. Nous visitons votre site, puis nous adaptons les équipements et la collecte à votre activité. Basés à Chettia (Chlef), nous intervenons partout en Algérie.",
    quote: "Demander un devis", quoteMsg: "Bonjour, je souhaite un devis pour la gestion des déchets de mon entreprise.", call: "Appelez-nous :",
    img: "BissaBox, la poubelle de tri en carton de Bissa Environnement, installée dans un bureau",
    wasteTitle: "Déchets concernés", needTitle: "Documents et études", doesTitle: "Ce que nous faisons", offerTitle: "Offre conseillée",
    sectors: [
      { id: "bureaux", alt: "Postes de travail alignés dans un bureau", nav: "Bureaux", t: "Bureaux et administrations", who: "Administrations, banques, assurances, télécoms, sièges sociaux",
        d: "Le papier, le carton et les bouteilles se mélangent souvent dans la même poubelle. Des BissaBox bien placées et une courte formation rendent le tri simple pour vos équipes.",
        waste: ["Papier", "Carton", "Bouteilles en plastique", "Canettes"],
        does: ["Installation des BissaBox dans vos espaces", "Formation de vos équipes au tri", "Collecte planifiée et suivi des quantités", "Destruction de documents confidentiels, avec attestation", "Certificat annuel de collecte et de valorisation"],
        offer: "Pack M", cta: "Demander un devis", msg: "Bonjour, je souhaite un devis pour le tri des déchets de nos bureaux (Pack M)." },
      { id: "commerces", alt: "Étal de fruits et légumes dans un magasin", nav: "Commerces", t: "Commerces et PME", who: "Supérettes, supermarchés, magasins, petites entreprises",
        d: "Les cartons et les films d'emballage prennent vite de la place dans la réserve. Nous les récupérons à une fréquence fixée avec vous après la visite.",
        waste: ["Carton", "Film plastique", "Bouteilles en plastique", "Canettes"],
        does: ["Évaluation de vos déchets sur place", "BissaBox et poubelles de 120 L", "Collecte périodique", "Certificat annuel de collecte et de valorisation"],
        offer: "Pack S", cta: "Demander une visite", msg: "Bonjour, je souhaite une visite pour les déchets de mon commerce (Pack S)." },
      { id: "industrie", alt: "Ligne de production dans une usine", nav: "Industrie", t: "Industrie et grande distribution", who: "Usines, grandes entreprises, distributeurs, hypermarchés",
        d: "Les volumes sont importants et vos clients ou vos auditeurs demandent des preuves. Nous organisons le tri à la source et nous documentons chaque collecte.",
        waste: ["Emballages plastiques", "Carton", "Papier", "Canettes"],
        does: ["Diagnostic du site et plan de collecte", "BissaBox, poubelles de 120 L et conteneurs", "Formation de vos équipes au tri", "Suivi par type de déchet et rapports sur demande"],
        offer: "Pack XL", cta: "Demander un audit", msg: "Bonjour, je souhaite un audit des déchets de notre site (Pack XL)." },
      { id: "loisirs", alt: "Grande roue d'un parc de loisirs", nav: "Loisirs", t: "Parcs de loisirs et lieux publics", who: "Parcs, espaces de détente, événements",
        d: "Les visiteurs laissent surtout des bouteilles, des canettes et des emballages. Une signalisation claire aide le public à trier et garde le site propre.",
        waste: ["Bouteilles en plastique", "Canettes", "Carton"],
        does: ["Choix des emplacements selon le passage", "Poubelles de tri de 120 L", "Collecte adaptée aux jours de forte affluence", "Certificat annuel de collecte et de valorisation"],
        offer: "Pack S", cta: "Demander une visite", msg: "Bonjour, je souhaite une visite pour les déchets de notre parc (Pack S)." },
      { id: "recyclage", alt: "Balles de carton prêtes à être recyclées", nav: "Recyclage", t: "Récupérateurs et recycleurs", who: "Collecteurs, récupérateurs, ateliers de recyclage",
        d: "Nous sommes nous-mêmes recycleurs. Notre atelier de Chettia travaille avec des collecteurs conventionnés, et notre bureau d'études connaît les obligations de votre métier.",
        waste: ["Plastique", "Carton", "Papier", "Canettes"],
        does: ["Conventions avec les collecteurs", "Récupération de matières triées", "Études environnementales pour votre atelier"],
        offer: "Sur mesure", cta: "Nous contacter", msg: "Bonjour, je suis récupérateur ou recycleur et je souhaite travailler avec vous.", link: { href: "/bissacycle", label: "Découvrir BissaCycle" } },
      { id: "projets", alt: "Crayon posé sur un plan technique", nav: "Projets", t: "Projets et établissements classés", who: "Investisseurs, usines en création, ateliers à régulariser",
        d: "Votre activité peut demander une étude avant son démarrage ou son extension. BissaLab, bureau d'études agréé, prépare le dossier et vous aide à répondre aux remarques de l'administration.",
        waste: ["Étude d'impact (EIE)", "Notice d'impact (NIE)", "Étude de danger (EDD)", "Plan interne d'intervention (PII)"],
        does: ["Identification des études nécessaires", "Visite du site et collecte des données", "Rédaction de l'étude", "Suivi du dossier"],
        offer: "BissaLab", cta: "Parler de mon projet", msg: "Bonjour, je souhaite des informations sur les études nécessaires pour mon projet.", link: { href: "/autorisation-exploitation", label: "Autorisation d'exploitation" } },
    ],
    stepsTitle: "Comment ça se passe",
    steps: [
      { t: "Visite", d: "Nous venons voir vos locaux et les déchets que vous produisez." },
      { t: "Devis", d: "Vous recevez une offre précise : équipements, fréquence de collecte et documents remis." },
      { t: "Installation", d: "Nous installons les équipements et expliquons le tri à vos équipes." },
      { t: "Collecte et suivi", d: "Nous collectons selon le planning convenu et nous suivons les quantités." },
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Mon secteur n'est pas dans la liste. Pouvez-vous m'aider ?", a: "Oui, contactez-nous. Si vous produisez du plastique, du carton, du papier ou des canettes, nous étudions votre besoin." },
      { q: "Prenez-vous les déchets dangereux ?", a: "Non. Nos packs concernent les déchets recyclables non dangereux. Pendant la visite, nous vous signalons les déchets qui demandent une autre filière." },
      { q: "Comment la fréquence de collecte est-elle fixée ?", a: "Après la visite, selon les quantités produites et la place disponible. Elle est écrite dans le devis et peut être ajustée." },
      { q: "Travaillez-vous en dehors de la wilaya de Chlef ?", a: "Oui. Nous intervenons partout en Algérie, avec notre camion et nos collecteurs conventionnés. L'organisation de la collecte est précisée dans le devis selon la distance et les volumes." },
    ],
    endTitle: "Parlons de vos déchets", endText: "Dites-nous votre activité et votre wilaya. Nous vous proposons une visite et l'offre qui convient.",
  },
  ar: {
    h1: "حلول للفرز والرسكلة تناسب كل قطاع",
    intro: "نفايات المكتب ليست كنفايات المتجر أو المصنع. نزور موقعكم، ثم نكيّف التجهيزات وعملية الجمع مع نشاطكم. مقرنا في الشطية بولاية الشلف ونتدخل في كامل التراب الوطني.",
    quote: "اطلبوا عرض سعر", quoteMsg: "السلام عليكم، أود الحصول على عرض سعر لتسيير نفايات مؤسستي.", call: "اتصلوا بنا:",
    img: "BissaBox، سلة فرز من الكرتون من بيسا للبيئة داخل مكتب",
    wasteTitle: "النفايات المعنية", needTitle: "الوثائق والدراسات", doesTitle: "ما نقوم به", offerTitle: "العرض المقترح",
    sectors: [
      { id: "bureaux", alt: "مكاتب عمل داخل مؤسسة", nav: "المكاتب", t: "المكاتب والإدارات", who: "الإدارات، البنوك، شركات التأمين والاتصالات، المقرات الاجتماعية",
        d: "غالبا ما يختلط الورق والكرتون والقارورات في سلة واحدة. وضع BissaBox في الأماكن المناسبة مع تكوين قصير يجعل الفرز سهلا على موظفيكم.",
        waste: ["الورق", "الكرتون", "القارورات البلاستيكية", "العلب المعدنية"],
        does: ["تركيب BissaBox في مكاتبكم", "تكوين الموظفين على الفرز", "جمع مبرمج ومتابعة الكميات", "إتلاف الوثائق السرية مع شهادة إتلاف", "شهادة سنوية للجمع والتثمين"],
        offer: "Pack M", cta: "اطلبوا عرض سعر", msg: "السلام عليكم، أود الحصول على عرض سعر لفرز نفايات مكاتبنا (Pack M)." },
      { id: "commerces", alt: "رفوف خضر وفواكه في متجر", nav: "المتاجر", t: "المتاجر والمؤسسات الصغيرة والمتوسطة", who: "المتاجر الصغيرة، السوبرماركت، المحلات، المؤسسات الصغيرة",
        d: "يشغل الكرتون وأغلفة البلاستيك مساحة كبيرة في المخزن. نجمعها بوتيرة نحددها معكم بعد المعاينة.",
        waste: ["الكرتون", "الأغلفة البلاستيكية", "القارورات البلاستيكية", "العلب المعدنية"],
        does: ["تقييم نفاياتكم في الموقع", "BissaBox وحاويات بسعة 120 لترا", "جمع دوري", "شهادة سنوية للجمع والتثمين"],
        offer: "Pack S", cta: "اطلبوا معاينة", msg: "السلام عليكم، أود طلب معاينة لنفايات متجري (Pack S)." },
      { id: "industrie", alt: "خط إنتاج داخل مصنع", nav: "الصناعة", t: "الصناعة والتوزيع الكبير", who: "المصانع، المؤسسات الكبرى، الموزعون، الهايبرماركت",
        d: "الكميات كبيرة، وزبائنكم أو المدققون يطلبون وثائق تثبت ذلك. ننظم الفرز من المصدر ونوثق كل عملية جمع.",
        waste: ["أغلفة بلاستيكية", "الكرتون", "الورق", "العلب المعدنية"],
        does: ["تشخيص الموقع ومخطط الجمع", "BissaBox وحاويات بسعة 120 لترا وحاويات كبيرة", "تكوين العمال على الفرز", "متابعة حسب نوع النفايات وتقارير عند الطلب"],
        offer: "Pack XL", cta: "اطلبوا تشخيصا", msg: "السلام عليكم، أود طلب تشخيص لنفايات موقعنا (Pack XL)." },
      { id: "loisirs", alt: "عجلة دوارة في حديقة تسلية", nav: "الترفيه", t: "حدائق التسلية والأماكن العمومية", who: "الحدائق، فضاءات الراحة، التظاهرات",
        d: "يترك الزوار خاصة القارورات والعلب والأغلفة. الإشارات الواضحة تساعدهم على الفرز وتحافظ على نظافة المكان.",
        waste: ["القارورات البلاستيكية", "العلب المعدنية", "الكرتون"],
        does: ["اختيار الأماكن حسب حركة الزوار", "حاويات فرز بسعة 120 لترا", "جمع يناسب أيام الإقبال الكبير", "شهادة سنوية للجمع والتثمين"],
        offer: "Pack S", cta: "اطلبوا معاينة", msg: "السلام عليكم، أود طلب معاينة لنفايات حديقتنا (Pack S)." },
      { id: "recyclage", alt: "بالات كرتون جاهزة للرسكلة", nav: "الرسكلة", t: "المسترجعون وورشات الرسكلة", who: "جامعو النفايات، المسترجعون، ورشات الرسكلة",
        d: "نحن أيضا نعمل في الرسكلة. تتعامل ورشتنا في الشطية مع جامعي نفايات متعاقدين معنا، ويعرف مكتب دراساتنا التزامات مهنتكم.",
        waste: ["البلاستيك", "الكرتون", "الورق", "العلب المعدنية"],
        does: ["اتفاقيات مع جامعي النفايات", "استرجاع المواد المفروزة", "دراسات بيئية لورشتكم"],
        offer: "حسب الطلب", cta: "تواصلوا معنا", msg: "السلام عليكم، أعمل في استرجاع النفايات أو رسكلتها وأود العمل معكم.", link: { href: "/bissacycle", label: "اكتشفوا BissaCycle" } },
      { id: "projets", alt: "قلم فوق مخطط تقني", nav: "المشاريع", t: "المشاريع والمؤسسات المصنفة", who: "المستثمرون، المصانع قيد الإنشاء، الورشات التي تحتاج إلى تسوية",
        d: "قد يتطلب نشاطكم دراسة قبل انطلاقه أو توسيعه. يعد BissaLab، مكتب الدراسات المعتمد، الملف ويساعدكم في الإجابة عن ملاحظات الإدارة.",
        waste: ["دراسة التأثير (EIE)", "موجز التأثير (NIE)", "دراسة الخطر (EDD)", "المخطط الداخلي للتدخل (PII)"],
        does: ["تحديد الدراسات المطلوبة", "معاينة الموقع وجمع المعطيات", "إعداد الدراسة", "متابعة الملف"],
        offer: "BissaLab", cta: "حدثونا عن مشروعكم", msg: "السلام عليكم، أود الاستفسار عن الدراسات المطلوبة لمشروعي.", link: { href: "/autorisation-exploitation", label: "رخصة الاستغلال" } },
    ],
    stepsTitle: "كيف نعمل؟",
    steps: [
      { t: "المعاينة", d: "نزور مقركم ونتعرف على النفايات التي تنتجونها." },
      { t: "عرض السعر", d: "تتلقون عرضا واضحا: التجهيزات ووتيرة الجمع والوثائق المسلمة." },
      { t: "التركيب", d: "نركب التجهيزات ونشرح الفرز لفريقكم." },
      { t: "الجمع والمتابعة", d: "نجمع النفايات حسب البرنامج المتفق عليه ونتابع الكميات." },
    ],
    faqTitle: "أسئلة شائعة",
    faq: [
      { q: "قطاعي غير مذكور في القائمة، هل يمكنكم مساعدتي؟", a: "نعم، اتصلوا بنا. إذا كنتم تنتجون البلاستيك أو الكرتون أو الورق أو العلب المعدنية، ندرس احتياجكم." },
      { q: "هل تجمعون النفايات الخطرة؟", a: "لا. تخص عروضنا النفايات غير الخطرة القابلة للرسكلة. وخلال المعاينة ننبهكم إلى النفايات التي تتطلب مسارا آخر." },
      { q: "كيف تُحدد وتيرة الجمع؟", a: "بعد المعاينة، حسب الكميات المنتجة والمساحة المتوفرة. تُكتب في عرض السعر ويمكن تعديلها." },
      { q: "هل تعملون خارج ولاية الشلف؟", a: "نعم، نتدخل في كامل التراب الوطني بشاحنتنا ومع جامعي نفايات متعاقدين معنا. ويُحدد تنظيم الجمع في عرض السعر حسب المسافة والكميات." },
    ],
    endTitle: "لنتحدث عن نفاياتكم", endText: "أخبرونا بنشاطكم وولايتكم، ونقترح عليكم معاينة والعرض المناسب.",
  },
};

const wa = (msg: string) => `https://wa.me/213697228406?text=${encodeURIComponent(msg)}`;

export default function SecteursPage({ lang }: { lang: "fr" | "ar" }) {
  const c = content[lang];
  const prefix = lang === "ar" ? "/ar" : "";

  return (
    <div className="min-h-screen bg-white text-[#2D2D2D]">
      <Header />

      <main className="pt-20">
        <section className="bg-[#083344] text-white">
          <div className="grid items-stretch lg:grid-cols-[1.4fr_1fr]">
            <div className="px-6 py-16 lg:py-24 lg:pe-16 lg:ps-[max(4rem,calc((100vw-72rem)/2))]">
              <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-5xl">{c.h1}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{c.intro}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href={wa(c.quoteMsg)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00674F] px-8 py-4 font-bold hover:bg-white hover:text-[#083344]">{c.quote}</a>
                <a href="tel:+213697228406" className="rounded-full border border-white/40 px-8 py-4 font-bold hover:bg-white/10"><span>{c.call} </span><span dir="ltr">0697 22 84 06</span></a>
              </div>
            </div>
            <div className="relative h-[26rem] lg:h-auto">
              <Image src="/bissabox.jpg" alt={c.img} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-top" />
            </div>
          </div>
        </section>

        <nav aria-label={lang === "ar" ? "القطاعات" : "Secteurs"} className="border-b border-gray-200 px-6 lg:px-16">
          <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-1 py-4">
            {c.sectors.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="block py-2 font-bold text-[#083344] underline-offset-8 hover:text-[#00674F] hover:underline">{s.nav}</a></li>
            ))}
          </ul>
        </nav>

        <div className="px-6 lg:px-16">
          <div className="mx-auto max-w-6xl divide-y divide-gray-200">
            {c.sectors.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-20 py-16">
                <h2 className="text-3xl font-black tracking-tight md:text-4xl">{s.t}</h2>
                <p className="mt-2 text-lg font-bold text-[#00674F]">{s.who}</p>
                <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
                  <div>
                    <div className="relative aspect-[5/3] overflow-hidden rounded-3xl bg-[#F4F4F1]">
                      <Image src={`/secteurs/${s.id}.jpg`} alt={s.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                    </div>
                    <h3 className="mt-7 font-black">{s.id === "projets" ? c.needTitle : c.wasteTitle}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.waste.map((w) => <li key={w} className="rounded-lg bg-[#F4F4F1] px-4 py-2">{w}</li>)}
                    </ul>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-lg leading-relaxed text-gray-600">{s.d}</p>
                    <h3 className="mt-8 font-black">{c.doesTitle}</h3>
                    <ul className="mt-4 space-y-3">
                      {s.does.map((x) => (
                        <li key={x} className="flex gap-3"><Check size={20} className="mt-0.5 shrink-0 text-[#00674F]" aria-hidden="true" /><span>{x}</span></li>
                      ))}
                    </ul>
                    <div className="mt-8 border-t border-gray-200 pt-6">
                      <p className="text-gray-600">{c.offerTitle}{lang === "ar" ? ": " : " : "}{s.offer.startsWith("Pack") ? <Link href={`${prefix}/#produits`} className="font-bold text-[#083344] underline underline-offset-4"><bdi>{s.offer}</bdi></Link> : <strong className="text-[#083344]"><bdi>{s.offer}</bdi></strong>}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <a href={wa(s.msg)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#083344] px-7 py-3.5 font-bold text-white hover:bg-[#00674F]">{s.cta}</a>
                        {s.link && <Link href={`${prefix}${s.link.href}`} className="font-bold text-[#00674F] underline underline-offset-4">{s.link.label}</Link>}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>

        <section className="bg-[#083344] px-6 py-20 text-white lg:px-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-3xl font-black">{c.stepsTitle}</h2>
            <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {c.steps.map((s, i) => (
                <li key={s.t} className="border-t-2 border-white/30 pt-5">
                  <h3 className="text-xl font-black">{i + 1}. {s.t}</h3>
                  <p className="mt-2 leading-relaxed text-white/80">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 text-3xl font-black">{c.faqTitle}</h2>
            <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
              {c.faq.map((f) => (
                <div key={f.q}><h3 className="text-xl font-black">{f.q}</h3><p className="mt-2 leading-relaxed text-gray-600">{f.a}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20 lg:px-16">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 rounded-3xl bg-[#00674F] p-10 text-white">
            <div className="max-w-2xl"><h2 className="text-3xl font-black">{c.endTitle}</h2><p className="mt-3 text-lg text-white/90">{c.endText}</p></div>
            <a href={wa(c.quoteMsg)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-8 py-4 font-bold text-[#083344] hover:bg-[#083344] hover:text-white">{c.quote}</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
