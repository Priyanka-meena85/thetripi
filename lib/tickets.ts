export const TICKET_STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"] as const;
export type TicketStatus = (typeof TICKET_STATUSES)[number];

export const TICKET_STATUS_META: Record<TicketStatus, { label: string; badgeClass: string }> = {
  OPEN: { label: "Open", badgeClass: "bg-blue-100 text-blue-700" },
  IN_PROGRESS: { label: "In progress", badgeClass: "bg-amber-100 text-amber-700" },
  RESOLVED: { label: "Resolved", badgeClass: "bg-emerald-100 text-emerald-700" },
  CLOSED: { label: "Closed", badgeClass: "bg-muted text-foreground/60" },
};

export const TICKET_PRIORITIES = ["LOW", "NORMAL", "HIGH"] as const;
export type TicketPriority = (typeof TICKET_PRIORITIES)[number];

export const TICKET_PRIORITY_META: Record<TicketPriority, { label: string; badgeClass: string }> = {
  LOW: { label: "Low", badgeClass: "bg-muted text-foreground/60" },
  NORMAL: { label: "Normal", badgeClass: "bg-blue-100 text-blue-700" },
  HIGH: { label: "High", badgeClass: "bg-rose-100 text-rose-700" },
};
