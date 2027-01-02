import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ItineraryEditor } from "@/components/admin/itinerary-editor";
import { ImageUpload } from "@/components/admin/image-upload";
import { CATEGORY_LABELS, type TripCategory, type ItineraryDay } from "@/lib/data/packages";
import { TRIP_STATUSES, TRIP_STATUS_META } from "@/lib/departures";

import { SubmitButton } from "@/components/admin/submit-button";
export type PackageFormValues = {
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  mapQuery: string;
  region: string;
  departureCity: string;
  nights: number;
  days: number | null;
  price: number | null;
  oldPrice: number | null;
  rating: number | null;
  reviewCount: number;
  seatsLeft: number | null;
  categories: TripCategory[];
  badge: string;
  image: string | null;
  gallery: string[];
  startDates: string[];
  overview: string | null;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  stays: { place: string; nights: number }[];
  pricingTiers: { label: string; price: number }[];
  addOns: { label: string; price: number }[];
  termsSlug: string | null;
  status: string;
  travellerNotes: string[];
  internalNotes: string | null;
};

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as TripCategory[];
const BADGES = ["", "Best Seller", "Early Bird", "New", "Limited Seats"];

export function PackageForm({
  action,
  defaultValues,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  defaultValues?: PackageFormValues;
  submitLabel: string;
}) {
  const v = defaultValues;

  return (
    <form action={action} className="mt-6 flex flex-col gap-6">
      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Basics</h2>
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Label htmlFor="status">Status</Label>
            <select
              id="status"
              name="status"
              defaultValue={v?.status ?? "DRAFT"}
              className="h-9 max-w-md rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {TRIP_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {TRIP_STATUS_META[s].label}: {TRIP_STATUS_META[s].hint}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required defaultValue={v?.title} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" name="slug" required placeholder="spiti-valley-circuit" defaultValue={v?.slug} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="destinationName">Destination name</Label>
            <Input id="destinationName" name="destinationName" required defaultValue={v?.destinationName} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="destinationSlug">Destination slug</Label>
            <Input id="destinationSlug" name="destinationSlug" required defaultValue={v?.destinationSlug} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="region">Region</Label>
            <select
              id="region"
              name="region"
              defaultValue={v?.region ?? "india"}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="india">India</option>
              <option value="international">International</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="departureCity">Departure city</Label>
            <Input id="departureCity" name="departureCity" required defaultValue={v?.departureCity} />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <Label htmlFor="mapQuery">Map query (optional, for embedded map)</Label>
            <Input id="mapQuery" name="mapQuery" placeholder="Spiti Valley, Himachal Pradesh" defaultValue={v?.mapQuery} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Length & pricing</h2>
        <div className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="nights">Nights</Label>
            <Input id="nights" name="nights" type="number" min={0} required defaultValue={v?.nights} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="days">Days (optional)</Label>
            <Input id="days" name="days" type="number" min={0} defaultValue={v?.days ?? undefined} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="price">Lowest price ₹ (blank = on request)</Label>
            <Input id="price" name="price" type="number" min={0} defaultValue={v?.price ?? undefined} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="oldPrice">Old price (optional)</Label>
            <Input id="oldPrice" name="oldPrice" type="number" min={0} defaultValue={v?.oldPrice ?? undefined} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="seatsLeft">Seats left (only for trips without departures)</Label>
            <Input id="seatsLeft" name="seatsLeft" type="number" min={0} defaultValue={v?.seatsLeft ?? undefined} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="badge">Badge</Label>
            <select
              id="badge"
              name="badge"
              defaultValue={v?.badge ?? ""}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {BADGES.map((b) => (
                <option key={b} value={b}>
                  {b || "None"}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Categories</h2>
        <div className="mt-4 flex flex-wrap gap-4">
          {ALL_CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                name="categories"
                value={cat}
                defaultChecked={v?.categories.includes(cat)}
                className="size-4 rounded border-input accent-navy"
              />
              {CATEGORY_LABELS[cat]}
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Media & overview</h2>
        <div className="mt-4 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="image">Cover image URL (blank = &ldquo;photos coming soon&rdquo;)</Label>
            <Input id="image" name="image" defaultValue={v?.image ?? undefined} />
            <ImageUpload kind="trip" slug={v?.slug} target="image" label="Upload cover photo" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="gallery">Gallery image URLs (one per line)</Label>
            <Textarea id="gallery" name="gallery" rows={4} defaultValue={v?.gallery.join("\n")} />
            <ImageUpload kind="trip" slug={v?.slug} target="gallery" multiple label="Upload gallery photos" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="overview">Overview (optional)</Label>
            <Textarea id="overview" name="overview" rows={4} defaultValue={v?.overview ?? undefined} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Stays, pricing & terms</h2>
        <p className="mt-1 text-xs text-muted-foreground">One per line, written as &ldquo;name | number&rdquo;.</p>
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="stays">Stays (place | nights)</Label>
            <Textarea id="stays" name="stays" rows={4} placeholder={"Manali | 3\nShimla | 1"} defaultValue={v?.stays.map((x) => `${x.place} | ${x.nights}`).join("\n")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pricingTiers">Room-sharing prices (label | ₹)</Label>
            <Textarea id="pricingTiers" name="pricingTiers" rows={4} placeholder={"Four Sharing | 12999"} defaultValue={v?.pricingTiers.map((x) => `${x.label} | ${x.price}`).join("\n")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="addOns">Add-ons (label | ₹ per person)</Label>
            <Textarea id="addOns" name="addOns" rows={4} placeholder={"River Rafting | 600"} defaultValue={v?.addOns.map((x) => `${x.label} | ${x.price}`).join("\n")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="termsSlug">Terms set</Label>
            <select
              id="termsSlug"
              name="termsSlug"
              defaultValue={v?.termsSlug ?? ""}
              className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
            >
              <option value="">None</option>
              <option value="himachal">Himachal tours</option>
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Itinerary</h2>
        <div className="mt-4">
          <ItineraryEditor initialValue={v?.itinerary ?? []} />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Inclusions & exclusions</h2>
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="inclusions">Inclusions (one per line)</Label>
            <Textarea id="inclusions" name="inclusions" rows={5} defaultValue={v?.inclusions.join("\n")} />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="exclusions">Exclusions (one per line)</Label>
            <Textarea id="exclusions" name="exclusions" rows={5} defaultValue={v?.exclusions.join("\n")} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 className="font-heading text-base font-semibold text-navy">Notes</h2>
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="travellerNotes">Good to know, for travellers (one per line, shown on the trip page)</Label>
            <Textarea
              id="travellerNotes"
              name="travellerNotes"
              rows={5}
              placeholder={"Carry a valid photo ID\nWarm clothes for the nights"}
              defaultValue={v?.travellerNotes.join("\n")}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="internalNotes">Team notes (never shown on the website)</Label>
            <Textarea id="internalNotes" name="internalNotes" rows={5} defaultValue={v?.internalNotes ?? undefined} />
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Dates, reporting times and pickup points are set per departure, in the Departures section below the form.
        </p>
      </section>

      <div className="flex items-center gap-3">
        <SubmitButton className="bg-navy text-white hover:bg-navy-light">
          {submitLabel}
        </SubmitButton>
        <Link href="/admin/packages" className="text-sm font-medium text-muted-foreground hover:text-navy">
          Cancel
        </Link>
      </div>
    </form>
  );
}
