import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { CountUpStat } from "@/components/shared/count-up-stat";
import { ComingSoon } from "@/components/shared/coming-soon";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";
import { TRIP_STATS, packages } from "@/lib/data/packages";

export const metadata: Metadata = {
  title: "About Us",
  description: "THE TRIPI TRAVELS LLP runs group trips from Delhi to Himachal Pradesh and Uttarakhand.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <div className="bg-gradient-to-br from-navy via-navy to-brand-blue-dark px-4 py-20 text-center text-white sm:py-24">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand-blue uppercase">About us</p>
        <h1 className="mt-2 font-heading text-3xl font-bold sm:text-5xl">About {SITE.name}</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">{SITE.description}</p>
      </div>

      <div className="relative mx-auto -mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-5 shadow-lg ring-1 ring-foreground/10 sm:grid-cols-4 sm:gap-6 sm:p-7">
          {TRIP_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                <CountUpStat value={stat.value} />
              </p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading title="What we do" className="mb-4" />
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {SITE.name} is run by THE TRIPI TRAVELS LLP. We take groups from Delhi to the mountains:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {packages.map((p) => (
              <li key={p.slug}>
                <Link href={`/packages/${p.slug}`} className="text-sm font-medium text-navy underline-offset-4 hover:underline">
                  {p.title}
                </Link>
                <span className="text-sm text-muted-foreground"> · {p.destinationName}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Want different dates or a private group? We also plan custom trips.
          </p>
          <Link href="/customize-trip" className="mt-4 inline-block">
            <Button className="bg-brand-blue-dark text-white hover:bg-brand-blue-dark/90">Plan a custom trip</Button>
          </Link>
        </ScrollReveal>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
        <ComingSoon
          title="Our story and team coming soon"
          description="We're putting together the story of how TheTripi started and the people who run your trips."
        />
      </div>
    </div>
  );
}
