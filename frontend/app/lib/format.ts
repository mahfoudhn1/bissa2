import type { CollectionStatus } from "./api";

export function formatDate(value: string | null | undefined): string {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatWeight(weightKg: number): string {
  if (weightKg >= 1000) {
    return `${(weightKg / 1000).toLocaleString("fr-FR", {
      maximumFractionDigits: 1,
    })} t`;
  }

  return `${weightKg.toLocaleString("fr-FR", {
    maximumFractionDigits: 0,
  })} kg`;
}

export const statusColors: Record<CollectionStatus, string> = {
  valorise: "bg-[#00674F]/10 text-[#00674F]",
  transit: "bg-[#083344]/10 text-[#083344]",
  expertise: "bg-gray-100 text-gray-500",
};
