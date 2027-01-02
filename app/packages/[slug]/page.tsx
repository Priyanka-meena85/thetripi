import type { Metadata } from "next";
import Image from "next/image";
import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, Clock, Download, Info, MapPin, Users, X } from "lucide-react";
import type { TravelPackage } from "@/lib/data/packages";
import { getAllPackages, getPackageBySlug } from "@/lib/db/packages";
import { TERMS } from "@/lib/data/terms";
import { formatDate, formatDuration, formatPrice, formatPriceOrRequest } from "@/lib/utils";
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
  if (!pkg) return { title: "Package" };
  const description = pkg.overview ?? staysSummary(pkg);
  const images = pkg.image ? [pkg.image] : undefined;
  return {
    title: `${pkg.title} — ${formatDuration(pkg.nights, pkg.days)}`,
    description,
    openGraph: { title: pkg.title, description, images },
    twitter: { card: "summary_large_image", title: pkg.title, description, images },
  };
}

/** "Manali 3 nights · Shimla 1 night · from Delhi", built from the client's stays. */
function staysSummary(pkg: TravelPackage) {
  const stays = pkg.stays.map((s) => `${s.place} ${s.nights} night${s.nights === 1 ? "" : "s"}`).join(" · ");
  return `${stays} · from ${pkg.departureCity}`;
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
  const terms = pkg.termsSlug ? TERMS[pkg.termsSlug] : undefined;

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(pkg.mapQuery ?? pkg.destinationName)}&t=&z=10&ie=UTF8&iwloc=&output=embed`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pkg.title,
    description: pkg.overview ?? staysSummary(pkg),
    image: pkg.image,
    aggregateRating:
      pkg.reviewCount > 0
        ? { "@type": "AggregateRating", ratingValue: pkg.rating, reviewCount: pkg.reviewCount }
        : undefined,
    offers:
      pkg.price !== undefined
        ? { "@type": "Offer", price: pkg.price, priceCurrency: "INR", availability: "https://schema.org/InStock" }
        : undefined,
  };

  return (
    <div className="pb-20 sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(productJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-4 gap-2 overflow-hidden rounded-2xl sm:grid-cols-4 ${pkg.gallery.length ? "sm:grid-rows-2" : ""}`}>
          <div
            className={`relative col-span-4 aspect-[16/9] ${pkg.gallery.length ? "sm:col-span-2 sm:row-span-2 sm:aspect-auto" : "sm:aspect-[16/6]"}`}
          >
            <TripImage src={pkg.image} alt={pkg.title} fallbackSlug={pkg.slug} slideshow fill priority className="object-cover" />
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
            {pkg.badge && <Badge className="border-0 bg-brand-orange-ink text-white">{pkg.badge}</Badge>}
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" /> {pkg.destinationName}
            </span>
          </div>
          <h1 className="mt-2 font-heading text-2xl font-bold text-navy sm:text-3xl">{pkg.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            {pkg.rating !== undefined && <RatingBadge rating={pkg.rating} reviewCount={pkg.reviewCount} />}
            <span className="text-sm text-muted-foreground">{formatDuration(pkg.nights, pkg.days)} · from {pkg.departureCity}</span>
          </div>
          {pkg.overview && <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{pkg.overview}</p>}

          {pkg.stays.length > 0 && (
            <ScrollReveal className="mt-6">
              <h2 className="font-heading text-lg font-bold text-navy">Where you stay</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {pkg.stays.map((stay) => (
                  <li key={stay.place} className="rounded-full bg-white px-3.5 py-1.5 text-sm text-navy ring-1 ring-foreground/10">
                    <span className="font-semibold">{stay.place}</span> · {stay.nights} night{stay.nights === 1 ? "" : "s"}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          )}

          <ScrollReveal className="mt-8">
            <h2 className="font-heading text-lg font-bold text-navy">Day-wise itinerary</h2>
            {pkg.itinerary.length > 0 ? (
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
            ) : (
              <p className="mt-3 rounded-2xl border border-dashed border-border bg-white px-5 py-4 text-sm text-muted-foreground">
                Day-by-day itinerary coming soon.
              </p>
            )}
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

          {(pkg.pricingTiers.length > 0 || pkg.addOns.length > 0) && (
            <ScrollReveal className="mt-8 grid gap-6 sm:grid-cols-2">
              {pkg.pricingTiers.length > 0 && (
                <PriceTable title="Price per person" rows={pkg.pricingTiers} />
              )}
              {pkg.addOns.length > 0 && <PriceTable title="Optional upgrades (per person)" rows={pkg.addOns} />}
            </ScrollReveal>
          )}

          {pkg.departures && pkg.departures.length > 0 && (
            <ScrollReveal className="mt-8">
              <h2 className="font-heading text-lg font-bold text-navy">Departures</h2>
              <ul className="mt-3 flex flex-col gap-3">
                {pkg.departures.map((d) => (
                  <li key={d.date} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-foreground/10">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className={`font-heading font-semibold text-navy ${d.status === "SOLD_OUT" ? "line-through decoration-navy/40" : ""}`}>
                        {formatDate(d.date)}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        {d.status === "SOLD_OUT" ? (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Sold out</span>
                        ) : (
                          d.seatsLeft !== undefined && (
                            <span className="flex items-center gap-1 text-xs font-medium text-destructive">
                              <Users className="size-3.5" /> {d.seatsLeft} seats left
                            </span>
                          )
                        )}
                        {d.price !== undefined && <span className="font-semibold text-navy">{formatPrice(d.price)}</span>}
                      </div>
                    </div>
                    {d.note && <p className="mt-1 text-sm font-medium text-brand-orange-ink">{d.note}</p>}
                    {(d.reportingTime || d.pickupPoints.length > 0) && (
                      <div className="mt-2 flex flex-col gap-1 text-sm text-foreground/80">
                        {d.reportingTime && (
                          <p className="flex items-center gap-1.5">
                            <Clock className="size-3.5 text-brand-blue-dark" /> Reporting time {d.reportingTime}
                          </p>
                        )}
                        {d.pickupPoints.map((p) => (
                          <p key={p.place} className="flex items-center gap-1.5">
                            <MapPin className="size-3.5 text-brand-blue-dark" /> {p.place}
                            {p.time && <span className="text-muted-foreground">· {p.time}</span>}
                          </p>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          )}

          {pkg.travellerNotes && pkg.travellerNotes.length > 0 && (
            <ScrollReveal className="mt-8">
              <h2 className="font-heading text-lg font-bold text-navy">Good to know</h2>
              <ul className="mt-3 flex flex-col gap-1.5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10">
                {pkg.travellerNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2 text-sm text-foreground/80">
                    <Info className="mt-0.5 size-4 shrink-0 text-brand-blue-dark" /> {note}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          )}

          {terms && (
            <ScrollReveal className="mt-8">
              <h2 className="font-heading text-lg font-bold text-navy">Policies</h2>
              <Accordion className="mt-3 divide-y divide-border rounded-2xl bg-white px-5 shadow-sm ring-1 ring-foreground/10">
                <AccordionItem value="cancellation">
                  <AccordionTrigger>Cancellation policy</AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex list-disc flex-col gap-1.5 pl-5">
                      {terms.cancellation.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="terms">
                  <AccordionTrigger>Terms &amp; conditions</AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex list-disc flex-col gap-1.5 pl-5">
                      {terms.terms.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </ScrollReveal>
          )}

          <ScrollReveal className="mt-8">
            <h3 className="font-heading text-base font-semibold text-navy">Where you&rsquo;ll be</h3>
            <div className="mt-2 aspect-[16/7] w-full overflow-hidden rounded-2xl ring-1 ring-foreground/10">
              <iframe src={mapSrc} className="h-full w-full border-0" loading="lazy" title={`Map of ${pkg.destinationName}`} />
            </div>
          </ScrollReveal>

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
          <p className="font-heading text-base font-bold text-navy">{formatPriceOrRequest(pkg.price)}</p>
          {pkg.price !== undefined && (
            <p className="text-xs text-muted-foreground">{pkg.pricingTiers.length ? "from, per person" : "per person"}</p>
          )}
        </div>
        <a href="#enquire" className="rounded-lg bg-brand-orange-ink px-5 py-2.5 text-sm font-semibold text-white">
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
          {pkg.price !== undefined && pkg.pricingTiers.length > 0 && <p className="text-xs text-muted-foreground">From</p>}
          <p className="font-heading text-2xl font-bold text-navy">{formatPriceOrRequest(pkg.price)}</p>
          {pkg.price !== undefined && <p className="text-xs text-muted-foreground">per person</p>}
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
        {pkg.startDates.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {pkg.startDates.map((date) => {
              const soldOut = pkg.departures?.some((d) => d.date === date && d.status === "SOLD_OUT");
              return (
                <span
                  key={date}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${soldOut ? "bg-amber-50 text-amber-800 line-through" : "bg-muted text-navy"}`}
                  title={soldOut ? "Sold out" : undefined}
                >
                  {formatDate(date)}
                </span>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Dates coming soon</p>
        )}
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

function PriceTable({ title, rows }: { title: string; rows: { label: string; price: number }[] }) {
  return (
    <div>
      <h3 className="font-heading text-base font-semibold text-navy">{title}</h3>
      <dl className="mt-2 divide-y divide-border rounded-2xl bg-white px-4 ring-1 ring-foreground/10">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
            <dt className="text-foreground/80">{row.label}</dt>
            <dd className="font-semibold whitespace-nowrap text-navy">{formatPrice(row.price)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
