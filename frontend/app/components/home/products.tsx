"use client";

import React from 'react';
import { useLang } from '../../i18n';
import Link from 'next/link';
import { ArrowRight, Info, Package, Trash2, Truck, ClipboardList, Users, Award, FileLock2, BarChart3, LayoutDashboard } from 'lucide-react';

const BissaProducts = () => {
  const { t, l } = useLang();
  const plans = [
    {
      name: "S",
      type: t("Commerces et PME"),
      who: t("Supérettes, supermarchés, parcs de loisirs, petites entreprises"),
      includes: [
        { label: t("Visite et évaluation de vos déchets"), icon: <ClipboardList size={16} /> },
        { label: t("BissaBox et poubelles de 120 L"), icon: <Trash2 size={16} /> },
        { label: t("Collecte périodique fixée après la visite"), icon: <Truck size={16} /> },
        { label: t("Certificat annuel de collecte et de valorisation"), icon: <Award size={16} /> },
      ],
      color: "bg-[#F4F4F1]",
      textColor: "text-[#2D2D2D]",
      buttonStyle: "bg-[#083344] text-white hover:bg-[#00674F]",
      cta: t("Demander une visite"),
      message: t("Bonjour, je souhaite une visite pour le Pack S (commerces et PME).")
    },
    {
      name: "M",
      type: t("Bureaux et administrations"),
      who: t("Administrations, banques, assurances, télécoms, sièges sociaux"), highlight: true,
      includes: [
        { label: t("BissaBox installées dans vos espaces"), icon: <Package size={16} /> },
        { label: t("Formation de vos équipes au tri"), icon: <Users size={16} /> },
        { label: t("Collecte planifiée et suivi des quantités"), icon: <Truck size={16} /> },
        { label: t("Destruction de documents confidentiels, avec attestation"), icon: <FileLock2 size={16} /> },
        { label: t("Certificat annuel de collecte et de valorisation"), icon: <Award size={16} /> },
        { label: t("Espace client en ligne (bientôt disponible)"), icon: <LayoutDashboard size={16} /> },
      ],
      color: "bg-[#00674F]",
      textColor: "text-white",
      buttonStyle: "bg-white text-[#00674F] hover:bg-[#2D2D2D] hover:text-white",
      cta: t("Demander un devis"),
      message: t("Bonjour, je souhaite un devis pour le Pack M (bureaux et administrations).")
    },
    {
      name: "XL",
      type: t("Industrie et grande distribution"),
      who: t("Usines, grandes entreprises, distributeurs, hypermarchés"),
      includes: [
        { label: t("Diagnostic du site et plan de collecte"), icon: <ClipboardList size={16} /> },
        { label: t("BissaBox, poubelles de 120 L et conteneurs"), icon: <Trash2 size={16} /> },
        { label: t("Formation de vos équipes au tri"), icon: <Users size={16} /> },
        { label: t("Suivi par type de déchet et rapports sur demande"), icon: <BarChart3 size={16} /> },
        { label: t("Certificat annuel de collecte et de valorisation"), icon: <Award size={16} /> },
        { label: t("Espace client en ligne (bientôt disponible)"), icon: <LayoutDashboard size={16} /> },
      ],
      color: "bg-[#083344]",
      textColor: "text-white",
      buttonStyle: "bg-white text-[#083344] hover:bg-[#00674F] hover:text-white",
      cta: t("Demander un audit"),
      message: t("Bonjour, je souhaite un audit pour le Pack XL (industrie et grande distribution).")
    },
  ];

  return (
    <section className="py-24 px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header - Aligned with BissaLab/BissaCycle Design Pattern */}
        <div className="reveal-stagger flex flex-col md:flex-row items-end justify-between gap-6 mb-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-1.5 bg-[#00674F] rounded-full" />
              <span className="text-[#2D2D2D] font-black uppercase tracking-[0.2em] text-[11px]">{t("Packs S, M et XL")}</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-[#2D2D2D] uppercase leading-[0.9]">
              {t("Nos")}{' '}<br />
              <span className="text-gray-300">{t("Offres.")}</span>
            </h2>
          </div>
          <p className="text-gray-500 font-medium max-w-[350px] text-end md:mb-2 italic">
            {t("\"Une solution adaptée à chaque activité, du bureau à l'usine.\"")}
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="reveal-stagger grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative ${plan.color} p-8 xl:p-10 rounded-[40px] flex flex-col transition-all duration-700 hover:-translate-y-4 ${plan.highlight ? 'shadow-[0_20px_50px_rgba(0,103,79,0.3)]' : 'shadow-xl'}`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#2D2D2D] text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  {t("Recommandé pour les bureaux")}
                </div>
              )}

              <div className="mb-10">
                <p className={`text-xl font-black uppercase tracking-tight ${plan.textColor}`}>{t("Pack")}{' '}<span className="block text-7xl tracking-tighter">{plan.name}</span></p>
                <h3 className={`mt-5 text-2xl font-black leading-tight ${plan.textColor}`}>{plan.type}</h3>
                <p className={`mt-2 text-sm font-medium opacity-80 ${plan.textColor}`}>{plan.who}</p>
              </div>

              <div className="flex-grow space-y-5 mb-14">
                {plan.includes.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center transition-colors duration-300 ${plan.name !== "S" ? 'bg-white/10 text-white' : 'bg-[#083344]/5 text-[#083344]'}`}>
                      {item.icon}
                    </div>
                    <span className={`text-[15px] font-semibold leading-snug ${plan.textColor}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <a href={`https://wa.me/213697228406?text=${encodeURIComponent(plan.message)}`} target="_blank" rel="noopener noreferrer" className={`w-full py-6 rounded-full font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-3 transition-all duration-300 active:scale-95 ${plan.buttonStyle}`}>
                {plan.cta}
                <ArrowRight size={18} />
              </a>
            </div>
          ))}
        </div>

        <p className="reveal-item mt-10 text-center text-gray-600">
          {t("Chaque offre est confirmée par un devis après visite. Les déchets dangereux ne sont pas inclus.")}{' '}
          <Link href={l("/secteurs")} className="font-bold text-[#00674F] underline underline-offset-4">{t("Trouver l'offre de votre secteur")}</Link>
        </p>

        {/* Support Section */}
        <div className="reveal-item mt-12 text-center">
           <div className="inline-flex items-center gap-4 bg-white px-10 py-6 rounded-3xl border border-gray-100 shadow-sm">
              <div className="w-10 h-10 bg-[#F4F4F1] rounded-full flex items-center justify-center">
                <Info size={18} className="text-[#00674F]" />
              </div>
              <p className="text-sm font-bold text-[#2D2D2D] uppercase tracking-tighter">
                {t("Besoin d'un audit spécifique ?")}{' '}<Link href={l("/bissalab")} className="text-[#00674F] hover:underline underline-offset-4">{t("Consulter BissaLab")}</Link>
              </p>
           </div>
        </div>

      </div>
    </section>
  );
};

export default BissaProducts;