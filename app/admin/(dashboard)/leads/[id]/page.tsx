import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Mail, Tag, CalendarClock, CalendarPlus } from "lucide-react";
import { prisma } from "@/lib/db";
import { getLeadById } from "@/lib/db/leads";
import { getAllUsers } from "@/lib/db/users";
import { getAllCampaigns } from "@/lib/db/campaigns";
import { deleteLead, addLeadNote, setFollowUpDate, setLeadCampaign } from "@/lib/actions/leads";
import { convertLeadToCustomer } from "@/lib/actions/customers";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { LeadAssignSelect } from "@/components/admin/lead-assign-select";
import { AssignSelect } from "@/components/admin/assign-select";
import { DeleteButton } from "@/components/admin/delete-button";
import { ActionButton } from "@/components/admin/action-button";
import { UserPlus } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { LeadStatus } from "@/lib/leads";
import { formatDate } from "@/lib/utils";

import { SubmitButton } from "@/components/admin/submit-button";
import { PhoneLinks } from "@/components/admin/phone-links";

export const metadata: Metadata = { title: "Lead" };
export const dynamic = "force-dynamic";

export default async function LeadDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [lead, users, campaigns] = await Promise.all([getLeadById(id), getAllUsers(), getAllCampaigns()]);

  if (!lead) notFound();

  const trip = lead.packageSlug
    ? await prisma.package.findUnique({ where: { slug: lead.packageSlug }, select: { title: true } })
    : null;

  const addLeadNoteWithId = addLeadNote.bind(null, id);
  const setFollowUpDateWithId = setFollowUpDate.bind(null, id);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">{lead.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Lead details and activity</p>
        </div>
        <div className="flex items-center gap-2">
          {lead.customerId && (
            <Link
              href={`/admin/bookings/new?customerId=${lead.customerId}${lead.packageSlug ? `&packageSlug=${encodeURIComponent(lead.packageSlug)}` : ""}`}
              className="flex items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 text-sm font-semibold text-white hover:bg-navy-light"
            >
              <CalendarPlus className="size-4" />
              New booking
            </Link>
          )}
          {lead.customerId ? (
            <Link
              href={`/admin/customers/${lead.customerId}`}
              className="flex items-center gap-1.5 rounded-lg bg-brand-blue/10 px-3 py-1.5 text-sm font-medium text-brand-blue-dark hover:bg-brand-blue/20"
            >
              <UserPlus className="size-4" />
              View customer
            </Link>
          ) : (
            <ActionButton action={convertLeadToCustomer.bind(null, id)} variant="primary">
              <UserPlus className="size-4" />
              Convert to customer
            </ActionButton>
          )}
          <DeleteButton action={deleteLead.bind(null, id)} label="lead" />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Contact</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <PhoneLinks phone={lead.phone} />
              {lead.email && (
                <p className="flex items-center gap-2 text-foreground/80">
                  <Mail className="size-4 text-brand-blue-dark" /> {lead.email}
                </p>
              )}
              <p className="flex items-center gap-2 text-foreground/80">
                <Tag className="size-4 text-brand-blue-dark" /> {trip?.title ?? lead.packageSlug ?? lead.source}
              </p>
            </div>
            {lead.message && (
              <div className="mt-4 rounded-lg bg-muted/50 p-3 text-sm text-foreground/80">{lead.message}</div>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Notes</h2>
            <form action={addLeadNoteWithId} className="mt-3 flex flex-col gap-2">
              <Textarea name="text" rows={2} placeholder="Add a note about this lead…" required />
              <SubmitButton size="sm" className="w-fit bg-navy text-white hover:bg-navy-light">
                Add note
              </SubmitButton>
            </form>

            <div className="mt-4 flex flex-col gap-3">
              {lead.notes.length === 0 && <p className="text-sm text-muted-foreground">No notes yet.</p>}
              {lead.notes.map((note) => (
                <div key={note.id} className="rounded-lg border border-border p-3 text-sm">
                  <p className="text-foreground/80">{note.text}</p>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {note.author?.name ?? "Unknown"} · {formatDate(note.createdAt.toISOString())}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <Label className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Status</Label>
            <div className="mt-2">
              <LeadStatusSelect leadId={id} status={lead.status as LeadStatus} />
            </div>

            <Label className="mt-4 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Assigned to
            </Label>
            <div className="mt-2">
              <LeadAssignSelect leadId={id} assignedToId={lead.assignedToId} staff={users} />
            </div>

            <Label className="mt-4 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Campaign
            </Label>
            <div className="mt-2">
              <AssignSelect
                id={id}
                assignedToId={lead.campaignId}
                staff={campaigns.map((c) => ({ id: c.id, name: c.name }))}
                action={setLeadCampaign}
              />
            </div>

            <Label htmlFor="followUpDate" className="mt-4 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              <CalendarClock className="size-3.5" /> Follow-up date
            </Label>
            <form action={setFollowUpDateWithId} className="mt-2 flex items-center gap-2">
              <Input
                id="followUpDate"
                name="followUpDate"
                type="date"
                defaultValue={lead.followUpDate ? lead.followUpDate.toISOString().slice(0, 10) : ""}
                className="h-9"
              />
              <SubmitButton size="sm" variant="outline">
                Save
              </SubmitButton>
            </form>

            <p className="mt-4 text-xs text-muted-foreground">
              Created {formatDate(lead.createdAt.toISOString())}
            </p>
          </div>

          <Link href="/admin/leads" className="text-sm font-medium text-muted-foreground hover:text-navy">
            ← Back to all leads
          </Link>
        </div>
      </div>
    </div>
  );
}
