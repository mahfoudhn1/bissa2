"use client";

import { useEffect, useState } from 'react';

// Effet machine à écrire : chaque mot est tapé, reste affiché, puis s'efface.
// onMot prévient l'accueil du mot en cours, pour changer la photo.
const TexteTape = ({ mots, onMot }: { mots: string[]; onMot?: (index: number) => void }) => {
  const [etat, setEtat] = useState({ mot: 0, n: mots[0].length, efface: true });
  const mot = mots[etat.mot];

  useEffect(() => { onMot?.(etat.mot); }, [etat.mot, onMot]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const plein = etat.efface && etat.n === mot.length;
    const attente = plein ? 3000 : etat.efface ? 40 : 90;
    const id = setTimeout(() => {
      setEtat((e) => {
        if (!e.efface) return { ...e, n: e.n + 1, efface: e.n + 1 >= mot.length };
        if (e.n > 0) return { ...e, n: e.n - 1 };
        return { mot: (e.mot + 1) % mots.length, n: 1, efface: false };
      });
    }, attente);
    return () => clearTimeout(id);
  }, [etat, mot, mots.length]);

  return (
    <span className="block whitespace-nowrap">
      <span data-tape>{mot.slice(0, etat.n)}</span>
      <span className="curseur">&nbsp;</span>
    </span>
  );
};

export default TexteTape;
