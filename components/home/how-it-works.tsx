import { Search, CalendarCheck, PlaneTakeoff } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const STEPS = [
  { icon: Search, title: "Pick a trip", description: "Browse group departures or tell us your dates and budget." },
  { icon: CalendarCheck, title: "Share dates & confirm", description: "Pay a small deposit to lock your seat — balance due before departure." },
  { icon: PlaneTakeoff, title: "Travel", description: "Meet your trip captain and enjoy a fully planned itinerary." },
] as const;

export function HowItWorks() {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading eyebrow="Simple by design" title="How It Works" align="center" className="mb-10" />
          <div className="grid gap-8 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, description }, i) => (
              <div key={title} className="relative flex flex-col items-center text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-navy text-white">
                  <Icon className="size-6" />
                </span>
                <span className="absolute -top-2 left-1/2 flex size-6 -translate-x-[calc(50%-1.6rem)] items-center justify-center rounded-full bg-brand-orange text-xs font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold text-navy">{title}</h3>
                <p className="mt-1 max-w-[18rem] text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
