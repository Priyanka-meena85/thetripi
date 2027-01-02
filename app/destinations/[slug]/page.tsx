import type { Metadata } from "next";
import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { CalendarRange } from "lucide-react";
import { getDestinationBySlug } from "@/lib/db/destinations";
import { getPackagesByDestination } from "@/lib/db/packages";
import { getAllFaqs } from "@/lib/db/faqs";
import { TripCard } from "@/components/shared/trip-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) return { title: "Destination" };
  return {
    title: `${destination.name} Packages & Travel Guide`,
    description: destination.tagline,
  };
}

export default async function DestinationPage({
  params,
}: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  const faqs = await getAllFaqs();

  if (!destination) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center gap-3 px-4 text-center">
        <h1 className="font-heading text-2xl font-bold text-navy">Destination coming soon</h1>
        <p className="text-sm text-muted-foreground">
          We&rsquo;re still building this page out — meanwhile, browse all our packages or tell us
          what you&rsquo;re looking for.
        </p>
        <div className="mt-2 flex gap-3">
          <Link href="/packages">
            <Button variant="outline">Browse packages</Button>
          </Link>
          <Link href="/customize-trip">
            <Button className="bg-brand-orange-ink text-white hover:bg-brand-orange-dark">Customise a trip</Button>
          </Link>
        </div>
      </div>
    );
  }

  const packages = await getPackagesByDestination(destination.slug);

  return (
    <div>
      <div className="relative h-[42vh] min-h-[320px] w-full overflow-hidden">
        <TripImage src={destination.image} alt={destination.name} fallbackSlug={destination.slug} slideshow fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-brand-blue uppercase">
            {destination.region === "india" ? "India" : "International"}
          </p>
          <h1 className="font-heading text-3xl font-bold text-white sm:text-5xl">{destination.name}</h1>
          <p className="mt-2 max-w-xl text-sm text-white/80 sm:text-base">{destination.tagline}</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div>
            <ScrollReveal>
              <h2 className="font-heading text-xl font-bold text-navy">Overview</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {destination.overview}
              </p>
            </ScrollReveal>

            {packages.length > 0 && (
              <ScrollReveal className="mt-10">
                <SectionHeading title={`Packages for ${destination.name}`} className="mb-5" />
                <div className="grid gap-4 sm:grid-cols-2">
                  {packages.map((pkg) => (
                    <TripCard key={pkg.slug} pkg={pkg} />
                  ))}
                </div>
              </ScrollReveal>
            )}

            <ScrollReveal className="mt-10">
              <SectionHeading title="Frequently asked questions" className="mb-4" />
              <Accordion className="divide-y divide-border rounded-2xl bg-white px-5 shadow-sm ring-1 ring-foreground/10">
                {faqs.slice(0, 4).map((faq, i) => (
                  <AccordionItem key={faq.question} value={`d-faq-${i}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollReveal>
          </div>

          <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10 lg:sticky lg:top-24">
            <div className="flex items-center gap-2 text-sm font-semibold text-navy">
              <CalendarRange className="size-4" /> Best time to visit
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{destination.bestTimeToVisit ?? "Coming soon"}</p>
            <Link href="/customize-trip" className="mt-4 block">
              <Button className="w-full bg-brand-orange-ink text-white hover:bg-brand-orange-dark">
                Customise a trip here
              </Button>
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
