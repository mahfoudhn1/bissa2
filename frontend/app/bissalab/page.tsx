"use client";

import React from 'react';
import Link from 'next/link';
import { useLang } from '../i18n';
import { 
  ShieldCheck, 
  BookOpen, 
  Lock, 
  FileText, 
  Users, 
  Zap, 
  HardHat, 
  CheckCircle, 
  ArrowRight,
  ClipboardCheck
} from 'lucide-react';
import Header from '../components/home/header';
import Footer from '../components/home/footer';

const BissaLabPage = () => {
  const { t, l } = useLang();
  return (
    <div className="bg-white min-h-screen font-sans selection:bg-[#083344] selection:text-white">
      <Header/>
      
      {/* --- HERO SECTION: PETROL BLUE AUTHORITY --- */}
      <section className="relative bg-white pt-40 pb-24 px-6 lg:px-16 overflow-hidden">
        {/* Abstract pattern - Emerald technical glow */}
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#083344] rounded-full opacity-10 blur-3xl -z-0" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-1.5 bg-[#083344] rounded-full" />
            <span className="text-[#2D2D2D] font-black uppercase tracking-[0.2em] text-[11px]">{t("Pôle Expertise & Ingénierie")}</span>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
                <h1 className="text-6xl md:text-9xl font-black uppercase leading-[0.85] text-[#2D2D2D] tracking-tighter mb-10">
                  Bissa<br /><span className="text-[#083344]">{t("Lab.")}</span>
                </h1>
                <p className="text-gray-500 max-w-xl text-xl font-medium leading-relaxed border-s-4 border-[#083344] ps-6">
                  {t("Maîtrise des risques et optimisation des performances environnementales. Nous transformons vos contraintes réglementaires en leviers de rentabilité.")}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center gap-3 rounded-full border-2 border-[#083344] px-5 py-3">
                    <ClipboardCheck className="text-[#083344]" size={20} />
                    <span className="text-sm font-black uppercase tracking-wider text-[#083344]">{t("Bureau d'études agréé en environnement")}</span>
                  </div>
                  <Link href={l("/autorisation-exploitation")} className="inline-flex items-center gap-3 rounded-full border-2 border-[#083344] bg-[#083344] px-6 py-3 text-sm font-black uppercase tracking-wider text-white hover:opacity-90 transition-opacity">
                    <FileText size={20} />
                    {t("Autorisation d'exploitation")}
                    <ArrowRight size={18} />
                  </Link>
                </div>
            </div>
            <div className="hidden lg:flex justify-end pb-4">
                <div className="backdrop-blur-lg border border-white/10 p-10 bg-[#083344] rounded-[40px] max-w-sm">
                    <ClipboardCheck className="text-white/80 mb-4" size={32} />
                    <p className="text-sm font-bold text-white/80 leading-relaxed italic">
                      {t("\"Une approche pragmatique : nos études ne sont pas des rapports, ce sont des feuilles de route opérationnelles.\"")}
                    </p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- BUREAU D'ÉTUDES: BENTO STYLE --- */}
      <section className="py-24 px-6 lg:px-16 bg-[#F4F4F1]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <h2 className="text-4xl md:text-5xl font-black uppercase text-[#2D2D2D] tracking-tighter leading-none">
              {t("Maîtrise des")}{' '}<br /><span className="text-gray-400">{t("Risques Critiques")}</span>
            </h2>
            <div className="bg-white px-6 py-3 rounded-full border border-gray-200 flex items-center gap-3 shadow-sm">
                <ShieldCheck size={18} className="text-[#083344]" />
                <span className="text-[11px] font-black uppercase tracking-widest text-[#2D2D2D]">{t("Conformité ICPE")}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: t("Étude d'Impact (EIE)"), desc: t("Évaluation rigoureuse des effets de vos projets sur l'écosystème pour garantir leur acceptabilité.") },
              { title: t("Étude de Danger (EDD)"), desc: t("Identification des risques technologiques et définition des barrières de sécurité industrielles.") },
              { title: t("Plans d'Intervention et de Sûreté (PII / PSI)"), desc: t("PII : organiser les secours en cas d'accident. PSI : protéger le site, les personnes et les biens contre la malveillance.") },
              { title: t("Audit Environnemental"), desc: t("Diagnostic exhaustif pour identifier les non-conformités et optimiser vos ressources.") }
            ].map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all duration-500 group border border-gray-100">
                <div className="flex justify-between items-start mb-6">
                  <h4 className="font-black text-[#2D2D2D] uppercase text-xl tracking-tighter max-w-[200px]">{item.title}</h4>
                  <div className="w-12 h-12 bg-[#F4F4F1] text-[#2D2D2D] group-hover:bg-[#083344] group-hover:text-white rounded-xl flex items-center justify-center transition-colors">
                    <FileText size={20} />
                  </div>
                </div>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FORMATION: THE HIGHLIGHT SECTION --- */}
      <section className="py-32 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-2">
              <div className="w-12 h-1.5 bg-[#083344] rounded-full mb-6" />
              <h2 className="text-5xl font-black uppercase text-[#2D2D2D] tracking-tighter mb-6">
                {t("Le Savoir est")}{' '}<br /><span className="text-[#083344]">{t("un Moteur")}</span>
              </h2>
              <p className="text-gray-500 font-medium mb-8">
                {t("Nous formons vos équipes pour transformer vos contraintes environnementales en leviers de performance durable.")}
              </p>
              <a href={`https://wa.me/213697228406?text=${encodeURIComponent(t("Bonjour, je souhaite recevoir des informations sur vos formations."))}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-[#083344] text-white px-8 py-4 rounded-full font-black uppercase text-xs tracking-widest hover:bg-[#083344] transition-all">
                {t("Catalogue Formation")}{' '}<ArrowRight size={16} />
              </a>
            </div>

            <div className="lg:col-span-3 grid gap-4">
              {[
                { icon: <Zap />, title: t("Management Environnement"), label: t("Normes ISO & Réglementation") },
                { icon: <CheckCircle />, title: t("Économie Circulaire"), label: t("Éco-conception & Flux") },
                { icon: <HardHat />, title: t("Sécurité Industrielle"), label: t("Risques & Urgences") }
              ].map((box, idx) => (
                <div key={idx} className="flex items-center gap-6 p-8 bg-[#083344] rounded-[32px] text-white group hover:translate-x-4 transition-transform">
                  <div className="text-[#083344] group-hover:scale-125 transition-transform">
                    {React.cloneElement(box.icon, { size: 32 })}
                  </div>
                  <div>
                    <h5 className="font-black uppercase tracking-tight">{box.title}</h5>
                    <p className="text-xs text-white/50 font-bold uppercase tracking-widest">{box.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES TABLE: CLEAN MINIMALISM --- */}
      <section className="pb-32 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="overflow-hidden rounded-[48px] border border-gray-100 shadow-2xl">
            <div className="bg-[#2D2D2D] p-12 text-white flex flex-col md:flex-row justify-between items-center gap-8">
              <div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">{t("Approche : Audit • Action • Acquisition")}</h3>
                <p className="text-gray-400 font-medium">{t("BissaLab s'appuie sur la réalité du terrain de Bissa Environnement.")}</p>
              </div>
              <div className="shrink-0 bg-[#083344] px-6 py-3 rounded-full font-black uppercase text-[10px] tracking-widest">
                {t("Méthodologie Validée")}
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-start">
                <thead className="bg-[#F4F4F1] border-b border-gray-100">
                  <tr>
                    <th className="px-12 py-6 font-black uppercase text-[10px] tracking-widest text-gray-400">{t("Service")}</th>
                    <th className="px-12 py-6 font-black uppercase text-[10px] tracking-widest text-gray-400">{t("Livrable Clé")}</th>
                    <th className="px-12 py-6 font-black uppercase text-[10px] tracking-widest text-gray-400">{t("Impact Client")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { s: t("Audit"), l: t("Rapport de conformité"), i: t("Sécurité juridique totale"), icon: <Lock /> },
                    { s: t("EIE / EDD"), l: t("Dossier réglementaire"), i: t("Autorisation sécurisée"), icon: <FileText /> },
                    { s: t("Formation"), l: t("Certificat de compétences"), i: t("Équipes autonomes"), icon: <Users /> }
                  ].map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-12 py-8 font-black text-[#083344] uppercase">{row.s}</td>
                      <td className="px-12 py-8 text-gray-500 font-medium italic">{row.l}</td>
                      <td className="px-12 py-8">
                        <div className="flex items-center gap-3 font-black text-[#083344] uppercase text-[11px] tracking-tight">
                          {React.cloneElement(row.icon, { size: 14 })} {row.i}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BissaLabPage;