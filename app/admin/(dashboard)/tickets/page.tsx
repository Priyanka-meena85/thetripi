import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { getTicketsPage } from "@/lib/db/tickets";
import { TICKET_STATUSES, TICKET_STATUS_META, TICKET_PRIORITY_META, type TicketStatus, type TicketPriority } from "@/lib/tickets";
import { AdminPagination } from "@/components/admin/pagination";
import { parsePage } from "@/lib/pagination";
import { formatDate, cn } from "@/lib/utils";


export const metadata: Metadata = { title: "Support tickets" };
export const dynamic = "force-dynamic";

export default async function TicketsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const { status, page: pageParam } = await searchParams;
  const activeStatus = TICKET_STATUSES.includes(status as TicketStatus) ? (status as TicketStatus) : undefined;
  const page = parsePage(pageParam);
  const { items: tickets, total, pageCount } = await getTicketsPage({ status: activeStatus }, page);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Support tickets</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {total} ticket{total === 1 ? "" : "s"}
          </p>
        </div>
        <Link
          href="/admin/tickets/new"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Plus className="size-4" />
          New ticket
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          href="/admin/tickets"
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
            !activeStatus ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
          )}
        >
          All
        </Link>
        {TICKET_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/tickets?status=${s}`}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              activeStatus === s ? "bg-navy text-white" : "bg-muted text-foreground/70 hover:bg-muted/70"
            )}
          >
            {TICKET_STATUS_META[s].label}
          </Link>
        ))}
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Ticket #</th>
              <th className="px-4 py-3 font-medium">Subject</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Assigned</th>
              <th className="px-4 py-3 font-medium">Created</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tickets.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-muted-foreground">
                  No tickets here yet.
                </td>
              </tr>
            )}
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium text-foreground">
                  <Link href={`/admin/tickets/${ticket.id}`} className="hover:text-brand-blue-dark hover:underline">
                    {ticket.ticketNumber}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{ticket.subject}</td>
                <td className="px-4 py-3 text-muted-foreground">{ticket.customer?.name ?? "—"}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${TICKET_PRIORITY_META[ticket.priority as TicketPriority].badgeClass}`}
                  >
                    {TICKET_PRIORITY_META[ticket.priority as TicketPriority].label}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{ticket.assignedTo?.name ?? "—"}</td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(ticket.createdAt.toISOString())}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${TICKET_STATUS_META[ticket.status as TicketStatus].badgeClass}`}
                  >
                    {TICKET_STATUS_META[ticket.status as TicketStatus].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <AdminPagination basePath="/admin/tickets" page={page} pageCount={pageCount} searchParams={{ status: activeStatus }} />
      </div>
    </div>
  );
}
