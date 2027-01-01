import { Compass, UserCheck, ShieldCheck, ReceiptText, Headset, SlidersHorizontal } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const POINTS = [
  { icon: Compass, title: "Personalised travel planning", description: "Every itinerary is tailored to your pace, budget and interests — never an off-the-shelf package." },
  { icon: UserCheck, title: "Experienced trip coordinators", description: "A real person travels with every group, handling permits and logistics end to end." },
  { icon: ShieldCheck, title: "Carefully selected travel partners", description: "Every homestay, hotel, houseboat and local operator is inspected before it's listed on our site." },
  { icon: ReceiptText, title: "Transparent quotations", description: "The price you see includes everything listed — no surprise add-ons at checkout." },
  { icon: Headset, title: "Dedicated customer assistance", description: "A dedicated WhatsApp group and support line for the full duration of your trip." },
  { icon: SlidersHorizontal, title: "Flexible travel options", description: "Pay a small deposit to confirm your seat, customise dates, group size and add-ons anytime." },
] as const;

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <SectionHeading
          eyebrow="Why TheTripi"
          title="Why Choose Us"
          align="center"
          className="mb-10"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl bg-white p-5 ring-1 ring-foreground/10">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue-dark">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 font-heading text-base font-semibold text-navy">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
