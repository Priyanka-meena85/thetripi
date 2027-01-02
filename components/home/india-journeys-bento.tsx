import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/motion/reveal-text";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { getDestinationsByRegion } from "@/lib/db/destinations";
import { getAllPackages } from "@/lib/db/packages";
import { formatPrice, formatPriceOrRequest } from "@/lib/utils";

type Dest = Awaited<ReturnType<typeof getDestinationsByRegion>>[number];

/** The launch regions lead; everything else keeps the admin's sort order. */
const LEAD_ORDER = ["himachal-pradesh", "rajasthan", "jammu-and-kashmir"];

export async function IndiaJourneysBento() {
  const [all, packages] = await Promise.all([
    getDestinationsByRegion("india"),
    getAllPackages(),
  ]);
  if (all.length === 0) return null;
  const rank = (d: Dest) =>
    LEAD_ORDER.includes(d.slug)
      ? LEAD_ORDER.indexOf(d.slug)
      : LEAD_ORDER.length;
  const dests = [...all].sort((a, b) => rank(a) - rank(b));
  const india = packages.filter((p) => p.region === "india");
  const tripsFor = (slug: string) =>
    india.filter((p) => p.destinationSlug === slug).length;
  const prices = india.flatMap((p) => (p.price === undefined ? [] : [p.price]));
  const fromPrice = prices.length ? Math.min(...prices) : null;

  const [lead, second, third, ...rest] = dests;

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-brand-blue-dark uppercase">
                India on the map
              </p>
              <h2 className="font-heading text-[1.75rem] leading-[1.05] font-bold tracking-tight text-navy sm:text-5xl">
                <RevealText text="Incredible journeys." />
                <br />
                <RevealText
                  text="Closer than you think."
                  className="text-brand-orange-ink"
                />
              </h2>
              <p className="mt-4 max-w-xl text-base text-pretty text-muted-foreground">
                Group trips from Delhi to the hills of Himachal Pradesh and
                Uttarakhand.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <dl className="flex divide-x divide-border rounded-2xl bg-white ring-1 ring-border">
                <Stat label="Regions" value={String(dests.length)} />
                <Stat label="Trips" value={String(india.length)} />
                {fromPrice !== null && (
                  <Stat label="From" value={formatPrice(fromPrice)} />
                )}
              </dl>
              <Link
                href="/packages?region=india"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-orange-ink px-6 font-semibold text-white transition-colors hover:bg-brand-orange-dark"
              >
                Explore India
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-[240px_240px]">
          {lead && (
            <ScrollReveal className="lg:col-span-7 lg:row-span-2">
              <Tile dest={lead} trips={tripsFor(lead.slug)} size="lead" />
            </ScrollReveal>
          )}
          {second && (
            // With only two regions the second tile takes the full height instead of leaving a gap.
            <ScrollReveal delay={0.08} className={third ? "lg:col-span-5" : "lg:col-span-5 lg:row-span-2"}>
              <Tile dest={second} trips={tripsFor(second.slug)} size="wide" />
            </ScrollReveal>
          )}
          {third && (
            <ScrollReveal delay={0.16} className="lg:col-span-5">
              <Tile dest={third} trips={tripsFor(third.slug)} size="wide" />
            </ScrollReveal>
          )}
        </div>

        {rest.length > 0 && (
          <div
            className={`mt-4 grid grid-cols-2 gap-4 ${SMALL_COLS[Math.min(rest.length, 5)]}`}
          >
            {rest.slice(0, 5).map((d, i, shown) => (
              <ScrollReveal
                key={d.slug}
                delay={i * 0.06}
                // Odd count on the 2-column phone grid: let the last tile span the row.
                className={
                  shown.length % 2 === 1 && i === shown.length - 1
                    ? "col-span-2 sm:col-span-1"
                    : undefined
                }
              >
                <Tile
                  dest={d}
                  trips={tripsFor(d.slug)}
                  size={rest.length <= 3 ? "smallWide" : "small"}
                  spanRow={shown.length % 2 === 1 && i === shown.length - 1}
                />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// Static class map so Tailwind sees every column count; the last row always fills the width.
const SMALL_COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  5: "sm:grid-cols-3 lg:grid-cols-5",
};

/** "March to June, and October to February for snow." -> "March to June" */
function shortSeason(text: string) {
  return text.split(/[;.]|,\s*and\s|,/)[0]?.trim() ?? "";
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-4 py-2.5">
      <dd className="font-heading text-lg font-bold text-navy tabular-nums">
        {value}
      </dd>
      <dt className="text-xs font-semibold tracking-[0.1em] text-muted-foreground uppercase">
        {label}
      </dt>
    </div>
  );
}

function Tile({
  dest,
  trips,
  size,
  spanRow = false,
}: {
  dest: Dest;
  trips: number;
  size: "lead" | "wide" | "small" | "smallWide";
  spanRow?: boolean;
}) {
  const heights = {
    lead: "h-[320px] lg:h-full",
    wide: "h-[220px] lg:h-full",
    small: "aspect-[3/4]",
    smallWide: "aspect-[3/4] sm:aspect-[4/3]",
  } as const;
  const compact = size === "small" || size === "smallWide";
  return (
    <Link
      href={`/destinations/${dest.slug}`}
      className={`group relative block overflow-hidden rounded-3xl bg-navy ${spanRow ? "max-sm:aspect-[16/10]" : ""} ${heights[size]} focus-visible:ring-4 focus-visible:ring-brand-blue focus-visible:outline-none`}
    >
      <TripImage
        src={dest.image}
        alt={dest.name}
        fallbackSlug={dest.slug}
        slideshow
        fill
        sizes={
          size === "lead"
            ? "(min-width: 1024px) 58vw, 100vw"
            : size === "wide"
              ? "(min-width: 1024px) 42vw, 100vw"
              : size === "smallWide"
                ? "(min-width: 1024px) 33vw, 50vw"
                : "(min-width: 1024px) 20vw, 50vw"
        }
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_35%,rgb(10_26_48/0.88)_100%)]" />
      {trips > 0 && (
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-navy">
          {trips} {trips === 1 ? "trip" : "trips"}
        </span>
      )}
      <div
        className={`absolute inset-x-0 bottom-0 flex p-4 sm:p-5 ${compact ? "flex-col gap-0.5" : "items-end justify-between gap-3"}`}
      >
        <div className="min-w-0">
          {!compact && dest.bestTimeToVisit && (
            <p className="mb-1 text-xs font-medium text-white/75">
              Best: {shortSeason(dest.bestTimeToVisit)}
            </p>
          )}
          <p
            className={`font-heading font-bold text-white ${size === "lead" ? "text-3xl sm:text-4xl" : size === "wide" ? "text-2xl" : size === "smallWide" ? "text-xl" : "text-lg"}`}
          >
            {dest.name}
          </p>
          {size === "lead" && (
            <p className="mt-1 max-w-md text-sm text-white/80">
              {dest.tagline}
            </p>
          )}
        </div>
        <p
          className={`shrink-0 text-sm text-white/80 ${compact ? "" : "text-right"}`}
        >
          from{" "}
          <span className="font-heading font-bold text-white">
            {formatPriceOrRequest(dest.startingPrice)}
          </span>
        </p>
      </div>
    </Link>
  );
}
