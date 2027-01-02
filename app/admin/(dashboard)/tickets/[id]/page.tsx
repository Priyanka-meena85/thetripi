import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getTicketById } from "@/lib/db/tickets";
import { getAllUsers } from "@/lib/db/users";
import { assignTicket, addTicketReply } from "@/lib/actions/tickets";
import { TicketStatusSelect } from "@/components/admin/ticket-status-select";
import { AssignSelect } from "@/components/admin/assign-select";
import { Textarea } from "@/components/ui/textarea";
import { TICKET_PRIORITY_META, type TicketStatus, type TicketPriority } from "@/lib/tickets";
import { formatDate } from "@/lib/utils";

import { SubmitButton } from "@/components/admin/submit-button";

export const metadata: Metadata = { title: "Ticket" };
export const dynamic = "force-dynamic";

export default async function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [ticket, users] = await Promise.all([getTicketById(id), getAllUsers()]);

  if (!ticket) notFound();

  const addReplyWithId = addTicketReply.bind(null, id);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">{ticket.ticketNumber}</h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            {ticket.subject}
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${TICKET_PRIORITY_META[ticket.priority as TicketPriority].badgeClass}`}
            >
              {TICKET_PRIORITY_META[ticket.priority as TicketPriority].label}
            </span>
          </p>
        </div>
        <TicketStatusSelect ticketId={id} status={ticket.status as TicketStatus} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Description</h2>
            <p className="mt-3 text-sm text-foreground/80">{ticket.description}</p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Replies</h2>
            <form action={addReplyWithId} className="mt-3 flex flex-col gap-2">
              <Textarea name="text" rows={2} placeholder="Add a reply…" required />
              <SubmitButton size="sm" className="w-fit bg-navy text-white hover:bg-navy-light">
                Add reply
              </SubmitButton>
            </form>

            <div className="mt-4 flex flex-col gap-3">
              {ticket.replies.length === 0 && <p className="text-sm text-muted-foreground">No replies yet.</p>}
              {ticket.replies.map((reply) => (
                <div key={reply.id} className="rounded-lg border border-border p-3 text-sm">
                  <p className="text-foreground/80">{reply.text}</p>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {reply.author?.name ?? "Unknown"} · {formatDate(reply.createdAt.toISOString())}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            {ticket.customer && (
              <>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Customer</p>
                <Link
                  href={`/admin/customers/${ticket.customer.id}`}
                  className="mt-1 block text-sm font-medium text-brand-blue-dark hover:underline"
                >
                  {ticket.customer.name}
                </Link>
                <p className="text-xs text-muted-foreground">{ticket.customer.phone}</p>
              </>
            )}

            <p className="mt-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Assigned to</p>
            <div className="mt-2">
              <AssignSelect id={id} assignedToId={ticket.assignedToId} staff={users} action={assignTicket} />
            </div>

            <p className="mt-4 text-xs text-muted-foreground">Opened {formatDate(ticket.createdAt.toISOString())}</p>
          </div>

          <Link href="/admin/tickets" className="text-sm font-medium text-muted-foreground hover:text-navy">
            ← Back to all tickets
          </Link>
        </div>
      </div>
    </div>
  );
}
