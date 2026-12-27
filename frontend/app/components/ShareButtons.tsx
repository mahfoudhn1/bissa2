"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

const ui = {
  fr: { title: "Partager cet article", copy: "Copier le lien", copied: "Lien copié", manual: "Copiez ce lien :", insta: "Lien copié. Collez-le dans votre story ou votre message Instagram." },
  ar: { title: "شاركوا هذا المقال", copy: "نسخ الرابط", copied: "تم نسخ الرابط", manual: "انسخوا هذا الرابط:", insta: "تم نسخ الرابط. الصقوه في قصتكم أو في رسالة على إنستغرام." },
};

// Boutons de partage affichés sous chaque article
export default function ShareButtons({ url, title, lang }: { url: string; title: string; lang: "fr" | "ar" }) {
  const c = ui[lang];
  const [state, setState] = useState<"idle" | "copied" | "manual" | "insta">("idle");
  const u = encodeURIComponent(url);
  const links = [
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, color: "bg-[#0866FF]" },
    { name: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`, color: "bg-[#075E54]" },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, color: "bg-[#0A66C2]" },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
      setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("manual");
    }
  };

  const canUseMenu = () => typeof navigator.share === "function" && window.matchMedia("(pointer: coarse)").matches;

  // Sur téléphone, les applications Facebook et LinkedIn gèrent mal le lien de partage web : on passe par le menu de partage
  const openMenu = (e: React.MouseEvent) => {
    if (!canUseMenu()) return;
    e.preventDefault();
    navigator.share({ url }).catch((err) => {
      if (!(err instanceof DOMException && err.name === "AbortError")) setState("manual");
    });
  };

  // Instagram n'a pas de lien de partage : menu de partage du téléphone, sinon copie du lien
  const instagram = async () => {
    if (canUseMenu()) {
      try {
        await navigator.share({ url });
        return;
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setState("insta");
      window.open("https://www.instagram.com/", "_blank", "noopener");
    } catch {
      setState("manual");
    }
  };

  return (
    <section className="mt-10 border-t border-gray-200 pt-7">
      <h2 className="text-xl font-black">{c.title}</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {links.map((l) => (
          <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" onClick={l.name === "WhatsApp" ? undefined : openMenu} className={`rounded-full px-6 py-3 font-bold text-white transition-opacity hover:opacity-85 ${l.color}`}>{l.name}</a>
        ))}
        <button type="button" onClick={instagram} className="cursor-pointer rounded-full bg-[#C13584] px-6 py-3 font-bold text-white transition-opacity hover:opacity-85">Instagram</button>
        <button type="button" onClick={copy} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gray-400 px-6 py-3 font-bold hover:border-[#00674F] hover:text-[#00674F]">
          {state === "copied" ? <Check size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}
          <span aria-live="polite">{state === "copied" ? c.copied : c.copy}</span>
        </button>
      </div>
      {state === "insta" && <p role="status" className="mt-4 text-gray-600">{c.insta}</p>}
      {state === "manual" && <p className="mt-4 break-all">{c.manual} <span dir="ltr">{url}</span></p>}
    </section>
  );
}
