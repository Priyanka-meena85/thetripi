import type { Metadata } from "next";
import { ClipboardCheck, FileCheck2, Radar, Globe2, Clock3, ShieldCheck, FileText, Camera, Plane, Building2, Landmark } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { FeatureCard } from "@/components/shared/feature-card";
import { QuotePanel } from "@/components/shared/quote-panel";
import { StatStrip } from "@/components/shared/stat-strip";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { TiltCard } from "@/components/shared/tilt-card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Visa Assistance | TheTripi",
  description: "Document checklists, application review and status tracking for every international package.",
};

const STATS = [
  { icon: Globe2, value: "6", label: "countries supported" },
  { icon: ShieldCheck, value: "100%", label: "applications reviewed" },
  { icon: Clock3, value: "3 wks", label: "recommended lead time" },
  { icon: Radar, value: "24×7", label: "status tracking" },
];

const STEPS = [
  { icon: ClipboardCheck, title: "1. Document checklist", desc: "Shared the moment you book, specific to your destination country." },
  { icon: FileCheck2, title: "2. Expert review", desc: "Our visa team checks your application before submission." },
  { icon: Radar, title: "3. Status tracking", desc: "We track your application until the visa is stamped." },
];

const COUNTRIES = [
  { name: "Thailand", type: "e-Visa", time: "3–5 working days" },
  { name: "Vietnam", type: "e-Visa", time: "3–5 working days" },
  { name: "Indonesia (Bali)", type: "Visa on arrival", time: "Same day" },
  { name: "Malaysia", type: "eNTRI / e-Visa", time: "3–5 working days" },
  { name: "Singapore", type: "e-Visa", time: "3–4 working days" },
  { name: "Nepal", type: "Visa on arrival", time: "Same day" },
];

const CHECKLIST = [
  {
    icon: FileText,
    q: "Passport",
    a: "Valid for 6+ months beyond your travel date, with at least 2 blank pages.",
  },
  {
    icon: Camera,
    q: "Passport-size photographs",
    a: "White background, as per each country's exact specification — we share the spec for your destination.",
  },
  {
    icon: Plane,
    q: "Flight itinerary",
    a: "Your confirmed or provisional return tickets.",
  },
  {
    icon: Building2,
    q: "Accommodation proof",
    a: "Booking confirmation covering your full stay.",
  },
  {
    icon: Landmark,
    q: "Bank statement",
    a: "Last 3–6 months, to show sufficient funds — only where the destination requires it.",
  },
];

const FAQS = [
  {
    q: "Do you guarantee visa approval?",
    a: "No one can guarantee a visa — approval is entirely the embassy or immigration authority's decision. What we guarantee is a complete, error-checked application.",
  },
  {
    q: "How far in advance should I apply?",
    a: "At least 3–4 weeks before departure for e-visa countries, and longer for destinations that require an embassy interview.",
  },
  {
    q: "Is visa assistance free?",
    a: "It's included for travellers on our international packages. Standalone applicants pay a small service fee, shared upfront.",
  },
  {
    q: "What if my visa gets rejected?",
    a: "We help you understand the reason and reapply where possible. Airline and hotel cancellation terms apply separately from the visa fee.",
  },
];

export default function VisaAssistancePage() {
  return (
    <div>
      <PageBanner
        eyebrow="For international trips"
        title="Visa Assistance"
        description="We guide every traveller on our international packages from document checklist to visa stamp."
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="flex flex-col gap-12">
          <StatStrip stats={STATS} />

          <div className="grid gap-5 sm:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <FeatureCard key={title} icon={<Icon className="size-5" />} title={title} description={desc} index={i} />
            ))}
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Countries we currently support</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Processing times are indicative and can change with embassy rules — we confirm the latest requirement when you book.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {COUNTRIES.map(({ name, type, time }, i) => (
                <ScrollReveal key={name} delay={i * 0.05}>
                  <TiltCard className="rounded-2xl">
                    <div className="flex h-full flex-col gap-2 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10">
                      <p className="font-heading text-sm font-semibold text-navy">{name}</p>
                      <span className="w-fit rounded-full bg-brand-blue/10 px-2.5 py-0.5 text-xs font-medium text-brand-blue-dark">
                        {type}
                      </span>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock3 className="size-3.5" /> {time}
                      </p>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Don&rsquo;t see your destination listed? Tell us in the form and we&rsquo;ll confirm support for it.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Document checklist</h2>
            <Accordion className="mt-4 divide-y divide-border rounded-2xl bg-white px-5 shadow-sm ring-1 ring-foreground/10">
              {CHECKLIST.map(({ icon: Icon, q, a }) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger className="text-navy">
                    <span className="flex items-center gap-2">
                      <Icon className="size-4 text-brand-blue-dark" /> {q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">Visa assistance FAQs</h2>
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

        <QuotePanel icon={FileCheck2} title="Ask about visa support" subtitle="Reply within the hour">
          <EnquiryForm context="visa-assistance" />
        </QuotePanel>
      </div>
    </div>
  );
}
