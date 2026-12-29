"use client";

import React, { useState } from 'react';
import { useLang } from '../../i18n';
import VideoButton from '../VideoButton';
import TexteTape from './TexteTape';
import Link from 'next/link';
import { Play, ArrowRight } from 'lucide-react';

// Une photo par mot du titre, dans le même ordre que les mots.
// Pour changer une photo : remplacer le fichier dans public/accueil en gardant son nom.
const PHOTOS = [
  { src: '/accueil/etudes.webp', alt: "Études réglementaires BissaLab sur un bureau" },
  { src: '/accueil/tri.webp', alt: "BissaBox, la poubelle de tri en carton de Bissa Environnement" },
  { src: '/accueil/collecte.webp', alt: "Camion chargé de sacs de film plastique" },
  { src: '/accueil/recyclage.webp', alt: "Plastique broyé multicolore dans l'atelier BissaCycle" },
  { src: '/accueil/tracabilite.webp', alt: "Tableau de bord BissaLink, avec des chiffres d'exemple" },
];

const Photos = ({ active, t }: { active: number; t: (fr: string) => string }) => (
  <div className="relative aspect-[1000/1080] w-full">
    {PHOTOS.map(({ src, alt }, i) => (
      <img
        key={src}
        src={src}
        alt={t(alt)}
        aria-hidden={i !== active}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${i === active ? 'opacity-100' : 'opacity-0'}`}
      />
    ))}
  </div>
);

const Hero = () => {
  const { t, l, isAr } = useLang();
  const [photo, setPhoto] = useState(0);
  return (
    <section className="relative min-h-screen overflow-hidden bg-white pt-24 pb-20 lg:pt-28 lg:pb-10 px-6 lg:px-16">
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#2E6F40] rounded-full opacity-15 blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7 space-y-8">
          <div className="reveal-item inline-flex items-center gap-2 bg-[#F4F4F1] px-4 py-2 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00674F] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00674F]"></span>
            </span>
            <p className="text-[#2D2D2D] text-[11px] font-black uppercase tracking-widest">{t("Bureau d'études agréé et atelier de recyclage")}</p>
          </div>

          {/* Titre : début fixe, fin tapée comme à la machine (TexteTape) */}
          <h1 className="reveal-item text-[7.4vw] sm:text-5xl lg:text-[2.6rem] xl:text-[3.3rem] font-black text-[#2D2D2D] leading-[1.2] tracking-tight">
            <span className="sr-only">{t("Votre solution pour les études réglementaires, le tri à la source, la collecte, le recyclage et la traçabilité des déchets")}</span>
            <span aria-hidden="true">
              <span className="block">{t("Votre solution pour")}</span>
              <span className="block text-[#00674F]">
                <TexteTape onMot={setPhoto} mots={isAr
                  ? ["الدراسات البيئية", "الفرز من المصدر", "الجمع الانتقائي", "إعادة التدوير", "المتابعة والتوثيق"]
                  : ["Études réglementaires", "Tri à la source", "Collecte", "Recyclage", "Traçabilité"]} />
              </span>
            </span>
          </h1>

          {/* Téléphone et tablette : la photo juste sous le titre */}
          <div className="reveal-item lg:hidden max-w-[520px] rounded-[28px] overflow-hidden border-[6px] border-[#F4F4F1] shadow-xl">
            <Photos active={photo} t={t} />
          </div>

          <p className="reveal-item text-lg text-gray-600 max-w-lg font-medium leading-relaxed">
            {t("Nous accompagnons les entreprises et les administrations dans la gestion de leurs déchets, du diagnostic au certificat.")}
          </p>

          <div className="reveal-item flex flex-wrap items-center gap-5">
            {/* BUTTON: Petrol Blue */}
            <Link href={l("/solutions")} className="bg-[#083344] text-white px-8 py-4 rounded-full font-bold text-sm flex items-center gap-3 hover:bg-[#00674F] transition-all shadow-lg">
              {t("Découvrir nos solutions")}{' '}<ArrowRight size={18} />
            </Link>
            <VideoButton label={t("Voir la vidéo de BissaLab")} className="flex items-center gap-3 group cursor-pointer">
              {/* ICON: Emerald Green */}
              <div className="h-12 w-12 rounded-full bg-[#00674F] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play size={16} fill="white" className="ml-1 text-white" />
              </div>
              <span className="text-sm font-bold text-[#2D2D2D]">{t("Voir la vidéo")}</span>
            </VideoButton>
          </div>

          {/* Chiffres clés dans des boules vertes */}
          <ul className="reveal-item flex gap-2 pt-4 sm:gap-6">
            {[
              { value: t("+25 t"), label: t("Valorisées par mois") },
              { value: "+6", label: t("Catégories de déchets") },
              { value: t("+8 ans"), label: t("D'expérience") },
            ].map(({ value, label }) => (
              <li key={label} className={`flex aspect-square flex-1 max-w-[6.6rem] flex-col items-center justify-center rounded-full p-1.5 text-center sm:w-36 sm:max-w-none sm:flex-none bg-[#00674F] text-white`}>
                <span className={`whitespace-nowrap font-black leading-none ${isAr ? "text-lg sm:text-[1.7rem]" : "text-2xl sm:text-[2rem]"}`}>{value}</span>
                <span className="mt-1.5 max-w-[5.2rem] text-xs font-bold leading-tight sm:max-w-[6.5rem] sm:text-sm">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Ordinateur : la photo à côté du titre */}
        <div className="hidden lg:block lg:col-span-5 relative">
          <div className="reveal-item relative z-10">
            <div className="rounded-[40px] overflow-hidden border-[8px] border-[#F4F4F1] shadow-xl">
              <Photos active={photo} t={t} />
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#2E6F40] rounded-full -z-10 opacity-30" />
        </div>
      </div>
    </section>
  );
};

export default Hero;