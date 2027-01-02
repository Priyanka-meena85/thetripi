import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Mail, MapPin, Archive, ArchiveRestore, MessageSquare, CalendarPlus } from "lucide-react";
import { getCustomerById } from "@/lib/db/customers";
import { getAllUsers } from "@/lib/db/users";
import {
  archiveCustomer,
  restoreCustomer,
  addCustomerNote,
  assignCustomer,
  updateCustomerPreferences,
} from "@/lib/actions/customers";
import { AssignSelect } from "@/components/admin/assign-select";
import { ActionButton } from "@/components/admin/action-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BOOKING_STATUS_META, type BookingStatus } from "@/lib/sales";
import { formatDate, formatPrice } from "@/lib/utils";

import { SubmitButton } from "@/components/admin/submit-button";
import { PhoneLinks } from "@/components/admin/phone-links";

export const metadata: Metadata = { title: "Customer" };
export const dynamic = "force-dynamic";

export default async function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [customer, users] = await Promise.all([getCustomerById(id), getAllUsers()]);

  if (!customer) notFound();

  const tags = JSON.parse(customer.tags) as string[];
  const addCustomerNoteWithId = addCustomerNote.bind(null, id);
  const updatePreferencesWithId = updateCustomerPreferences.bind(null, id);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">{customer.name}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Customer profile and history</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
        {!customer.isArchived && (
          <Link href={`/admin/bookings/new?customerId=${id}`} className="flex items-center gap-1.5 rounded-lg bg-navy px-3 py-1.5 text-sm font-semibold text-white hover:bg-navy-light">
            <CalendarPlus className="size-4" />
            New booking
          </Link>
        )}
        {customer.isArchived ? (
          <ActionButton action={restoreCustomer.bind(null, id)} variant="success">
            <ArchiveRestore className="size-4" />
            Restore
          </ActionButton>
        ) : (
          <ActionButton
            action={archiveCustomer.bind(null, id)}
            variant="destructive"
            confirmMessage="Archive this customer? You can restore them later."
          >
            <Archive className="size-4" />
            Archive
          </ActionButton>
        )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Contact</h2>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <PhoneLinks phone={customer.phone} />
              {customer.email && (
                <p className="flex items-center gap-2 text-foreground/80">
                  <Mail className="size-4 text-brand-blue-dark" /> {customer.email}
                </p>
              )}
              {customer.address && (
                <p className="flex items-center gap-2 text-foreground/80">
                  <MapPin className="size-4 text-brand-blue-dark" /> {customer.address}
                </p>
              )}
            </div>
            {tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-brand-blue/10 px-2 py-0.5 text-[11px] font-medium text-brand-blue-dark">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Trip preferences</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Shown to whoever builds this customer&rsquo;s next quotation.
            </p>
            <form action={updatePreferencesWithId} className="mt-3 flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="budgetNotes" className="text-xs">Budget</Label>
                <Input
                  id="budgetNotes"
                  name="budgetNotes"
                  defaultValue={customer.budgetNotes ?? ""}
                  placeholder="e.g. ₹40-50k per person, flexible on dates"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="dietaryNotes" className="text-xs">Dietary</Label>
                <Input
                  id="dietaryNotes"
                  name="dietaryNotes"
                  defaultValue={customer.dietaryNotes ?? ""}
                  placeholder="e.g. Jain food only, one member vegan"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="travelStyleNotes" className="text-xs">Travel style</Label>
                <Textarea
                  id="travelStyleNotes"
                  name="travelStyleNotes"
                  rows={2}
                  defaultValue={customer.travelStyleNotes ?? ""}
                  placeholder="e.g. Prefers slow-paced trips, likes boutique stays over resorts"
                />
              </div>
              <SubmitButton size="sm" className="w-fit bg-navy text-white hover:bg-navy-light">
                Save preferences
              </SubmitButton>
            </form>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Bookings</h2>
            <div className="mt-3 flex flex-col gap-2">
              {customer.bookings.length === 0 && <p className="text-sm text-muted-foreground">No bookings yet.</p>}
              {customer.bookings.map((b) => (
                <Link
                  key={b.id}
                  href={`/admin/bookings/${b.id}`}
                  className="flex items-center justify-between rounded-lg border border-border p-3 text-sm hover:bg-muted/30"
                >
                  <div>
                    <p className="font-medium text-foreground">{b.bookingNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {b.packageTitle} · {formatPrice(b.totalAmount)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${BOOKING_STATUS_META[b.status as BookingStatus].badgeClass}`}
                  >
                    {BOOKING_STATUS_META[b.status as BookingStatus].label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Communications</h2>
            <div className="mt-3 flex flex-col gap-2">
              {customer.communicationLogs.length === 0 && (
                <p className="text-sm text-muted-foreground">No emails or WhatsApp messages sent yet.</p>
              )}
              {customer.communicationLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-2 rounded-lg border border-border p-3 text-sm">
                  <MessageSquare className="mt-0.5 size-4 shrink-0 text-brand-blue-dark" />
                  <div>
                    <p className="font-medium text-foreground">
                      {log.channel === "EMAIL" ? "Email" : "WhatsApp"}
                      {log.subject ? ` · ${log.subject}` : ""}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      To {log.to} · {formatDate(log.createdAt.toISOString())} ·{" "}
                      {log.status === "SENT" ? "Sent" : "Failed"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-base font-semibold text-navy">Notes</h2>
            <form action={addCustomerNoteWithId} className="mt-3 flex flex-col gap-2">
              <Textarea name="text" rows={2} placeholder="Add a note about this customer…" required />
              <SubmitButton size="sm" className="w-fit bg-navy text-white hover:bg-navy-light">
                Add note
              </SubmitButton>
            </form>

            <div className="mt-4 flex flex-col gap-3">
              {customer.notes.length === 0 && <p className="text-sm text-muted-foreground">No notes yet.</p>}
              {customer.notes.map((note) => (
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
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Assigned to</p>
            <div className="mt-2">
              <AssignSelect id={id} assignedToId={customer.assignedToId} staff={users} action={assignCustomer} />
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Customer since {formatDate(customer.createdAt.toISOString())}</p>
          </div>

          <Link href="/admin/customers" className="text-sm font-medium text-muted-foreground hover:text-navy">
            ← Back to all customers
          </Link>
        </div>
      </div>
    </div>
  );
}
