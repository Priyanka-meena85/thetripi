export const QUOTATION_STATUSES = ["DRAFT", "SENT", "ACCEPTED", "REJECTED", "EXPIRED"] as const;
export type QuotationStatus = (typeof QUOTATION_STATUSES)[number];

export const QUOTATION_STATUS_META: Record<QuotationStatus, { label: string; badgeClass: string; dot: string }> = {
  DRAFT: { label: "Draft", badgeClass: "bg-slate-100 text-slate-700", dot: "#94A3B8" },
  SENT: { label: "Sent", badgeClass: "bg-brand-blue/15 text-brand-blue-dark", dot: "#3B82C4" },
  ACCEPTED: { label: "Accepted", badgeClass: "bg-emerald-100 text-emerald-700", dot: "#059669" },
  REJECTED: { label: "Rejected", badgeClass: "bg-rose-100 text-rose-700", dot: "#E11D48" },
  EXPIRED: { label: "Expired", badgeClass: "bg-amber-100 text-amber-700", dot: "#D97706" },
};

export const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const BOOKING_STATUS_META: Record<BookingStatus, { label: string; badgeClass: string; dot: string }> = {
  PENDING: { label: "Pending", badgeClass: "bg-amber-100 text-amber-700", dot: "#D97706" },
  CONFIRMED: { label: "Confirmed", badgeClass: "bg-brand-blue/15 text-brand-blue-dark", dot: "#3B82C4" },
  COMPLETED: { label: "Completed", badgeClass: "bg-emerald-100 text-emerald-700", dot: "#059669" },
  CANCELLED: { label: "Cancelled", badgeClass: "bg-rose-100 text-rose-700", dot: "#E11D48" },
};

export const BOOKING_TYPES = ["PACKAGE", "FLIGHT", "HOTEL", "VISA", "GROUP_TRIP", "CUSTOM_HOLIDAY"] as const;
export type BookingType = (typeof BOOKING_TYPES)[number];

export const BOOKING_TYPE_META: Record<BookingType, { label: string }> = {
  PACKAGE: { label: "Package" },
  FLIGHT: { label: "Flight" },
  HOTEL: { label: "Hotel" },
  VISA: { label: "Visa" },
  GROUP_TRIP: { label: "Group Trip" },
  CUSTOM_HOLIDAY: { label: "Custom Holiday" },
};

export const PAYMENT_METHODS = ["CASH", "BANK_TRANSFER", "UPI", "CARD", "RAZORPAY"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const REFUND_STATUSES = ["REQUESTED", "APPROVED", "REJECTED", "PROCESSED"] as const;
export type RefundStatus = (typeof REFUND_STATUSES)[number];

export const REFUND_STATUS_META: Record<RefundStatus, { label: string; badgeClass: string }> = {
  REQUESTED: { label: "Requested", badgeClass: "bg-amber-100 text-amber-700" },
  APPROVED: { label: "Approved", badgeClass: "bg-brand-blue/15 text-brand-blue-dark" },
  REJECTED: { label: "Rejected", badgeClass: "bg-rose-100 text-rose-700" },
  PROCESSED: { label: "Processed", badgeClass: "bg-emerald-100 text-emerald-700" },
};

export const VENDOR_PAYMENT_STATUSES = ["PENDING", "PAID"] as const;
export type VendorPaymentStatus = (typeof VENDOR_PAYMENT_STATUSES)[number];

export type QuotationItem = { description: string; quantity: number; unitPrice: number; amount: number };

export function computeTotals(items: QuotationItem[], taxPercent: number) {
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const taxAmount = Math.round((subtotal * taxPercent) / 100);
  const total = subtotal + taxAmount;
  return { subtotal, taxAmount, total };
}
