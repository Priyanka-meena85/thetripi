"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { EASE_OUT_SOFT } from "@/components/shared/scroll-reveal";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { Search, MapPin, Globe2, Users, SlidersHorizontal, ChevronDown, CalendarDays } from "lucide-react";
import { CountUpStat } from "@/components/shared/count-up-stat";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HERO_CHIPS, TRUST_STATS, DEPARTURE_CITIES } from "@/lib/constants";
import { CATEGORY_LABELS, type TripCategory } from "@/lib/data/packages";
import { getNextDeparture, type UpcomingDeparture } from "@/lib/data/trips";
import { formatDate } from "@/lib/utils";

const TODAY_ISO = "2027-01-01";
const TRAVEL_TYPES = Object.keys(CATEGORY_LABELS) as TripCategory[];

export function HeroSection({ departures }: { departures: UpcomingDeparture[] }) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [departureCity, setDepartureCity] = useState("any");
  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [travelType, setTravelType] = useState("any");
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const nextDeparture = getNextDeparture(departures, TODAY_ISO);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const still = prefersReducedMotion ? 0 : 1;
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", `${22 * still}%`]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.04 + 0.08 * still]);
  const enter = (delay: number) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, y: 14, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.9, delay, ease: EASE_OUT_SOFT },
  });

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (departureCity !== "any") params.set("city", departureCity);
    if (travelDate) params.set("date", travelDate);
    params.set("adults", String(adults));
    params.set("children", String(childrenCount));
    if (budgetMin) params.set("budgetMin", budgetMin);
    if (budgetMax) params.set("budget", budgetMax);
    if (travelType !== "any") params.set("category", travelType);
    const qs = params.toString();
    router.push(`/packages${qs ? `?${qs}` : ""}`);
  }

  return (
    <section ref={heroRef} className="relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div style={{ y: photoY, scale: photoScale }} className="absolute inset-0 will-change-transform">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/b/bd/Sunrise_at_the_tip_of_Mount_Everest.jpg"
            alt="Traveller overlooking mountains"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/80" />
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pt-20 pb-10 text-center sm:px-6 sm:pt-28 sm:pb-14 lg:pt-32">
        <motion.h1
          {...enter(0)}
          className="font-heading text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          TheTripi
        </motion.h1>
        <motion.p
          {...enter(0.12)}
          className="mt-2 font-heading text-lg font-bold tracking-wide text-white sm:text-xl"
        >
          MAKING TRAVEL <span className="text-brand-orange">GOATED</span>
        </motion.p>

        <motion.form
          {...enter(0.24)}
          onSubmit={handleSearch}
          className="mt-8 w-full max-w-3xl rounded-2xl border border-white/40 bg-white/90 p-3 text-left shadow-2xl shadow-navy/20 backdrop-blur-xl sm:p-4"
        >
          <div className="flex items-center gap-2 border-b border-border px-1 pb-3">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Where do you want to go? Try Nepal, Goa, Spiti..."
              className="h-10 border-0 shadow-none focus-visible:ring-0"
            />
            <button
              type="button"
              onClick={() => setShowMoreFilters((v) => !v)}
              aria-expanded={showMoreFilters}
              className="flex shrink-0 items-center gap-1 rounded-full border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted sm:hidden"
            >
              <SlidersHorizontal className="size-3.5" />
              Filters
              <ChevronDown className={`size-3 transition-transform ${showMoreFilters ? "rotate-180" : ""}`} />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {showMoreFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden sm:hidden"
              >
                <HeroFilterFields
                  className="grid grid-cols-1 gap-3 pt-3"
                  departureCity={departureCity}
                  setDepartureCity={setDepartureCity}
                  travelDate={travelDate}
                  setTravelDate={setTravelDate}
                  adults={adults}
                  setAdults={setAdults}
                  childrenCount={childrenCount}
                  setChildrenCount={setChildrenCount}
                  budgetMin={budgetMin}
                  setBudgetMin={setBudgetMin}
                  budgetMax={budgetMax}
                  setBudgetMax={setBudgetMax}
                  travelType={travelType}
                  setTravelType={setTravelType}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <HeroFilterFields
            className="hidden gap-3 pt-3 sm:grid sm:grid-cols-2 lg:grid-cols-5"
            departureCity={departureCity}
            setDepartureCity={setDepartureCity}
            travelDate={travelDate}
            setTravelDate={setTravelDate}
            adults={adults}
            setAdults={setAdults}
            childrenCount={childrenCount}
            setChildrenCount={setChildrenCount}
            budgetMin={budgetMin}
            setBudgetMin={setBudgetMin}
            budgetMax={budgetMax}
            setBudgetMax={setBudgetMax}
            travelType={travelType}
            setTravelType={setTravelType}
          />

          <Button type="submit" className="mt-3 h-11 w-full bg-brand-blue-dark text-white hover:bg-brand-blue-dark/90">
            <Search className="size-4" />
            Search Packages
          </Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          {HERO_CHIPS.map((chip) => (
            <Link
              key={chip}
              href={`/packages?q=${encodeURIComponent(chip.replace(/^🔥\s*/, ""))}`}
              className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              {chip}
            </Link>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          <Link href="/packages?region=india">
            <Button variant="secondary" size="lg" className="gap-1.5 bg-white text-navy hover:bg-white/90">
              <MapPin className="size-4" /> India Tours
            </Button>
          </Link>
          <Link href="/packages?region=international">
            <Button size="lg" className="gap-1.5 bg-navy text-white hover:bg-navy-light">
              <Globe2 className="size-4" /> International Tours
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-8 flex max-w-full flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/20 pt-5 text-xs font-medium text-white/90 sm:text-sm"
        >
          {TRUST_STATS.map((stat) => (
            <span key={stat.label} className="flex items-center gap-1">
              <CountUpStat value={stat.value} className="font-heading font-bold text-white" />
              {stat.label}
            </span>
          ))}
        </motion.div>
      </div>

      {nextDeparture && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative mx-auto mb-0 flex max-w-xl translate-y-1/2 items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 text-sm shadow-xl"
        >
          <span className="flex items-center gap-2">
            <span className="size-2 animate-pulse rounded-full bg-brand-blue-dark" />
            Next departure: <strong className="text-navy">{nextDeparture.destination}</strong>
            <span className="hidden text-muted-foreground sm:inline">
              · {formatDate(nextDeparture.date)}
            </span>
          </span>
          <Link
            href={`/packages/${nextDeparture.packageSlug}`}
            className="font-semibold text-brand-blue-dark hover:underline"
          >
            See it →
          </Link>
        </motion.div>
      )}
      <div className="h-10 sm:h-12" />
    </section>
  );
}

function HeroFilterFields({
  className,
  departureCity,
  setDepartureCity,
  travelDate,
  setTravelDate,
  adults,
  setAdults,
  childrenCount,
  setChildrenCount,
  budgetMin,
  setBudgetMin,
  budgetMax,
  setBudgetMax,
  travelType,
  setTravelType,
}: {
  className?: string;
  departureCity: string;
  setDepartureCity: (v: string) => void;
  travelDate: string;
  setTravelDate: (v: string) => void;
  adults: number;
  setAdults: (v: number) => void;
  childrenCount: number;
  setChildrenCount: (v: number) => void;
  budgetMin: string;
  setBudgetMin: (v: string) => void;
  budgetMax: string;
  setBudgetMax: (v: string) => void;
  travelType: string;
  setTravelType: (v: string) => void;
}) {
  return (
    <div className={className}>
      <div className="flex flex-col gap-1">
        <label className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Departure city
        </label>
        <Select value={departureCity} onValueChange={(v) => setDepartureCity(v ?? "any")}>
          <SelectTrigger className="h-10 w-full">
            <SelectValue placeholder="Any city" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any city</SelectItem>
            {DEPARTURE_CITIES.map((city) => (
              <SelectItem key={city} value={city}>
                {city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="hero-date" className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Travel date
        </label>
        <div className="relative">
          <CalendarDays className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="hero-date"
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="h-10 pl-7 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Travellers
        </label>
        <div className="flex items-center gap-1.5">
          <div className="relative flex-1">
            <Users className="pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="number"
              min={1}
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              aria-label="Adults"
              className="h-10 pl-6 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
          </div>
          <Input
            type="number"
            min={0}
            value={childrenCount}
            onChange={(e) => setChildrenCount(Number(e.target.value))}
            aria-label="Children"
            className="h-10 flex-1 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
        </div>
        <p className="px-1 text-xs text-muted-foreground">Adults / Children</p>
      </div>

      <div className="flex flex-col gap-1">
        <label className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Budget (per person)
        </label>
        <div className="flex items-center gap-1.5">
          <Input
            type="number"
            min={0}
            value={budgetMin}
            onChange={(e) => setBudgetMin(e.target.value)}
            placeholder="Min"
            className="h-10"
          />
          <Input
            type="number"
            min={0}
            value={budgetMax}
            onChange={(e) => setBudgetMax(e.target.value)}
            placeholder="Max"
            className="h-10"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="px-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Travel type
        </label>
        <Select value={travelType} onValueChange={(v) => setTravelType(v ?? "any")}>
          <SelectTrigger className="h-10 w-full">
            <SelectValue placeholder="Any type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any type</SelectItem>
            {TRAVEL_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {CATEGORY_LABELS[type]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
