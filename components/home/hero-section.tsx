"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Search, MapPin, Globe2, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HERO_CHIPS, TRUST_STATS, DEPARTURE_CITIES } from "@/lib/constants";
import { CATEGORY_LABELS, type TripCategory } from "@/lib/data/packages";
import { getNextDeparture } from "@/lib/data/trips";
import { formatDate } from "@/lib/utils";

const TODAY_ISO = "2027-01-01";
const TRAVEL_TYPES = Object.keys(CATEGORY_LABELS) as TripCategory[];

export function HeroSection() {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [departureCity, setDepartureCity] = useState("any");
  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [budgetMin, setBudgetMin] = useState("");
  const [budgetMax, setBudgetMax] = useState("");
  const [travelType, setTravelType] = useState("any");
  const nextDeparture = getNextDeparture(TODAY_ISO);

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (departureCity !== "any") params.set("city", departureCity);
    if (travelDate) params.set("date", travelDate);
    params.set("adults", String(adults));
    params.set("children", String(children));
    if (budgetMin) params.set("budgetMin", budgetMin);
    if (budgetMax) params.set("budget", budgetMax);
    if (travelType !== "any") params.set("category", travelType);
    const qs = params.toString();
    router.push(`/packages${qs ? `?${qs}` : ""}`);
  }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1 }}
          animate={prefersReducedMotion ? {} : { scale: 1.08 }}
          transition={{ duration: 18, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src="https://picsum.photos/seed/thetripi-hero/1920/1200"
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
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          TheTripi
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-2 font-heading text-lg font-bold tracking-wide text-white sm:text-xl"
        >
          MAKING TRAVEL <span className="text-brand-orange">GOATED</span>
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSearch}
          className="mt-8 w-full max-w-3xl rounded-2xl bg-white p-3 text-left shadow-xl sm:p-4"
        >
          <div className="flex items-center gap-2 border-b border-border px-1 pb-3">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Where do you want to go? Try Nepal, Goa, Spiti..."
              className="h-10 border-0 shadow-none focus-visible:ring-0"
            />
          </div>

          <div className="grid gap-3 pt-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col gap-1">
              <label className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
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
              <label htmlFor="hero-date" className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                Travel date
              </label>
              <Input
                id="hero-date"
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="h-10"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                Travellers
              </label>
              <div className="flex items-center gap-1.5">
                <div className="relative flex-1">
                  <Users className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="number"
                    min={1}
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    aria-label="Adults"
                    className="h-10 pl-7"
                  />
                </div>
                <Input
                  type="number"
                  min={0}
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  aria-label="Children"
                  className="h-10 flex-1"
                />
              </div>
              <p className="px-1 text-[10px] text-muted-foreground">Adults / Children</p>
            </div>

            <div className="flex flex-col gap-1">
              <label className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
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
              <label className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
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
            <span key={stat.label}>
              <span className="font-heading font-bold text-white">{stat.value}</span> {stat.label}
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
