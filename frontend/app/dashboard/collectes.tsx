"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Inbox,
  Loader2,
  PackageCheck,
  Plus,
  Scale,
  Search,
  Truck,
  X,
} from "lucide-react";
import type {
  CollectionFilters,
  CollectionRecord,
  CollectionStatus,
  CollectionStats,
  NewCollectionInput,
} from "../lib/api";
import { formatDate, formatWeight, statusColors } from "../lib/format";
import CollectionForm from "./collection-form";

type CollectesViewProps = {
  collections: CollectionRecord[];
  stats: CollectionStats | null;
  count: number;
  page: number;
  pageSize: number;
  filters: CollectionFilters;
  loading: boolean;
  error: string;
  onFiltersChange: (filters: CollectionFilters) => void;
  onPageChange: (page: number) => void;
  onCreate: (payload: NewCollectionInput) => Promise<void>;
};

const statusOptions: { value: CollectionStatus | ""; label: string }[] = [
  { value: "", label: "Tous les statuts" },
  { value: "valorise", label: "Valorisé" },
  { value: "transit", label: "En Transit" },
  { value: "expertise", label: "Expertise" },
];

const CollectesView = ({
  collections,
  stats,
  count,
  page,
  pageSize,
  filters,
  loading,
  error,
  onFiltersChange,
  onPageChange,
  onCreate,
}: CollectesViewProps) => {
  const [showForm, setShowForm] = useState(false);

  const totalPages = Math.max(1, Math.ceil(count / pageSize));
  const hasFilters = filters.status !== "" || filters.search !== "";

  const summary = [
    {
      label: "Masse totale suivie",
      value: stats ? formatWeight(Number(stats.total_weight_kg)) : "—",
      icon: <Scale size={20} />,
    },
    {
      label: "Collectes valorisées",
      value: stats ? stats.valorized.toString() : "—",
      icon: <PackageCheck size={20} />,
    },
    {
      label: "En transit",
      value: stats ? stats.in_transit.toString() : "—",
      icon: <Truck size={20} />,
    },
  ];

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("search");
    onFiltersChange({ ...filters, search: String(value ?? "").trim() });
  };

  const resetFilters = () => {
    onFiltersChange({ status: "", search: "" });
  };

  return (
    <div className="p-10 space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {summary.map((item) => (
          <div key={item.label} className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#F4F4F1] text-[#00674F] flex items-center justify-center mb-6">
              {item.icon}
            </div>
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{item.label}</p>
            <p className="text-3xl font-black text-[#083344] tracking-tighter">{item.value}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <CollectionForm onSubmit={onCreate} onClose={() => setShowForm(false)} />
      )}

      <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="text-[#083344] font-black uppercase tracking-tighter text-lg">Mes Collectes</h3>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
              Historique complet synchronisé avec l&apos;API Bissa
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <form onSubmit={handleSearch} className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"
                size={14}
              />
              <input
                key={filters.search}
                name="search"
                type="search"
                defaultValue={filters.search}
                placeholder="Référence ou matière"
                aria-label="Rechercher une collecte"
                className="rounded-2xl bg-[#F4F4F1] border-none py-3 pl-11 pr-4 text-xs font-bold text-[#083344] w-56 outline-none focus:ring-2 focus:ring-[#00674F]/20 transition-all"
              />
            </form>

            <select
              value={filters.status}
              onChange={(event) =>
                onFiltersChange({
                  ...filters,
                  status: event.target.value as CollectionFilters["status"],
                })
              }
              aria-label="Filtrer par statut"
              className="rounded-2xl bg-[#F4F4F1] border-none px-4 py-3 text-[10px] font-black uppercase tracking-[0.15em] text-[#083344] outline-none focus:ring-2 focus:ring-[#00674F]/20 transition-all"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-3 py-3 text-[10px] font-black uppercase tracking-[0.15em] text-gray-400 hover:text-[#083344] transition-colors"
              >
                <X size={12} />
                Réinitialiser
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowForm((open) => !open)}
              className="inline-flex items-center gap-2 rounded-full bg-[#083344] px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-[#00674F] transition-all"
            >
              <Plus size={14} />
              Nouvelle collecte
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F4F4F1]/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                <th className="px-8 py-5">Référence</th>
                <th className="px-8 py-5">Date</th>
                <th className="px-8 py-5">Matière</th>
                <th className="px-8 py-5">Masse</th>
                <th className="px-8 py-5">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading && (
                <tr>
                  <td colSpan={5} className="px-8 py-16 text-center">
                    <Loader2 className="mx-auto text-[#00674F] animate-spin mb-3" size={24} />
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      Chargement des collectes...
                    </p>
                  </td>
                </tr>
              )}
              {!loading && error && (
                <tr>
                  <td colSpan={5} className="px-8 py-16 text-center">
                    <p className="text-xs font-bold text-red-500" role="alert">
                      {error}
                    </p>
                  </td>
                </tr>
              )}
              {!loading && !error && collections.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-16 text-center">
                    <Inbox className="mx-auto text-gray-300 mb-3" size={28} />
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      {hasFilters
                        ? "Aucune collecte ne correspond aux filtres"
                        : "Aucune collecte pour le moment"}
                    </p>
                  </td>
                </tr>
              )}
              {!loading &&
                !error &&
                collections.map((collection) => (
                  <tr key={collection.id} className="hover:bg-[#F4F4F1]/30 transition-colors">
                    <td className="px-8 py-6 font-black text-[#083344] text-xs uppercase">
                      {collection.reference}
                    </td>
                    <td className="px-8 py-6 text-[11px] font-bold text-gray-400">
                      {formatDate(collection.collected_on)}
                    </td>
                    <td className="px-8 py-6 text-sm font-bold text-[#083344] uppercase tracking-tight">
                      {collection.material}
                    </td>
                    <td className="px-8 py-6 text-sm font-black text-[#083344]">
                      {formatWeight(Number(collection.weight_kg))}
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${statusColors[collection.status] ?? "bg-gray-100 text-gray-500"}`}>
                        {collection.status_label}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-8 py-6 border-t border-gray-50 bg-gray-50/30">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            {count} collecte{count > 1 ? "s" : ""} · page {page} / {totalPages}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1 || loading}
              className="inline-flex items-center gap-1 rounded-full border border-gray-100 bg-white px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.15em] text-[#083344] hover:border-[#00674F] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={13} />
              Précédent
            </button>
            <button
              type="button"
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages || loading}
              className="inline-flex items-center gap-1 rounded-full border border-gray-100 bg-white px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.15em] text-[#083344] hover:border-[#00674F] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Suivant
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectesView;
