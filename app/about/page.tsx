import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | TheTripi",
  description: "TheTripi plans handpicked group trips, honeymoons and custom itineraries across India and abroad.",
};

export default function AboutPage() {
  return (
    <div>
      <div className="relative h-[32vh] min-h-[240px] w-full overflow-hidden">
        <Image src="https://picsum.photos/seed/about-hero/1600/700" alt="TheTripi team on a trip" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-navy/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <h1 className="font-heading text-3xl font-bold sm:text-5xl">About {SITE.name}</h1>
          <p className="mt-2 max-w-md text-sm text-white/80 sm:text-base">{SITE.tagline}</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading title="Our story" className="mb-4" />
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {SITE.name} started with a simple frustration: most group trips either felt like a rushed
          checklist of photo-stops, or a DIY planning headache. We set out to build something in
          between &mdash; small-group trips run by real trip captains, with transparent pricing and an
          itinerary that actually leaves room to enjoy the place.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Today we run departures across 20 destinations in India and abroad, alongside fully
          customised itineraries for couples, families and corporate teams. Every trip captain is
          trained on-ground before they lead a group, and every stay is personally inspected before
          it&rsquo;s listed.
        </p>
      </div>

      <WhyChooseUs />

      <section id="team" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The people behind the trips" title="Our Team" align="center" className="mb-8" />
        <div className="grid gap-5 sm:grid-cols-3">
          {TEAM.map((member) => (
            <div key={member.name} className="flex flex-col items-center gap-2 rounded-2xl bg-white p-5 text-center ring-1 ring-foreground/10">
              <div className="relative size-20 overflow-hidden rounded-full">
                <Image src={member.photo} alt={member.name} fill className="object-cover" />
              </div>
              <p className="font-heading text-sm font-semibold text-navy">{member.name}</p>
              <p className="text-xs text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const TEAM = [
  { name: "Aarav Sharma", role: "Founder & Trip Curator", photo: "https://picsum.photos/seed/team-aarav/200/200" },
  { name: "Ishita Kapoor", role: "Head of Operations", photo: "https://picsum.photos/seed/team-ishita/200/200" },
  { name: "Ravi Thomas", role: "Lead Trip Captain", photo: "https://picsum.photos/seed/team-ravi/200/200" },
] as const;
