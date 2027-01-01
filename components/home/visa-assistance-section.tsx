import Link from "next/link";
import Image from "next/image";
import { FileCheck2, ClipboardCheck, Radar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const STEPS = [
  { icon: ClipboardCheck, title: "Document checklist", description: "A country-specific checklist shared the moment you book an international trip." },
  { icon: FileCheck2, title: "Expert review", description: "Our visa team reviews your application before submission to catch errors early." },
  { icon: Radar, title: "Status tracking", description: "Track your application status until your visa is stamped and ready." },
] as const;

export function VisaAssistanceSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="grid items-center gap-8 rounded-3xl bg-white p-6 ring-1 ring-foreground/10 sm:p-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="For international trips" title="Visa Assistance" />
            <div className="mt-6 flex flex-col gap-5">
              {STEPS.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-blue-dark">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-navy">{title}</p>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/visa-assistance">
              <Button className="mt-6 bg-navy text-white hover:bg-navy-light">Learn more</Button>
            </Link>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <Image
              src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/12-06-05-innsbruck-by-ralfr-164.jpg/1920px-12-06-05-innsbruck-by-ralfr-164.jpg"
              alt="Airport departure terminal"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
