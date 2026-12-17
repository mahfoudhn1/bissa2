"use client";

import React, { useState } from "react";
import { Loader2, Plus, X } from "lucide-react";
import { ApiError } from "../lib/api";
import type { CollectionStatus, NewCollectionInput } from "../lib/api";

const statusOptions: { value: CollectionStatus; label: string }[] = [
  { value: "transit", label: "En Transit" },
  { value: "valorise", label: "Valorisé" },
  { value: "expertise", label: "Expertise" },
];

const today = () => new Date().toISOString().slice(0, 10);

const fieldLabel =
  "text-[10px] font-black uppercase tracking-[0.2em] text-gray-400";
const fieldInput =
  "w-full mt-3 rounded-2xl bg-[#F4F4F1] px-5 py-3 text-sm font-bold text-[#083344] outline-none focus:ring-2 focus:ring-[#00674F]/20 transition-all";

type CollectionFormProps = {
  onSubmit: (payload: NewCollectionInput) => Promise<void>;
  onClose: () => void;
};

const CollectionForm = ({ onSubmit, onClose }: CollectionFormProps) => {
  const [collectedOn, setCollectedOn] = useState(today);
  const [material, setMaterial] = useState("");
  const [weight, setWeight] = useState("");
  const [status, setStatus] = useState<CollectionStatus>("transit");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const weightKg = Number(weight.replace(",", "."));

    if (!material.trim()) {
      setError("Indiquez la matière de la collecte.");
      return;
    }
    if (!collectedOn) {
      setError("Sélectionnez une date de collecte.");
      return;
    }
    if (!Number.isFinite(weightKg) || weightKg <= 0) {
      setError("La masse doit être un nombre supérieur à 0 kg.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onSubmit({
        collected_on: collectedOn,
        material: material.trim(),
        weight_kg: weightKg,
        status,
      });
      onClose();
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Impossible d'enregistrer la collecte."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm p-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h3 className="text-[#083344] font-black uppercase tracking-tighter text-lg">
            Nouvelle Collecte
          </h3>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
            Enregistrement direct dans l&apos;API Bissa
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le formulaire"
          className="p-2 rounded-xl text-gray-400 hover:bg-[#F4F4F1] hover:text-[#083344] transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <label htmlFor="collected_on" className={fieldLabel}>
              Date de collecte
            </label>
            <input
              id="collected_on"
              type="date"
              value={collectedOn}
              onChange={(event) => setCollectedOn(event.target.value)}
              required
              className={fieldInput}
            />
          </div>

          <div>
            <label htmlFor="material" className={fieldLabel}>
              Matière
            </label>
            <input
              id="material"
              type="text"
              value={material}
              onChange={(event) => setMaterial(event.target.value)}
              placeholder="Plastique PET"
              maxLength={120}
              required
              className={fieldInput}
            />
          </div>

          <div>
            <label htmlFor="weight_kg" className={fieldLabel}>
              Masse (kg)
            </label>
            <input
              id="weight_kg"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
              placeholder="1250"
              required
              className={fieldInput}
            />
          </div>

          <div>
            <label htmlFor="status" className={fieldLabel}>
              Statut logistique
            </label>
            <select
              id="status"
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as CollectionStatus)
              }
              className={fieldInput}
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="text-xs font-bold text-red-500" role="alert">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-[#083344] transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[#083344] px-8 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white hover:bg-[#00674F] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <Loader2 className="animate-spin" size={14} />
            ) : (
              <Plus size={14} />
            )}
            {saving ? "Enregistrement..." : "Créer la collecte"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CollectionForm;
