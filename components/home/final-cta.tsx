import { MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { SITE } from "@/lib/constants";

export function FinalCta() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <ScrollReveal>
        <div className="grid gap-8 rounded-3xl bg-brand-blue/10 p-6 sm:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              Not sure where to go?
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
              Tell us your rough dates and budget — a trip expert will call you back with 2-3 options
              within the hour.
            </p>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1fae54] hover:underline"
            >
              <MessageCircle className="size-4" />
              Or just WhatsApp us directly
            </a>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <EnquiryForm context="final-cta" compact />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
