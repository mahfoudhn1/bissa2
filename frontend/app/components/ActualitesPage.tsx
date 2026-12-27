import Link from "next/link";
import Image from "next/image";
import Header from "./home/header";
import Footer from "./home/footer";
import { articles } from "../articles";

const ui = {
  fr: { h1: "Actualités", intro: "Des articles courts pour comprendre vos obligations et mieux gérer vos déchets.", read: "Lire l'article" },
  ar: { h1: "المستجدات", intro: "مقالات قصيرة لفهم التزاماتكم وتسيير نفاياتكم بشكل أفضل.", read: "اقرأوا المقال" },
};

export default function ActualitesPage({ lang }: { lang: "fr" | "ar" }) {
  const c = ui[lang];
  return (
    <div className="min-h-screen bg-white text-[#2D2D2D]">
      <Header />
      <main className="pt-20">
        <section className="bg-[#083344] px-6 py-16 text-white lg:px-16">
          <div className="mx-auto max-w-6xl">
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">{c.h1}</h1>
            <p className="mt-4 max-w-xl text-lg text-white/80">{c.intro}</p>
          </div>
        </section>
        <section className="px-6 py-16 lg:px-16">
          <ul className="mx-auto max-w-6xl space-y-14">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`${lang === "ar" ? "/ar" : ""}/actualites/${a.slug}`} className="group grid items-center gap-8 md:grid-cols-2 lg:gap-14">
                  <div className="relative aspect-[5/3] overflow-hidden rounded-3xl bg-[#F4F4F1]">
                    <Image src={a.cover} alt={a[lang].coverAlt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div>
                    <time dateTime={a.date} className="text-gray-600">{a[lang].dateLabel}</time>
                    <h2 className="mt-3 text-3xl font-black leading-tight tracking-tight group-hover:text-[#00674F] md:text-4xl">{a[lang].title}</h2>
                    <p className="mt-4 text-lg leading-relaxed text-gray-600">{a[lang].description}</p>
                    <span className="mt-6 inline-block font-bold text-[#00674F] underline underline-offset-4">{c.read}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
