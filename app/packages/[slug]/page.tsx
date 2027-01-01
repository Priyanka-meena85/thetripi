import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, Download, MapPin, Users, X } from "lucide-react";
import type { TravelPackage } from "@/lib/data/packages";
import { getAllPackages, getPackageBySlug } from "@/lib/db/packages";
import { reviews } from "@/lib/data/reviews";
import { formatDate, formatPrice } from "@/lib/utils";
import { RatingBadge } from "@/components/shared/rating-badge";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { TripCarousel } from "@/components/shared/trip-carousel";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { jsonLd } from "@/lib/json-ld";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) return { title: "Package | TheTripi" };
  return {
    title: `${pkg.title} — ${pkg.nights}N/${pkg.days}D | TheTripi`,
    description: pkg.overview,
    openGraph: { title: pkg.title, description: pkg.overview, images: [pkg.image] },
    twitter: { card: "summary_large_image", title: pkg.title, description: pkg.overview, images: [pkg.image] },
  };
}

export default async function PackageDetailPage({
  params,
}: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) notFound();

  const packages = await getAllPackages();
  const similar = packages.filter((p) => p.destinationSlug === pkg.destinationSlug && p.slug !== pkg.slug);
  const similarFallback = packages.filter((p) => p.region === pkg.region && p.slug !== pkg.slug).slice(0, 4);
  const similarTrips = (similar.length ? similar : similarFallback).slice(0, 4);
  const relatedReviews = reviews.slice(0, 3);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(pkg.mapQuery ?? pkg.destinationName)}&t=&z=10&ie=UTF8&iwloc=&output=embed`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pkg.title,
    description: pkg.overview,
    image: pkg.image,
    aggregateRating:
      pkg.reviewCount > 0
        ? { "@type": "AggregateRating", ratingValue: pkg.rating, reviewCount: pkg.reviewCount }
        : undefined,
    offers: {
      "@type": "Offer",
      price: pkg.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="pb-20 sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(productJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-4 gap-2 overflow-hidden rounded-2xl sm:grid-cols-4 sm:grid-rows-2">
          <div className="relative col-span-4 aspect-[16/9] sm:col-span-2 sm:row-span-2 sm:aspect-auto">
            <Image src={pkg.image} alt={pkg.title} fill priority className="object-cover" />
          </div>
          {pkg.gallery.slice(0, 4).map((src, i) => (
            <div key={src} className={`relative col-span-2 aspect-[16/9] sm:col-span-1 ${i > 1 ? "hidden sm:block" : ""}`}>
              <Image src={src} alt={`${pkg.title} photo ${i + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {pkg.badge && <Badge className="border-0 bg-brand-orange text-white">{pkg.badge}</Badge>}
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" /> {pkg.destinationName}
            </span>
          </div>
          <h1 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">{pkg.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <RatingBadge rating={pkg.rating} reviewCount={pkg.reviewCount} />
            <span className="text-sm text-muted-foreground">{pkg.nights}N / {pkg.days}D</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{pkg.overview}</p>

          <ScrollReveal className="mt-8">
            <h2 className="font-heading text-lg font-bold text-navy">Day-wise itinerary</h2>
            <Accordion className="mt-3 divide-y divide-border rounded-2xl bg-white px-5 shadow-sm ring-1 ring-foreground/10">
              {pkg.itinerary.map((day) => (
                <AccordionItem key={day.day} value={`day-${day.day}`}>
                  <AccordionTrigger>
                    Day {day.day}: {day.title}
                  </AccordionTrigger>
                  <AccordionContent>{day.description}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>

          <ScrollReveal className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-heading text-base font-semibold text-navy">Inclusions</h3>
              <ul className="mt-2 flex flex-col gap-1.5">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-blue-dark" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-base font-semibold text-navy">Exclusions</h3>
              <ul className="mt-2 flex flex-col gap-1.5">
                {pkg.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground/80">
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-8">
            <h3 className="font-heading text-base font-semibold text-navy">Where you&rsquo;ll be</h3>
            <div className="mt-2 aspect-[16/7] w-full overflow-hidden rounded-2xl ring-1 ring-foreground/10">
              <iframe src={mapSrc} className="h-full w-full border-0" loading="lazy" title={`Map of ${pkg.destinationName}`} />
            </div>
          </ScrollReveal>

          {relatedReviews.length > 0 && (
            <ScrollReveal className="mt-8">
              <h3 className="font-heading text-base font-semibold text-navy">Traveller reviews</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {relatedReviews.map((review) => (
                  <div key={review.id} className="rounded-xl bg-white p-4 text-sm shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-md">
                    <p className="font-semibold text-navy">{review.name}</p>
                    <RatingBadge rating={review.rating} className="mt-1" />
                    <p className="mt-2 line-clamp-3 text-muted-foreground">&ldquo;{review.text}&rdquo;</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          )}
        </div>

        <aside className="hidden h-fit flex-col gap-4 rounded-2xl bg-white p-5 ring-1 ring-foreground/10 lg:sticky lg:top-24 lg:flex">
          <PriceBox pkg={pkg} mapSrc={null} />
        </aside>
      </div>

      {similarTrips.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <TripCarousel title="Similar trips" items={similarTrips} />
        </div>
      )}

      {/* Mobile sticky enquiry bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-border bg-white p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] shadow-[0_-4px_12px_rgba(0,0,0,0.06)] sm:hidden">
        <div>
          <p className="font-heading text-base font-bold text-navy">{formatPrice(pkg.price)}</p>
          <p className="text-xs text-muted-foreground">per person</p>
        </div>
        <a href="#enquire" className="rounded-lg bg-brand-orange px-5 py-2.5 text-sm font-semibold text-white">
          Enquire
        </a>
      </div>

      <div id="enquire" className="mx-auto max-w-md px-4 pb-16 lg:hidden">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-foreground/10">
          <PriceBox pkg={pkg} mapSrc={null} />
        </div>
      </div>
    </div>
  );
}

function PriceBox({ pkg }: { pkg: TravelPackage; mapSrc: string | null }) {
  return (
    <>
      <div className="flex items-end justify-between">
        <div>
          {pkg.oldPrice && (
            <p className="text-xs text-muted-foreground line-through">{formatPrice(pkg.oldPrice)}</p>
          )}
          <p className="font-heading text-2xl font-bold text-navy">{formatPrice(pkg.price)}</p>
          <p className="text-xs text-muted-foreground">per person</p>
        </div>
        {pkg.seatsLeft !== undefined && (
          <span className="flex items-center gap-1 text-xs font-medium text-destructive">
            <Users className="size-3.5" /> {pkg.seatsLeft} seats left
          </span>
        )}
      </div>

      <div>
        <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <CalendarDays className="size-3.5" /> Upcoming dates
        </p>
        <div className="flex flex-wrap gap-1.5">
          {pkg.startDates.map((date) => (
            <span key={date} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-navy">
              {formatDate(date)}
            </span>
          ))}
        </div>
      </div>

      <button
        disabled
        title="PDF itinerary will be available once packages are finalised with the client"
        className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-border py-2 text-sm text-muted-foreground opacity-70"
      >
        <Download className="size-4" /> Download itinerary PDF
      </button>

      <EnquiryForm context={`package-${pkg.slug}`} compact />

      <Link href={`/destinations/${pkg.destinationSlug}`} className="text-center text-xs text-muted-foreground hover:underline">
        See more about {pkg.destinationName} →
      </Link>
    </>
  );
}
