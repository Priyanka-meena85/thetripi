import Link from "next/link";
import { Users, CalendarRange, Landmark, Mountain, Trees, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SectionHeading } from "@/components/shared/section-heading";

// Only tiles that open real trips. More come back as the client adds trip types.
const CATEGORIES = [
  { label: "Group Trips", icon: Users, href: "/upcoming-trips" },
  { label: "Weekend Trips", icon: CalendarRange, href: "/packages?category=weekend" },
  { label: "Religious", icon: Landmark, href: "/packages?category=religious" },
  { label: "Himachal Pradesh", icon: Mountain, href: "/destinations/himachal-pradesh" },
  { label: "Uttarakhand", icon: Trees, href: "/destinations/uttarakhand" },
  { label: "Custom Tours", icon: Sparkles, href: "/customize-trip" },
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
