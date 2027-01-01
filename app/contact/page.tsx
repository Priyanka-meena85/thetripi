import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | TheTripi",
  description: "Get in touch with TheTripi for trip planning, existing bookings or general questions.",
};

export default function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="We're here to help"
        title="Contact Us"
        description="Questions about a trip, an existing booking, or just want to say hi — reach us any way that's easiest."
        className="mb-10"
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <ContactCard icon={Phone} label="Call us" value={SITE.phoneDisplay} href={`tel:${SITE.phone.replace(/\s/g, "")}`} />
            <ContactCard icon={MessageCircle} label="WhatsApp" value="Chat with us" href={`https://wa.me/${SITE.whatsapp}`} />
            <ContactCard icon={Mail} label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
            <ContactCard icon={Clock} label="Support hours" value="24×7 for travellers on trip" />
          </div>
          <div className="flex items-start gap-2 rounded-2xl bg-white p-5 text-sm text-muted-foreground ring-1 ring-foreground/10">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand-blue-dark" />
            {SITE.address}
          </div>
          <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-foreground/10">
            <iframe src={mapSrc} className="h-full w-full border-0" loading="lazy" title="Office location" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
          <h2 className="font-heading text-lg font-semibold text-navy">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">We usually reply within the hour during business hours.</p>
          <div className="mt-5">
            <EnquiryForm context="contact-page" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex flex-col gap-2 rounded-2xl bg-white p-5 ring-1 ring-foreground/10 transition-colors hover:ring-brand-blue">
      <span className="flex size-9 items-center justify-center rounded-lg bg-brand-blue/15 text-brand-blue-dark">
        <Icon className="size-4.5" />
      </span>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-heading text-sm font-semibold text-navy">{value}</p>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}
