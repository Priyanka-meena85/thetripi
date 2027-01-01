import type { Metadata } from "next";
import { Plane, Percent, Headset, Clock3, Search, FileCheck2, Send } from "lucide-react";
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
  title: "Flight Booking | TheTripi",
  description: "Domestic and international flight booking alongside your TheTripi package.",
};

const STATS = [
  { icon: Plane, value: "50+", label: "airlines compared" },
  { icon: Percent, value: "10,000+", label: "flights booked" },
  { icon: Headset, value: "24×7", label: "rebooking support" },
  { icon: Clock3, value: "1 hr", label: "avg. quote reply" },
];

const POINTS = [
  { icon: Plane, title: "Domestic & international", desc: "We book flights on all major airlines, synced with your package dates." },
  { icon: Percent, title: "Group fares", desc: "Better fares for group departures booked together." },
  { icon: Headset, title: "Reschedule support", desc: "We handle date changes and cancellations directly with the airline on your behalf." },
];

const STEPS = [
  { icon: Search, title: "Share your dates", desc: "Tell us where you're flying from and to, and your travel window." },
  { icon: FileCheck2, title: "We compare fares", desc: "We check fares across airlines, including group and package-linked rates." },
  { icon: Send, title: "Ticket on WhatsApp", desc: "Pay securely and get your e-ticket and boarding details on WhatsApp." },
];

const ROUTES = [
  { from: "Delhi", to: "Bangkok", fare: "16,999" },
  { from: "Mumbai", to: "Bali (Denpasar)", fare: "22,499" },
  { from: "Bengaluru", to: "Goa", fare: "3,799" },
  { from: "Delhi", to: "Srinagar", fare: "5,299" },
  { from: "Kolkata", to: "Kathmandu", fare: "9,499" },
  { from: "Ahmedabad", to: "Phuket", fare: "19,999" },
];

const FAQS = [
  {
    q: "Do I have to book a package to use this?",
    a: "No — we book flights standalone too, though group-departure dates on our own packages usually get priority fares.",
  },
  {
    q: "Which airlines do you book with?",
    a: "All major domestic and international carriers. We compare fares across each for your exact route and dates.",
  },
  {
    q: "Can I change my travel dates after booking?",
    a: "Yes, subject to the airline's own fare rules and any change fee — we handle the reschedule with the airline on your behalf.",
  },
  {
    q: "How do I get my ticket?",
    a: "Your e-ticket and boarding details are shared on WhatsApp and email as soon as the booking is confirmed.",
  },
];

export default function FlightBookingPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Travel services"
        title="Flight Booking"
        description="Add flights to any package, or book them standalone — we'll find the best fare for your dates."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="flex flex-col gap-12">
          <StatStrip stats={STATS} />

          <div className="grid gap-5 sm:grid-cols-3">
            {POINTS.map(({ icon: Icon, title, desc }, i) => (
              <FeatureCard key={title} icon={<Icon className="size-5" />} title={title} description={desc} index={i} />
            ))}
          </div>

          <ProcessSteps
            eyebrow="Simple by design"
            title="How flight booking works"
            steps={STEPS.map((s) => ({ icon: <s.icon className="size-6" />, title: s.title, description: s.desc }))}
          />

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Popular routes</h2>
            <p className="mt-1 text-sm text-muted-foreground">Indicative one-way fares for routes our travellers book most.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ROUTES.map(({ from, to, fare }, i) => (
                <ScrollReveal key={`${from}-${to}`} delay={i * 0.05}>
                  <TiltCard className="rounded-2xl">
                    <div className="flex h-full flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10">
                      <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                        <span>{from}</span>
                        <Plane className="size-3.5 shrink-0 text-brand-orange" />
                        <span>{to}</span>
                      </div>
                      <p className="font-heading text-lg font-bold text-navy">
                        ₹{fare}<span className="text-xs font-medium text-muted-foreground"> onwards*</span>
                      </p>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">*Indicative fares, subject to travel dates and seat availability.</p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Flight booking FAQs</h2>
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

        <QuotePanel icon={Plane} title="Get a flight quote" subtitle="Reply within the hour">
          <EnquiryForm context="flight-booking" />
        </QuotePanel>
      </div>
    </div>
  );
}
