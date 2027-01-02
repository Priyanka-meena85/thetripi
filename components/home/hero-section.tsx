"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin, Mountain, Search, Users } from "lucide-react";
import { EASE_OUT_SOFT } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { Button } from "@/components/ui/button";
import { packages } from "@/lib/data/packages";
import { destinations } from "@/lib/data/destinations";
import { HERO_VIDEO } from "@/lib/media";
import { formatPriceOrRequest } from "@/lib/utils";

const priced = packages.map((p) => p.price).filter((n): n is number => n != null);
const FROM_PRICE = priced.length ? Math.min(...priced) : null;

/** The India destinations strip: every destination the client has trips for, counted from the data. */
const STRIP = destinations.map((d) => {
  const trips = packages.filter((p) => p.destinationSlug === d.slug);
  const prices = trips.map((p) => p.price).filter((n): n is number => n != null);
  return { ...d, tripCount: trips.length, from: prices.length ? Math.min(...prices) : null };
});

export function HeroSection() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState("2");
  const enter = (delay: number) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE_OUT_SOFT },
  });

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (travelDate) params.set("date", travelDate);
    params.set("adults", adults);
    router.push(`/packages?${params.toString()}`);
  }

  return (
    <section className="relative">
      <div className="relative isolate flex min-h-[74svh] items-end overflow-hidden bg-navy sm:min-h-[82svh]">
        <HeroVideo still={prefersReducedMotion} />
        {/* The footage is bright snow: a strong scrim keeps white type readable on every frame. */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-navy/55 to-navy/40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/70 via-navy/25 to-transparent" />

        <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-24 sm:px-6 sm:pb-28 lg:px-8">
          <motion.p
            {...enter(0)}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm"
          >
            <Mountain className="size-3.5" /> Group trips from Delhi
          </motion.p>
          <motion.h1
            {...enter(0.1)}
            className="mt-4 max-w-3xl font-heading text-5xl leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:text-7xl lg:text-8xl"
          >
            Making travel <span className="text-brand-orange">goated</span>
          </motion.h1>
          <motion.p {...enter(0.2)} className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
            Himachal and Uttarakhand with stays, meals and an AC Traveller from Delhi
            {FROM_PRICE != null && <>, from {formatPriceOrRequest(FROM_PRICE)} per person</>}.
          </motion.p>
          <motion.div {...enter(0.3)} className="mt-7 flex flex-wrap gap-3">
            <Link href="/packages?category=group">
              <Button size="lg" className="h-12 gap-2 bg-brand-orange-ink px-6 text-white hover:bg-brand-orange-dark">
                Explore group trips <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/customize-trip">
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-white/60 bg-white/5 px-6 text-white backdrop-blur-sm hover:bg-white hover:text-navy"
              >
                Customise a trip
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Slim search, overlapping the bottom edge of the video. */}
      <div className="relative z-10 mx-auto -mt-12 max-w-5xl px-4 sm:-mt-10 sm:px-6">
        <motion.form
          {...enter(0.4)}
          onSubmit={handleSearch}
          aria-label="Search trips"
          className="grid gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-navy/20 ring-1 ring-foreground/5 sm:grid-cols-[1.5fr_1fr_0.8fr_auto] sm:items-stretch sm:gap-0 sm:divide-x sm:divide-border sm:rounded-full"
        >
          <SearchField icon={MapPin} label="Where to">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Manali, Kedarnath, Nainital…"
              className="w-full bg-transparent text-sm text-navy outline-none placeholder:text-muted-foreground"
            />
          </SearchField>
          <SearchField icon={CalendarDays} label="When">
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full bg-transparent text-sm text-navy outline-none"
            />
          </SearchField>
          <SearchField icon={Users} label="Travellers">
            <select
              value={adults}
              onChange={(e) => setAdults(e.target.value)}
              className="w-full bg-transparent text-sm text-navy outline-none"
            >
              {Array.from({ length: 12 }, (_, i) => String(i + 1)).map((n) => (
                <option key={n} value={n}>
                  {n} {n === "1" ? "traveller" : "travellers"}
                </option>
              ))}
            </select>
          </SearchField>
          <div className="flex items-center sm:pl-2">
            <Button
              type="submit"
              className="h-12 w-full gap-2 rounded-xl bg-navy px-6 text-white hover:bg-navy-light sm:rounded-full"
            >
              <Search className="size-4" /> Search
            </Button>
          </div>
        </motion.form>
      </div>

      {/* India destinations strip */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="text-xs font-semibold tracking-[0.16em] text-brand-blue-dark uppercase">India destinations</h2>
          <Link href="/destinations" className="text-xs font-semibold text-navy hover:underline">
            All destinations →
          </Link>
        </div>
        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {STRIP.map((d) => (
            <Link
              key={d.slug}
              href={`/destinations/${d.slug}`}
              className="group flex min-w-[78%] snap-start items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-foreground/10 transition-shadow hover:shadow-lg sm:min-w-0"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-brand-blue-dark text-white">
                <Mountain className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-base font-bold text-navy group-hover:underline">{d.name}</span>
                <span className="block text-xs text-muted-foreground">
                  {d.tripCount} {d.tripCount === 1 ? "trip" : "trips"} · {d.from != null ? `from ${formatPriceOrRequest(d.from)}` : "price on request"}
                </span>
              </span>
            </Link>
          ))}
          <Link
            href="/customize-trip"
            className="group flex min-w-[78%] snap-start items-center gap-4 rounded-2xl border border-dashed border-border p-4 transition-colors hover:bg-white sm:min-w-0"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange-ink">
              <ArrowRight className="size-5" />
            </span>
            <span>
              <span className="block font-heading text-base font-bold text-navy group-hover:underline">Somewhere else?</span>
              <span className="block text-xs text-muted-foreground">Tell us and we&rsquo;ll plan it</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function SearchField({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <label className="flex cursor-text items-center gap-3 rounded-xl px-4 py-2 hover:bg-muted/60 sm:rounded-full">
      <Icon className="size-4 shrink-0 text-brand-blue-dark" />
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">{label}</span>
        {children}
      </span>
    </label>
  );
}

/**
 * Plays only when it can help: not for reduced-motion or Save-Data users (they get the still
 * frame), and it pauses while scrolled out of view. Nothing downloads until play() is called.
 */
function HeroVideo({ still }: { still: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || still || saveData) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [still]);

  return (
    <div aria-hidden className="absolute inset-0 -z-20">
      <picture>
        <source media="(max-width: 767px)" srcSet={HERO_VIDEO.posterSmall} />
        <img src={HERO_VIDEO.poster} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      </picture>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 size-full object-cover"
      >
        <source media="(max-width: 767px)" src={HERO_VIDEO.mobile} type="video/mp4" />
        <source src={HERO_VIDEO.desktop} type="video/mp4" />
      </video>
    </div>
  );
}
