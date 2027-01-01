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

export const LEAD_CATEGORIES = ["FLIGHT", "HOTEL", "VISA", "CUSTOM_HOLIDAY", "PACKAGE", "GENERAL"] as const;
export type LeadCategory = (typeof LEAD_CATEGORIES)[number];

export const LEAD_CATEGORY_META: Record<LeadCategory, { label: string }> = {
  FLIGHT: { label: "Flight" },
  HOTEL: { label: "Hotel" },
  VISA: { label: "Visa" },
  CUSTOM_HOLIDAY: { label: "Custom Holiday" },
  PACKAGE: { label: "Package enquiry" },
  GENERAL: { label: "General" },
};

export function deriveLeadCategory(source: string): LeadCategory {
  if (source === "flight-booking") return "FLIGHT";
  if (source === "hotel-booking") return "HOTEL";
  if (source === "visa-assistance") return "VISA";
  if (source === "customize-trip") return "CUSTOM_HOLIDAY";
  if (source.startsWith("package-") || source.startsWith("book-now-")) return "PACKAGE";
  return "GENERAL";
}
