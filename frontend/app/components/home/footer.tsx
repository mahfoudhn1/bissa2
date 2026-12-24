"use client";

import React from 'react';
import { useLang } from '../../i18n';
import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const Footer = () => {
  const { t, l } = useLang();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#F4F4F1] pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        
        {/* TOP SECTION: BENTO-STYLE CONTACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-8 rounded-[32px] shadow-sm flex items-center gap-5 border border-gray-100 transition-all hover:border-[#00674F]">
            {/* ICON: Forest Green */}
            <div className="w-12 h-12 bg-[#2E6F40] rounded-2xl flex items-center justify-center text-white">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{t("Appelez-nous")}</p>
              <p className="text-sm font-black text-[#2D2D2D]"><bdi dir="ltr">+213 697 228 406</bdi></p>
              <p className="text-sm font-black text-[#2D2D2D]"><bdi dir="ltr">+213 540 066 989</bdi></p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] shadow-sm flex items-center gap-5 border border-gray-100 transition-all hover:border-[#00674F]">
            {/* ICON: Petrol Blue */}
            <div className="w-12 h-12 bg-[#083344] rounded-2xl flex items-center justify-center text-white">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{t("Email pro")}</p>
              <p className="text-sm font-black text-[#2D2D2D]">BissaEnvironnement@gmail.com</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] shadow-sm flex items-center gap-5 border border-gray-100 transition-all hover:border-[#00674F]">
            {/* ICON: Forest Green */}
            <div className="w-12 h-12 bg-[#2E6F40] rounded-2xl flex items-center justify-center text-white">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{t("Localisation")}</p>
              <p className="text-sm font-black text-[#2D2D2D]">{t("Chettia, Zone B1, Chlef")}</p>
            </div>
          </div>
        </div>

        {/* MAIN LINKS AREA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="text-3xl font-black tracking-tighter uppercase text-[#2D2D2D] mb-6">
              <bdi dir="ltr">Bissa<span className="text-[#00674F]">.</span></bdi> {/* Emerald Dot */}
            </div>
            <p className="text-gray-500 text-lg font-medium leading-relaxed mb-8 max-w-sm">
              {t("Collecte, recyclage et études environnementales en Algérie.")}
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/p/Bissa-Environnement-61585942101961/", label: "Facebook" },
                { Icon: Instagram, href: "https://www.instagram.com/bissa_environnement/", label: "Instagram" },
                { Icon: Linkedin, href: "https://www.linkedin.com/company/bissa-environnement/", label: "LinkedIn" },
              ].map(({ Icon, href, label }, idx) => (
                <a key={idx} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center text-[#2D2D2D] hover:bg-[#083344] hover:text-white transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-black uppercase text-[11px] tracking-[0.2em] mb-8 text-[#2D2D2D]">{t("Navigation")}</h4>
              <ul className="space-y-4 text-sm font-bold text-gray-500">
                <li><Link href={l("/")} className="hover:text-[#00674F] transition-colors">{t("Accueil")}</Link></li>
                <li><Link href={l("/#about")} className="hover:text-[#00674F] transition-colors">{t("À Propos")}</Link></li>
                <li><Link href={l("/solutions")} className="hover:text-[#00674F] transition-colors">{t("Solutions")}</Link></li>
                <li><Link href={l("/secteurs")} className="hover:text-[#00674F] transition-colors">{t("Secteurs")}</Link></li>
                <li><Link href={l("/bissatrack")} className="hover:text-[#00674F] transition-colors">BissaLink</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black uppercase text-[11px] tracking-[0.2em] mb-8 text-[#2D2D2D]">{t("Entreprise")}</h4>
              <ul className="space-y-4 text-sm font-bold text-gray-500">
                <li><Link href={l("/#contact")} className="hover:text-[#00674F] transition-colors">{t("Contact")}</Link></li>
                <li><a href="https://www.facebook.com/p/Bissa-Environnement-61585942101961/" className="hover:text-[#00674F] transition-colors">{t("Actualités")}</a></li>
                <li><Link href={l("/autorisation-exploitation")} className="hover:text-[#00674F] transition-colors">{t("Autorisation d'exploitation")}</Link></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
               {/* NEWSLETTER: Using Petrol Blue Background */}
               <div className="bg-[#083344] p-8 rounded-[32px] text-white">
                  <p className="text-[10px] font-black uppercase tracking-widest mb-4">{t("Newsletter")}</p>
                  <div className="relative">
                    <input 
                      type="email" 
                      placeholder={t("Email")} 
                      className="w-full bg-white/10 border-none rounded-full px-5 py-3 text-sm focus:ring-2 ring-[#00674F] outline-none"
                    />
                    {/* BUTTON: Emerald Green */}
                    <button className="absolute end-1 top-1 bottom-1 bg-[#00674F] rounded-full px-3 text-white transition-transform hover:scale-105">
                      <ArrowRight size={16} />
                    </button>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="py-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-black tracking-[0.2em] text-gray-400">
          <p>© {currentYear}{' '}{t("Bissa Environnement. Solutions Circulaires.")}</p>
          <p className="text-center md:text-end normal-case tracking-normal">{t("RC")} <bdi dir="ltr">02/01-4573939 A18</bdi> · {t("NIF")} <bdi dir="ltr">191020201130147</bdi></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;