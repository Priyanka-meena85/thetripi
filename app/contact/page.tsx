import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { PageBanner } from "@/components/shared/page-banner";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { FeatureCard } from "@/components/shared/feature-card";
import { SITE } from "@/lib/constants";
import { ComingSoon } from "@/components/shared/coming-soon";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with TheTripi for trip planning, existing bookings or general questions.",
};

export default function ContactPage() {
  const mapSrc = SITE.address
    ? `https://maps.google.com/maps?q=${encodeURIComponent(SITE.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`
    : null;
  const hasDirectContact = Boolean(SITE.phone || SITE.whatsapp || SITE.email);

  return (
    <div>
      <PageBanner
        eyebrow="We're here to help"
        title="Contact Us"
        description="Questions about a trip or an existing booking? Send us a message."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <ScrollReveal className="flex flex-col gap-6">
            {hasDirectContact ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {SITE.phone && (
                  <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="block">
                    <FeatureCard index={0} icon={<Phone className="size-5" />} title="Call us" description={SITE.phoneDisplay ?? SITE.phone} />
                  </a>
                )}
                {SITE.whatsapp && (
                  <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block">
                    <FeatureCard index={1} icon={<MessageCircle className="size-5" />} title="WhatsApp" description="Chat with us" />
                  </a>
                )}
                {SITE.email && (
                  <a href={`mailto:${SITE.email}`} className="block">
                    <FeatureCard index={2} icon={<Mail className="size-5" />} title="Email" description={SITE.email} />
                  </a>
                )}
              </div>
            ) : (
              <ComingSoon
                title="Phone, WhatsApp and email coming soon"
                description="Until then, send us a message with the form and our team will get back to you."
              />
            )}
            {SITE.address && (
              <div className="flex items-start gap-2 rounded-2xl bg-white p-5 text-sm text-muted-foreground shadow-sm ring-1 ring-foreground/10">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-blue-dark" />
                {SITE.address}
              </div>
            )}
            {mapSrc && (
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-foreground/10">
                <iframe src={mapSrc} className="h-full w-full border-0" loading="lazy" title="Office location" />
              </div>
            )}
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-foreground/10">
            <h2 className="font-heading text-lg font-semibold text-navy">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">Our team will get back to you.</p>
            <div className="mt-5">
              <EnquiryForm context="contact-page" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
