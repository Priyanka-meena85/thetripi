import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { updatePackage } from "@/lib/actions/packages";
import { PackageForm } from "@/components/admin/package-form";
import type { TripCategory, ItineraryDay } from "@/lib/data/packages";


export const metadata: Metadata = { title: "Package" };
export default async function EditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pkg = await prisma.package.findUnique({ where: { id } });

  if (!pkg) notFound();

  const updatePackageWithId = updatePackage.bind(null, id);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-navy">Edit package</h1>
      <p className="mt-1 text-sm text-muted-foreground">{pkg.title}</p>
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
        }}
      />
    </div>
  );
}
