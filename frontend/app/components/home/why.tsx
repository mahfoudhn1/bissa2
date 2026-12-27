"use client";

import React from 'react';
import { useLang } from '../../i18n';
import { ShieldCheck, Handshake, Users, FileCheck2 } from 'lucide-react';

// Section « Pourquoi choisir Bissa » : les bénéfices pour le client
const WhySection = () => {
  const { t } = useLang();
  const reasons = [
    { icon: ShieldCheck, title: t("Être en règle"), desc: t("Notre bureau d'études agréé, BissaLab, prépare vos études et vous aide à répondre à l'administration.") },
    { icon: Handshake, title: t("Un seul interlocuteur"), desc: t("De la première visite au certificat, vous parlez à la même entreprise. Études, collecte et recyclage sont réunis.") },
    { icon: Users, title: t("Des locaux propres, des équipes formées"), desc: t("Nous installons les équipements de tri, nous formons vos équipes et nous passons selon un planning convenu.") },
    { icon: FileCheck2, title: t("Des preuves pour votre démarche RSE"), desc: t("Vous recevez le suivi des quantités collectées et un certificat annuel de collecte et de valorisation.") },
  ];

  return (
    <section className="bg-[#F4F4F1] py-24 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">
        <div className="reveal-item">
          <h2 className="text-5xl md:text-6xl font-black leading-[0.95] text-[#2D2D2D] tracking-tighter">{t("Pourquoi choisir Bissa")}</h2>
          <p className="mt-6 max-w-sm text-lg font-medium leading-relaxed text-gray-600">{t("Beaucoup d'entreprises conseillent, d'autres collectent. Nous faisons les deux, avec notre propre atelier de recyclage à Chettia.")}</p>
        </div>
        <ul className="reveal-item divide-y divide-gray-300 border-y border-gray-300">
          {reasons.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="flex gap-6 py-7">
              <Icon size={34} className="mt-0.5 shrink-0 text-[#00674F]" aria-hidden="true" />
              <div>
                <h3 className="text-2xl font-black leading-tight tracking-tight text-[#2D2D2D]">{title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-gray-600">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhySection;
