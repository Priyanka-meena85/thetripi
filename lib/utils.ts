export { cn } from "cn";

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateShort(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}


/** "₹12,999", or "Price on request" while the client has not priced the trip. */
export function formatPriceOrRequest(amount?: number | null) {
  return amount === undefined || amount === null ? "Price on request" : formatPrice(amount);
}

/** "6N/7D", or "6N" until the client confirms the day count. */
export function formatDuration(nights: number, days?: number) {
  // The client's own wording, e.g. "7 Days & 8 Nights".
  const n = `${nights} ${nights === 1 ? "Night" : "Nights"}`;
  return days ? `${days} ${days === 1 ? "Day" : "Days"} & ${n}` : n;
}
