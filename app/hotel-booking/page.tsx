import type { Metadata } from "next";
import { Hotel, BadgeCheck, Wallet, MapPin, Sparkles, Home, Building2, MessageSquare, CalendarCheck } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { FeatureCard } from "@/components/shared/feature-card";
import { QuotePanel } from "@/components/shared/quote-panel";
import { StatStrip } from "@/components/shared/stat-strip";
import { ProcessSteps } from "@/components/shared/process-steps";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TiltCard } from "@/components/shared/tilt-card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Hotel Booking | TheTripi",
  description: "Verified hotel and homestay bookings, standalone or as part of a TheTripi package.",
};

const STATS = [
  { icon: Hotel, value: "500+", label: "verified stays" },
  { icon: MapPin, value: "20", label: "destinations covered" },
  { icon: BadgeCheck, value: "100%", label: "personally inspected" },
  { icon: Wallet, value: "20%", label: "deposit to hold a room" },
];

const POINTS = [
  { icon: Hotel, title: "Verified stays only", desc: "Every hotel and homestay is personally inspected before it's listed." },
  { icon: BadgeCheck, title: "Best rate match", desc: "Tell us a listing you've found elsewhere and we'll try to match or beat it." },
  { icon: Wallet, title: "Pay in parts", desc: "A small deposit holds your room, balance due before check-in." },
];

const STAY_TYPES = [
  { icon: Sparkles, title: "Resorts & Luxury", desc: "Beachfront resorts and mountain luxury properties, personally vetted." },
  { icon: Home, title: "Homestays & Villas", desc: "Local homestays and private villas for a more personal trip." },
  { icon: Building2, title: "Boutique Hotels", desc: "Design-forward boutique stays in the heart of the city." },
  { icon: Wallet, title: "Budget Stays", desc: "Clean, safe, no-frills stays for weekend and backpacking trips." },
];

const STEPS = [
  { icon: MessageSquare, title: "Tell us your city & dates", desc: "Share where you're headed, your dates and your budget range." },
  { icon: Hotel, title: "We shortlist options", desc: "Get 3–4 verified stays matched to your budget and preferences." },
  { icon: CalendarCheck, title: "Confirm with a deposit", desc: "A small deposit locks your room — balance due before check-in." },
];

const FAQS = [
  {
    q: "Are the hotels really verified?",
    a: "Yes — our team or trip captains have personally stayed at or inspected every property before it's listed.",
  },
  {
    q: "Can I book a hotel without a full package?",
    a: "Yes, standalone hotel bookings are available in every city and destination we operate in.",
  },
  {
    q: "What if I need to cancel?",
    a: "Refund depends on the hotel's own cancellation window — we tell you this clearly before you pay.",
  },
  {
    q: "Do you offer couple-friendly stays?",
    a: "Yes — just mention it in the enquiry form and we'll filter for couple-friendly properties.",
  },
];

export default function HotelBookingPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Travel services"
        title="Hotel Booking"
        description="Book a verified stay on its own, or let us bundle it into a full itinerary."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="flex flex-col gap-12">
          <StatStrip stats={STATS} />

          <div className="grid gap-5 sm:grid-cols-3">
            {POINTS.map(({ icon: Icon, title, desc }, i) => (
              <FeatureCard key={title} icon={<Icon className="size-5" />} title={title} description={desc} index={i} />
            ))}
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Stay types we book</h2>
            <p className="mt-1 text-sm text-muted-foreground">From luxury resorts to budget backpacker stays.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {STAY_TYPES.map(({ icon: Icon, title, desc }, i) => (
                <ScrollReveal key={title} delay={i * 0.06}>
                  <TiltCard className="rounded-2xl">
                    <div className="group flex h-full items-start gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue-dark transition-transform duration-300 group-hover:scale-110">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <p className="font-heading text-sm font-semibold text-navy">{title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                      </div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <ProcessSteps
            eyebrow="Simple by design"
            title="How hotel booking works"
            steps={STEPS.map((s) => ({ icon: <s.icon className="size-6" />, title: s.title, description: s.desc }))}
          />

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Hotel booking FAQs</h2>
            <Accordion className="mt-4 divide-y divide-border rounded-2xl bg-white px-5 shadow-sm ring-1 ring-foreground/10">
              {FAQS.map((faq) => (
                <AccordionItem key={faq.q} value={faq.q}>
                  <AccordionTrigger className="text-navy">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        <QuotePanel icon={Hotel} title="Check availability" subtitle="Reply within the hour">
          <EnquiryForm context="hotel-booking" />
        </QuotePanel>
      </div>
    </div>
  );
}
