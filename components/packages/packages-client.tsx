"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { PageBanner } from "@/components/shared/page-banner";
import { TripGrid } from "@/components/shared/trip-grid";
import { CATEGORY_LABELS, type TripCategory, type TravelPackage } from "@/lib/data/packages";
import type { Region } from "@/lib/data/destinations";
import { DEPARTURE_CITIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const CATEGORIES: TripCategory[] = ["weekend", "group", "honeymoon", "family", "trek", "bike", "corporate", "religious"];

type SortKey = "popularity" | "price-asc" | "price-desc" | "duration";

export function PackagesClient({ packages }: { packages: TravelPackage[] }) {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [region, setRegion] = useState<Region | "all">(
    (searchParams.get("region") as Region | null) ?? "all"
  );
  const [categories, setCategories] = useState<TripCategory[]>(
    searchParams.get("category") ? [searchParams.get("category") as TripCategory] : []
  );
  const [minBudget, setMinBudget] = useState<string>(searchParams.get("budgetMin") ?? "");
  const [maxBudget, setMaxBudget] = useState<string>(searchParams.get("budget") ?? "");
  const [afterDate, setAfterDate] = useState<string>(searchParams.get("date") ?? "");
  const [departureCity, setDepartureCity] = useState<string>(searchParams.get("city") ?? "any");
  const [sort, setSort] = useState<SortKey>("popularity");
  const [filtersOpen, setFiltersOpen] = useState(false);

  function toggleCategory(cat: TripCategory) {
    setCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  }

  const hasActiveFilters =
    region !== "all" ||
    categories.length > 0 ||
    minBudget !== "" ||
    maxBudget !== "" ||
    afterDate !== "" ||
    departureCity !== "any" ||
    query !== "";

  function clearFilters() {
    setRegion("all");
    setCategories([]);
    setMinBudget("");
    setMaxBudget("");
    setAfterDate("");
    setDepartureCity("any");
    setQuery("");
  }

  const filtered = useMemo(() => {
    let list = packages.filter((pkg) => {
      if (region !== "all" && pkg.region !== region) return false;
      if (categories.length && !categories.some((c) => pkg.categories.includes(c))) return false;
      // Trips without a price yet ("on request") stay in the list whatever the budget.
      if (maxBudget && pkg.price !== undefined && pkg.price > Number(maxBudget)) return false;
      if (minBudget && pkg.price !== undefined && pkg.price < Number(minBudget)) return false;
      if (afterDate && !pkg.startDates.some((d) => d >= afterDate)) return false;
      if (departureCity !== "any" && pkg.departureCity !== departureCity) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !pkg.title.toLowerCase().includes(q) &&
          !pkg.destinationName.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      // Unpriced trips sort last either way.
      if (sort === "price-asc") return (a.price ?? Infinity) - (b.price ?? Infinity);
      if (sort === "price-desc") return (b.price ?? -1) - (a.price ?? -1);
      if (sort === "duration") return a.nights - b.nights;
      return b.reviewCount - a.reviewCount;
    });

    return list;
  }, [packages, region, categories, maxBudget, minBudget, afterDate, departureCity, query, sort]);

  const filterPanel = (
    <div className="flex flex-col gap-6">
      <div>
        <Label className="mb-2 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Region
        </Label>
        <div className="flex flex-col gap-1.5">
          {(["all", "india", "international"] as const)
            .filter((r) => r === "all" || packages.some((p) => p.region === r))
            .map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={cn(
                "rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                region === r ? "bg-brand-blue/20 text-navy" : "text-foreground/70 hover:bg-muted"
              )}
            >
              {r === "all" ? "All destinations" : r === "india" ? "India" : "International"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-2 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Trip type
        </Label>
        <div className="flex flex-col gap-2.5">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm text-foreground/80">
              <Checkbox checked={categories.includes(cat)} onCheckedChange={() => toggleCategory(cat)} />
              {CATEGORY_LABELS[cat]}
            </label>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-2 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Budget (per person)
        </Label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            min={0}
            value={minBudget}
            onChange={(e) => setMinBudget(e.target.value)}
            placeholder="Min"
            className="h-10"
          />
          <span className="text-xs text-muted-foreground">to</span>
          <Input
            type="number"
            min={0}
            value={maxBudget}
            onChange={(e) => setMaxBudget(e.target.value)}
            placeholder="Max"
            className="h-10"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="filter-date" className="mb-2 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Available from
        </Label>
        <Input
          id="filter-date"
          type="date"
          value={afterDate}
          onChange={(e) => setAfterDate(e.target.value)}
          className="h-10"
        />
      </div>

      <div>
        <Label className="mb-2 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Departure city
        </Label>
        <Select value={departureCity} onValueChange={(v) => setDepartureCity(v ?? "any")}>
          <SelectTrigger className="w-full">
            <SelectValue />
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
    </div>
  );

  return (
    <div>
      <PageBanner
        eyebrow="Explore tours"
        title="All Packages"
        description="Filter by destination, trip type and budget to find the trip that fits."
      />
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <p className="text-sm text-muted-foreground">{filtered.length} trips match your filters</p>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-brand-blue-dark underline hover:text-navy"
            >
              Clear all
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination or trip"
            className="h-10 w-full sm:w-56"
          />
          <Select value={sort} onValueChange={(v) => v && setSort(v as SortKey)}>
            <SelectTrigger className="h-10 w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">Popularity</SelectItem>
              <SelectItem value="price-asc">Price: low to high</SelectItem>
              <SelectItem value="price-desc">Price: high to low</SelectItem>
              <SelectItem value="duration">Duration</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="gap-1.5 lg:hidden"
            onClick={() => setFiltersOpen(true)}
          >
            <SlidersHorizontal className="size-4" /> Filters
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="hidden rounded-2xl bg-white p-5 ring-1 ring-foreground/10 lg:block lg:h-fit">
          {filterPanel}
        </aside>

        <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="px-4 pb-4">{filterPanel}</div>
          </SheetContent>
        </Sheet>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white py-16 text-center ring-1 ring-foreground/10">
            <p className="font-heading text-lg font-semibold text-navy">No trips match those filters</p>
            <p className="text-sm text-muted-foreground">Try widening your budget or trip type.</p>
          </div>
        ) : (
          <TripGrid packages={filtered} />
        )}
      </div>
    </div>
    </div>
  );
}
