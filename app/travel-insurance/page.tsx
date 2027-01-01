import type { Metadata } from "next";
import { Shield, HeartPulse, Luggage, ShieldCheck, Globe2, Users, Check, X, PhoneCall, FileText, Banknote } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { FeatureCard } from "@/components/shared/feature-card";
import { QuotePanel } from "@/components/shared/quote-panel";
import { StatStrip } from "@/components/shared/stat-strip";
import { ProcessSteps } from "@/components/shared/process-steps";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Travel Insurance | TheTripi",
  description: "Optional travel insurance covering medical emergencies, trip cancellation and baggage loss.",
};

const STATS = [
  { icon: ShieldCheck, value: "3", label: "coverage tiers" },
  { icon: Globe2, value: "150+", label: "countries covered" },
  { icon: Users, value: "All ages", label: "eligible travellers" },
  { icon: PhoneCall, value: "24×7", label: "claim assistance" },
];

const POINTS = [
  { icon: HeartPulse, title: "Medical emergencies", desc: "Coverage for accidents and illness while travelling, including emergency evacuation." },
  { icon: Shield, title: "Trip cancellation", desc: "Reimbursement for non-refundable costs if you need to cancel for a covered reason." },
  { icon: Luggage, title: "Baggage loss or delay", desc: "Compensation for delayed, lost or damaged checked baggage." },
];

const TIERS = [
  {
    name: "Basic",
    features: ["Medical emergencies", "Trip cancellation (basic)"],
  },
  {
    name: "Standard",
    features: ["Medical emergencies", "Trip cancellation (basic)", "Baggage loss or delay", "Flight delay compensation"],
    highlight: true,
  },
  {
    name: "Premium",
    features: [
      "Medical emergencies",
      "Trip cancellation (basic)",
      "Baggage loss or delay",
      "Flight delay compensation",
      "Adventure sports add-on",
      "Higher medical cover & evacuation",
    ],
  },
];

const EXCLUSIONS = [
  "Pre-existing medical conditions, unless declared and covered",
  "Adventure sports, unless covered under a specific add-on",
  "Travel to a country under an active government advisory",
  "Loss caused by your own negligence, e.g. unattended baggage",
];

const STEPS = [
  { icon: PhoneCall, title: "Report the incident", desc: "Call our 24×7 support line or the insurer's helpline as soon as it happens." },
  { icon: FileText, title: "Submit documents", desc: "Share bills, reports and proof as per the type of claim." },
  { icon: Banknote, title: "Get reimbursed", desc: "Approved claims are settled directly to your bank account." },
];

const FAQS = [
  {
    q: "Is travel insurance mandatory?",
    a: "It's optional for domestic trips and required for most of our international packages — some embassies also mandate it for visa approval.",
  },
  {
    q: "Who is the insurance provider?",
    a: "We tie up with a licensed Indian general insurer. The exact provider and full policy wording are shared with you before you pay.",
  },
  {
    q: "Can I buy insurance without booking a package?",
    a: "Yes, it's available as a standalone add-on for any travel dates.",
  },
  {
    q: "How do I make a claim while abroad?",
    a: "Call the 24×7 assistance number on your policy card — they coordinate directly with local hospitals where needed.",
  },
];

export default function TravelInsurancePage() {
  return (
    <div>
      <PageBanner
        eyebrow="Travel services"
        title="Travel Insurance"
        description="Optional for domestic trips, required for most of our international packages."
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
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Coverage tiers</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Exact coverage and premium depend on trip cost, duration and traveller age — we share a tailored quote.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {TIERS.map(({ name, features, highlight }, i) => (
                <ScrollReveal key={name} delay={i * 0.06}>
                  <div
                    className={`flex h-full flex-col gap-3 rounded-2xl p-5 shadow-sm ring-1 ${
                      highlight
                        ? "bg-navy text-white ring-navy"
                        : "bg-white text-navy ring-foreground/10"
                    }`}
                  >
                    <p className="font-heading text-base font-bold">{name}</p>
                    <ul className="flex flex-col gap-2 text-sm">
                      {features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className={`mt-0.5 size-4 shrink-0 ${highlight ? "text-brand-orange" : "text-brand-blue-dark"}`} />
                          <span className={highlight ? "text-white/90" : "text-muted-foreground"}>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">What&rsquo;s not covered</h2>
            <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10">
              <ul className="flex flex-col gap-3 text-sm">
                {EXCLUSIONS.map((e) => (
                  <li key={e} className="flex items-start gap-2">
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                    <span className="text-muted-foreground">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ProcessSteps
            eyebrow="If you ever need it"
            title="How to make a claim"
            steps={STEPS.map((s) => ({ icon: <s.icon className="size-6" />, title: s.title, description: s.desc }))}
          />

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Travel insurance FAQs</h2>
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

        <QuotePanel icon={Shield} title="Ask about coverage" subtitle="Reply within the hour">
          <EnquiryForm context="travel-insurance" />
        </QuotePanel>
      </div>
    </div>
  );
}
