import Link from "next/link";
import {
  Home,
  Globe2,
  Users,
  HeartHandshake,
  UsersRound,
  Briefcase,
  Mountain,
  Sparkles,
  Landmark,
  Plane,
  Hotel,
  FileCheck2,
} from "lucide-react";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeading } from "@/components/shared/section-heading";

const CATEGORIES = [
  { label: "Domestic", icon: Home, href: "/packages?region=india" },
  { label: "International", icon: Globe2, href: "/packages?region=international" },
  { label: "Group Trips", icon: Users, href: "/upcoming-trips" },
  { label: "Honeymoon", icon: HeartHandshake, href: "/packages?category=honeymoon" },
  { label: "Family", icon: UsersRound, href: "/packages?category=family" },
  { label: "Corporate", icon: Briefcase, href: "/corporate-tours" },
  { label: "Adventure", icon: Mountain, href: "/packages?category=trek" },
  { label: "Custom Tours", icon: Sparkles, href: "/customize-trip" },
  { label: "Religious", icon: Landmark, href: "/packages?category=religious" },
  { label: "Flight Booking", icon: Plane, href: "/flight-booking" },
  { label: "Hotel Booking", icon: Hotel, href: "/hotel-booking" },
  { label: "Visa Assistance", icon: FileCheck2, href: "/visa-assistance" },
] as const;

export function TripCategories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <SectionHeading eyebrow="Browse by type" title="Travel Categories" className="mb-6" />
        <div className="flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible lg:grid-cols-6">
          {CATEGORIES.map(({ label, icon: Icon, href }) => (
            <Link
              key={label}
              href={href}
              className="flex shrink-0 flex-col items-center gap-2 rounded-2xl bg-white px-5 py-4 text-center ring-1 ring-foreground/10 transition-colors hover:ring-brand-blue sm:shrink"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-brand-blue/15 text-brand-blue-dark">
                <Icon className="size-5" />
              </span>
              <span className="text-xs font-semibold whitespace-nowrap text-navy sm:text-sm">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
