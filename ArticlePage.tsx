import Link from "next/link";
import Image from "next/image";
import Header from "./home/header";
import Footer from "./home/footer";
import ShareButtons from "./ShareButtons";
import type { Article } from "../articles";

const ui = {
  fr: { back: "Toutes les actualités", ask: "Un doute sur votre activité ?", text: "Décrivez-la nous en quelques mots. Nous vous dirons quelles études sont nécessaires.", cta: "Écrivez-nous sur WhatsApp", more: "Nos études", msg: "Bonjour, j'ai lu votre article et je souhaite des informations sur l'autorisation d'exploitation." },
  ar: { back: "كل المستجدات", ask: "لديكم شك حول نشاطكم؟", text: "صفوه لنا في بضع كلمات، ونخبركم بالدراسات المطلوبة.", cta: "راسلونا عبر واتساب", more: "دراساتنا", msg: "السلام عليكم، قرأت مقالكم وأود الاستفسار عن رخصة الاستغلال." },
};

export default function ArticlePage({ article, lang }: { article: Article; lang: "fr" | "ar" }) {
  const c = ui[lang];
  const v = article[lang];
  const prefix = lang === "ar" ? "/ar" : "";
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: v.title, description: v.description, inLanguage: lang,
    datePublished: article.date, image: `https://www.bissa-env.com${article.cover}`,
    author: { "@type": "Organization", name: "Bissa Environnement" }, publisher: { "@type": "Organization", name: "Bissa Environnement" },
  };

  return (
    <div className="min-h-screen bg-white text-[#2D2D2D]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main className="px-6 pb-20 pt-32">
        <article className="mx-auto max-w-3xl">
          <Link href={`${prefix}/actualites`} className="font-bold text-[#00674F] underline underline-offset-4">{c.back}</Link>
          <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight md:text-5xl">{v.title}</h1>
          <time dateTime={article.date} className="mt-4 block text-gray-600">{v.dateLabel}</time>
          <div className="relative mt-8 aspect-[5/3] overflow-hidden rounded-3xl bg-[#F4F4F1] lg:-mx-12">
            <Image src={article.cover} alt={v.coverAlt} fill priority sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />
          </div>
          <div className="mt-10 text-lg leading-relaxed">
            {v.blocks.map((b, i) => {
              if (b.type === "h2") return <h2 key={i} className="mb-4 mt-12 text-3xl font-black leading-tight tracking-tight">{b.text}</h2>;
              if (b.type === "p") return <p key={i} className="mb-4">{b.text}</p>;
              if (b.type === "reason") return <div key={i} className="border-t border-gray-200 py-5"><h3 className="text-xl font-black">{b.title}</h3><p className="mt-1 text-gray-700">{b.text}</p></div>;
              if (b.type === "img") return <div key={i} className="relative mt-10 aspect-[5/3] overflow-hidden rounded-3xl bg-[#F4F4F1]"><Image src={b.src} alt={b.alt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" /></div>;
              if (b.type === "table") return (
                <table key={i} className="mt-4 w-full text-start"><tbody>
                  {b.rows.map(([k, x]) => <tr key={k} className="border-t border-gray-200"><th scope="row" className="w-36 py-4 pe-4 text-start align-top font-black sm:w-48">{k}</th><td className="py-4">{x}</td></tr>)}
                </tbody></table>
              );
              return <aside key={i} className="mt-8 rounded-3xl bg-[#F4F4F1] p-7"><p className="font-black text-[#00674F]">{b.title}</p><p className="mt-1">{b.text}</p></aside>;
            })}
          </div>
          <p className="mt-10 border-t border-gray-200 pt-5 text-base text-gray-600">{v.note}</p>
          <ShareButtons url={`https://www.bissa-env.com${prefix}/actualites/${article.slug}`} title={v.title} lang={lang} />
          <div className="mt-12 rounded-3xl bg-[#083344] p-8 text-white md:p-10">
            <h2 className="text-3xl font-black">{c.ask}</h2>
            <p className="mt-3 text-lg text-white/80">{c.text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a href={`https://wa.me/213697228406?text=${encodeURIComponent(c.msg)}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#00674F] px-8 py-4 font-bold hover:bg-white hover:text-[#083344]">{c.cta}</a>
              <Link href={`${prefix}/autorisation-exploitation`} className="font-bold underline underline-offset-4">{c.more}</Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
