import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TiltCard } from "@/components/shared/tilt-card";
import { CountUpStat } from "@/components/shared/count-up-stat";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { SITE, TRUST_STATS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | TheTripi",
  description: "TheTripi plans handpicked group trips, honeymoons and custom itineraries across India and abroad.",
};

const HIGHLIGHT_STATS = [TRUST_STATS[3], TRUST_STATS[1], TRUST_STATS[0], TRUST_STATS[4]];

const TEAM = [
  { name: "Aarav Sharma", role: "Founder & Trip Curator" },
  { name: "Ishita Kapoor", role: "Head of Operations" },
  { name: "Ravi Thomas", role: "Lead Trip Captain" },
] as const;

const ACCENTS = [
  "from-brand-blue to-navy",
  "from-brand-orange to-brand-orange-dark",
  "from-navy to-brand-blue-dark",
] as const;

export default function AboutPage() {
  return (
    <div>
      <div className="relative h-[38vh] min-h-[280px] w-full overflow-hidden">
        <Image
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Everest_Base_Camp_Trek_Nepal.jpg/1920px-Everest_Base_Camp_Trek_Nepal.jpg"
          alt="TheTripi travellers on a trek"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/55 to-navy/20" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-blue uppercase">Our story</p>
          <h1 className="mt-2 font-heading text-3xl font-bold sm:text-5xl">About {SITE.name}</h1>
          <p className="mt-2 max-w-md text-sm text-white/80 sm:text-base">{SITE.tagline}</p>
        </div>
      </div>

      <div className="relative mx-auto -mt-10 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-5 shadow-lg ring-1 ring-foreground/10 sm:grid-cols-4 sm:gap-6 sm:p-7">
          {HIGHLIGHT_STATS.map((stat) => (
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
          <SectionHeading title="How it started" className="mb-4" />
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
        </ScrollReveal>
      </div>

      <WhyChooseUs />

      <section id="team" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading eyebrow="The people behind the trips" title="Our Team" align="center" className="mb-10" />
          <div className="grid gap-5 sm:grid-cols-3">
            {TEAM.map((member, i) => (
              <TiltCard
                key={member.name}
                className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-xl"
              >
                <div
                  className={`flex size-20 items-center justify-center rounded-full bg-gradient-to-br font-heading text-xl font-bold text-white transition-transform duration-300 group-hover:scale-110 ${ACCENTS[i % ACCENTS.length]}`}
                >
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-navy">{member.name}</p>
                  <p className="text-xs text-muted-foreground">{member.role}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
