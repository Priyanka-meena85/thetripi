import type { Metadata } from "next";
import Link from "next/link";
import { TripImage } from "@/components/shared/trip-image";
import { Plus, Trash2 } from "lucide-react";
import { getAllDestinations } from "@/lib/db/destinations";
import { deleteDestination } from "@/lib/actions/destinations";
import { ActionButton } from "@/components/admin/action-button";
import { formatPrice } from "@/lib/utils";


export const metadata: Metadata = { title: "Destinations" };
export const dynamic = "force-dynamic";

export default async function AdminDestinationsPage() {
  const destinations = await getAllDestinations();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-navy">Destinations</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {destinations.length} destination{destinations.length === 1 ? "" : "s"} shown across the site
          </p>
        </div>
        <Link
          href="/admin/destinations/new"
          className="flex items-center gap-1.5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
        >
          <Plus className="size-4" />
          Add destination
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.length === 0 && <p className="text-sm text-muted-foreground">No destinations yet.</p>}
        {destinations.map((destination) => (
          <div key={destination.id} className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="relative h-32 w-full">
              <TripImage src={destination.image} alt={destination.name} fill className="object-cover" />
            </div>
            <div className="flex flex-col gap-2 p-4">
              <div className="flex items-center justify-between">
                <p className="font-heading text-sm font-semibold text-navy">{destination.name}</p>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] uppercase text-muted-foreground">
                  {destination.region}
                </span>
              </div>
              <p className="line-clamp-2 text-xs text-muted-foreground">{destination.tagline}</p>
              <p className="text-xs font-semibold text-navy">{destination.startingPrice === null ? "Price on request" : `From ${formatPrice(destination.startingPrice)}`}</p>
              <div className="mt-1 flex items-center gap-2">
                <Link
                  href={`/admin/destinations/${destination.id}`}
                  className="rounded-lg border border-input px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted"
                >
                  Edit
                </Link>
                <ActionButton
                  action={deleteDestination.bind(null, destination.id)}
                  variant="destructive"
                  confirmMessage="Delete this destination? Packages linked to it will remain but the destination page will 404."
                >
                  <Trash2 className="size-3.5" />
                  Delete
                </ActionButton>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
