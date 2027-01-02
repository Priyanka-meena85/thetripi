import type { Departure } from "@prisma/client";
import { Plus } from "lucide-react";
import { createDeparture, deleteDeparture, updateDeparture } from "@/lib/actions/departures";
import {
  DEPARTURE_STATUSES,
  DEPARTURE_STATUS_META,
  parsePickupPoints,
  pickupPointsToLines,
  type DepartureStatus,
} from "@/lib/departures";
import { DeleteButton } from "@/components/admin/delete-button";
import { SubmitButton } from "@/components/admin/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatDate, formatPrice } from "@/lib/utils";

const selectClass =
  "h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

/** The fields of one departure; blank for a new one. */
function DepartureFields({ d, idPrefix }: { d?: Departure; idPrefix: string }) {
  const id = (name: string) => `${idPrefix}-${name}`;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("startDate")}>Start date</Label>
        <Input id={id("startDate")} name="startDate" type="date" required defaultValue={d?.startDate} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("reportingTime")}>Reporting time</Label>
        <Input id={id("reportingTime")} name="reportingTime" placeholder="e.g. 7:00 PM" defaultValue={d?.reportingTime ?? ""} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("status")}>Status</Label>
        <select id={id("status")} name="status" defaultValue={d?.status ?? "OPEN"} className={selectClass}>
          {DEPARTURE_STATUSES.map((s) => (
            <option key={s} value={s}>
              {DEPARTURE_STATUS_META[s].label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("seatsLeft")}>Seats left (blank = don&apos;t show)</Label>
        <Input id={id("seatsLeft")} name="seatsLeft" type="number" min={0} defaultValue={d?.seatsLeft ?? ""} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("priceOverride")}>Price for this date ₹ (blank = trip price)</Label>
        <Input id={id("priceOverride")} name="priceOverride" type="number" min={0} defaultValue={d?.priceOverride ?? ""} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("publicNote")}>Note on the website (optional)</Label>
        <Input id={id("publicNote")} name="publicNote" placeholder="e.g. Holi special" defaultValue={d?.publicNote ?? ""} />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-1 lg:row-span-2">
        <Label htmlFor={id("pickupPoints")}>Pickup points (place | time, one per line)</Label>
        <Textarea
          id={id("pickupPoints")}
          name="pickupPoints"
          rows={4}
          placeholder={"Majnu ka Tilla | 7:00 PM\nKashmere Gate | 7:30 PM"}
          defaultValue={d ? pickupPointsToLines(parsePickupPoints(d.pickupPoints)) : ""}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("captainName")}>Trip captain (team only)</Label>
        <Input id={id("captainName")} name="captainName" defaultValue={d?.captainName ?? ""} />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={id("captainPhone")}>Captain&apos;s phone (team only)</Label>
        <Input id={id("captainPhone")} name="captainPhone" type="tel" defaultValue={d?.captainPhone ?? ""} />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <Label htmlFor={id("internalNote")}>Team note (never shown on the website)</Label>
        <Textarea id={id("internalNote")} name="internalNote" rows={2} defaultValue={d?.internalNote ?? ""} />
      </div>
    </div>
  );
}

export function DeparturesPanel({
  packageId,
  departures,
  tripPrice,
}: {
  packageId: string;
  departures: Departure[];
  tripPrice: number | null;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = departures.filter((d) => d.startDate >= today);
  const past = departures.filter((d) => d.startDate < today);

  return (
    <section id="departures" className="mt-8 scroll-mt-20 rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-heading text-base font-semibold text-navy">Departures</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Each date this trip leaves. Open and sold-out dates show on the website; cancelled ones are hidden.
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          {upcoming.length} upcoming{past.length > 0 ? ` · ${past.length} past` : ""}
        </p>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {departures.length === 0 && (
          <p className="rounded-xl border border-dashed border-border px-4 py-3 text-sm text-muted-foreground">
            No departures yet. Add the first date below; the website shows &ldquo;Dates coming soon&rdquo; until then.
          </p>
        )}
        {[...upcoming, ...past].map((d) => {
          const status = d.status as DepartureStatus;
          const pickups = parsePickupPoints(d.pickupPoints);
          return (
            <details key={d.id} className={`rounded-xl border border-border ${d.startDate < today ? "opacity-60" : ""}`}>
              <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-sm">
                <span className="font-semibold text-navy">{formatDate(d.startDate)}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${DEPARTURE_STATUS_META[status]?.badgeClass ?? ""}`}>
                  {DEPARTURE_STATUS_META[status]?.label ?? d.status}
                </span>
                {d.reportingTime && <span className="text-muted-foreground">Reporting {d.reportingTime}</span>}
                {pickups.length > 0 && (
                  <span className="text-muted-foreground">
                    {pickups.length} pickup point{pickups.length === 1 ? "" : "s"}
                  </span>
                )}
                {d.seatsLeft !== null && <span className="text-muted-foreground">{d.seatsLeft} seats left</span>}
                <span className="text-muted-foreground">
                  {d.priceOverride ? formatPrice(d.priceOverride) : tripPrice ? `${formatPrice(tripPrice)} (trip price)` : "Price on request"}
                </span>
                {d.captainName && <span className="text-muted-foreground">Captain: {d.captainName}</span>}
                <span className="ml-auto text-xs font-medium text-brand-blue-dark">Edit</span>
              </summary>
              <div className="border-t border-border px-4 py-4">
                <form action={updateDeparture.bind(null, d.id)} className="flex flex-col gap-4">
                  <DepartureFields d={d} idPrefix={d.id} />
                  <div className="flex items-center justify-between gap-2">
                    <SubmitButton size="sm" className="bg-navy text-white hover:bg-navy-light">
                      Save departure
                    </SubmitButton>
                  </div>
                </form>
                <div className="mt-2 flex justify-end">
                  <DeleteButton action={deleteDeparture.bind(null, d.id)} label="departure" />
                </div>
              </div>
            </details>
          );
        })}
      </div>

      <details className="mt-4 rounded-xl bg-muted/40 p-4" open={departures.length === 0}>
        <summary className="flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-navy">
          <Plus className="size-4" /> Add a departure
        </summary>
        <form action={createDeparture.bind(null, packageId)} className="mt-4 flex flex-col gap-4">
          <DepartureFields idPrefix="new" />
          <SubmitButton size="sm" className="self-start bg-navy text-white hover:bg-navy-light">
            Add departure
          </SubmitButton>
        </form>
      </details>
    </section>
  );
}
