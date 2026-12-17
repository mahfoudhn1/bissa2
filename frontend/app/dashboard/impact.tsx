"use client";

import { Award, CalendarClock, Leaf, Recycle, Zap } from "lucide-react";
import type { Impact } from "../lib/api";
import { formatDate } from "../lib/format";

const ImpactView = ({ impact }: { impact: Impact }) => {
  const metrics = [
    {
      label: "Indice de tri",
      value: impact.sorting_index,
      unit: "%",
      icon: <Recycle size={18} />,
    },
    {
      label: "Objectif circularité",
      value: impact.circularity,
      unit: "%",
      icon: <Award size={18} />,
    },
  ];

  return (
    <div className="p-10 space-y-10">
      <div className="bg-[#0B1C14] p-10 rounded-[40px] text-white relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <div className="flex items-center gap-1.5 mb-4">
              <Zap size={14} className="text-[#00674F]" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#00674F]">Points Bissa</p>
            </div>
            <p className="text-5xl font-black tracking-tighter">
              {impact.points.toLocaleString("fr-FR")} <span className="text-lg text-white/40">PTS</span>
            </p>
            <p className="text-gray-400 uppercase text-[10px] font-bold tracking-widest mt-2">
              Score de durabilité actuel
            </p>
          </div>

          <div className="flex gap-10">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Flux valorisé</p>
              <p className="text-2xl font-black">
                {impact.valorized_tons.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} t
              </p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">CO2 évité</p>
              <p className="text-2xl font-black">{impact.carbon_saved_kg.toLocaleString("fr-FR")} kg</p>
            </div>
          </div>
        </div>
        <Recycle size={340} className="absolute -bottom-24 -right-24 text-white opacity-[0.03] -rotate-12" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                {metric.label}
              </span>
              <span className="w-10 h-10 rounded-xl bg-[#F4F4F1] text-[#00674F] flex items-center justify-center">
                {metric.icon}
              </span>
            </div>
            <p className="text-4xl font-black text-[#083344] tracking-tighter mb-4">
              {metric.value}
              <span className="text-sm text-gray-300 uppercase ml-1">{metric.unit}</span>
            </p>
            <div className="w-full h-2 bg-[#F4F4F1] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#00674F] rounded-full"
                style={{ width: `${Math.min(100, Math.max(0, metric.value))}%` }}
              />
            </div>
          </div>
        ))}

        <div className="bg-[#F4F4F1] p-8 rounded-[32px] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              Prochaine collecte
            </span>
            <span className="w-10 h-10 rounded-xl bg-white text-[#00674F] flex items-center justify-center">
              <CalendarClock size={18} />
            </span>
          </div>
          <p className="text-2xl font-black text-[#083344] tracking-tighter">
            {formatDate(impact.next_collection)}
          </p>
          <p className="mt-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#00674F]">
            <Leaf size={12} /> Collecte planifiée par BissaLab
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImpactView;
