import { prisma } from "@/lib/db";

/** "YYYY-MM-DD" in India time, `days` from now. Departure dates are stored as plain dates. */
function istDate(days = 0) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date(Date.now() + days * 86_400_000));
}

export type TodayTask = { id: string; kind: "followup" | "lead" | "departure" | "balance"; label: string; detail: string; href: string };

/**
 * What the team should act on now, in order: follow-ups that are due, new leads nobody has picked up,
 * departures in the next two weeks, and travellers leaving soon who still owe money.
 */
export async function getTodayTasks(): Promise<TodayTask[]> {
  const endOfToday = new Date(`${istDate(0)}T23:59:59.999+05:30`);
  const soon = new Date(`${istDate(14)}T23:59:59.999+05:30`);

  const [followUps, newLeads, departures, bookings] = await Promise.all([
    prisma.lead.findMany({
      where: { status: { in: ["NEW", "CONTACTED"] }, followUpDate: { lte: endOfToday } },
      orderBy: { followUpDate: "asc" },
      take: 8,
      select: { id: true, name: true, phone: true, followUpDate: true },
    }),
    prisma.lead.findMany({
      where: { status: "NEW", assignedToId: null },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, phone: true, createdAt: true },
    }),
    prisma.departure.findMany({
      where: { startDate: { gte: istDate(0), lte: istDate(14) }, status: { not: "CANCELLED" } },
      orderBy: { startDate: "asc" },
      take: 6,
      select: { id: true, startDate: true, seatsLeft: true, status: true, package: { select: { id: true, title: true } } },
    }),
    prisma.booking.findMany({
      where: { status: { in: ["PENDING", "CONFIRMED"] }, departureDate: { lte: soon } },
      orderBy: { departureDate: "asc" },
      take: 30,
      select: {
        id: true,
        bookingNumber: true,
        departureDate: true,
        totalAmount: true,
        amountPaid: true,
        customer: { select: { name: true } },
      },
    }),
  ]);

  const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  const day = (d: Date | string) =>
    new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(
      typeof d === "string" ? new Date(`${d}T00:00:00+05:30`) : d
    );
  const seen = new Set<string>();

  const tasks: TodayTask[] = [];
  for (const l of followUps) {
    seen.add(l.id);
    tasks.push({
      id: `f-${l.id}`,
      kind: "followup",
      label: `Follow up with ${l.name}`,
      detail: l.followUpDate && l.followUpDate < new Date(`${istDate(0)}T00:00:00+05:30`) ? `Overdue since ${day(l.followUpDate)}` : "Due today",
      href: `/admin/leads/${l.id}`,
    });
  }
  for (const l of newLeads) {
    if (seen.has(l.id)) continue;
    tasks.push({ id: `n-${l.id}`, kind: "lead", label: `New lead: ${l.name}`, detail: `Came in ${day(l.createdAt)} · nobody assigned`, href: `/admin/leads/${l.id}` });
  }
  for (const d of departures) {
    tasks.push({
      id: `d-${d.id}`,
      kind: "departure",
      label: `${d.package.title} leaves ${day(d.startDate)}`,
      detail: d.status === "SOLD_OUT" ? "Sold out" : d.seatsLeft != null ? `${d.seatsLeft} seat${d.seatsLeft === 1 ? "" : "s"} left` : "Seats not set",
      href: `/admin/packages/${d.package.id}#departures`,
    });
  }
  for (const b of bookings) {
    const due = b.totalAmount - b.amountPaid;
    if (due <= 0) continue;
    tasks.push({
      id: `b-${b.id}`,
      kind: "balance",
      label: `${b.customer.name} still owes ${rupees(due)}`,
      detail: `${b.bookingNumber}${b.departureDate ? ` · travels ${day(b.departureDate)}` : ""}`,
      href: `/admin/bookings/${b.id}`,
    });
  }
  return tasks;
}
