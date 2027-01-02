import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updatePackage } from "@/lib/actions/packages";
import { PackageForm } from "@/components/admin/package-form";
import type { TripCategory, ItineraryDay } from "@/lib/data/packages";
import { DeparturesPanel } from "@/components/admin/departures-panel";
import { TRIP_STATUS_META, type TripStatus } from "@/lib/departures";


export const metadata: Metadata = { title: "Package" };
export default async function EditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pkg = await prisma.package.findUnique({
    where: { id },
    include: { departures: { orderBy: { startDate: "asc" } } },
  });

  if (!pkg) notFound();

  const updatePackageWithId = updatePackage.bind(null, id);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Edit package</h1>
      <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        {pkg.title}
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${TRIP_STATUS_META[pkg.status as TripStatus]?.badgeClass ?? ""}`}>
          {TRIP_STATUS_META[pkg.status as TripStatus]?.label ?? pkg.status}
        </span>
        <a href="#departures" className="text-xs font-medium text-brand-blue-dark hover:underline">
          Jump to departures ({pkg.departures.length})
        </a>
      </p>
      <PackageForm
        action={updatePackageWithId}
        submitLabel="Save changes"
        defaultValues={{
          slug: pkg.slug,
          title: pkg.title,
          destinationSlug: pkg.destinationSlug,
          destinationName: pkg.destinationName,
          mapQuery: pkg.mapQuery ?? "",
          region: pkg.region,
          departureCity: pkg.departureCity,
          nights: pkg.nights,
          days: pkg.days,
          price: pkg.price,
          oldPrice: pkg.oldPrice,
          rating: pkg.rating,
          reviewCount: pkg.reviewCount,
          seatsLeft: pkg.seatsLeft,
          categories: JSON.parse(pkg.categories) as TripCategory[],
          badge: pkg.badge ?? "",
          image: pkg.image,
          gallery: JSON.parse(pkg.gallery) as string[],
          startDates: JSON.parse(pkg.startDates) as string[],
          overview: pkg.overview,
          itinerary: JSON.parse(pkg.itinerary) as ItineraryDay[],
          inclusions: JSON.parse(pkg.inclusions) as string[],
          exclusions: JSON.parse(pkg.exclusions) as string[],
          stays: JSON.parse(pkg.stays),
          pricingTiers: JSON.parse(pkg.pricingTiers),
          addOns: JSON.parse(pkg.addOns),
          termsSlug: pkg.termsSlug,
          status: pkg.status,
          travellerNotes: JSON.parse(pkg.travellerNotes) as string[],
          internalNotes: pkg.internalNotes,
        }}
      />
      <DeparturesPanel packageId={pkg.id} departures={pkg.departures} tripPrice={pkg.price} />
    </div>
  );
}
