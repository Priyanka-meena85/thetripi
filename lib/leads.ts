export const LEAD_STATUSES = ["NEW", "CONTACTED", "CONVERTED", "LOST"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_META: Record<
  LeadStatus,
  { label: string; badgeClass: string; dot: string }
> = {
  NEW: { label: "New", badgeClass: "bg-brand-blue/15 text-brand-blue-dark", dot: "#3B82C4" },
  CONTACTED: { label: "Contacted", badgeClass: "bg-amber-100 text-amber-700", dot: "#D97706" },
  CONVERTED: { label: "Converted", badgeClass: "bg-emerald-100 text-emerald-700", dot: "#059669" },
  LOST: { label: "Lost", badgeClass: "bg-rose-100 text-rose-700", dot: "#E11D48" },
};
