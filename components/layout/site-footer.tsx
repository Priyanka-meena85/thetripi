import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone, ShieldAlert } from "lucide-react";
import { SITE, FOOTER_LINKS } from "@/lib/constants";
import { getSettings } from "@/lib/db/settings";
import { NewsletterSignup } from "@/components/layout/newsletter-signup";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";

export async function SiteFooter() {
  const settings = await getSettings();
  const contact = {
    name: settings?.siteName || SITE.name,
    phone: settings?.phone || SITE.phoneDisplay,
    email: settings?.email || SITE.email,
    address: settings?.address || SITE.address,
    instagram: settings?.instagram || SITE.instagram,
    facebook: settings?.facebook || SITE.facebook,
  };

  return (
    <footer className="mt-auto bg-navy pb-24 text-white sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 rounded-2xl bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-sm font-semibold text-white">Get trip deals in your inbox</p>
            <p className="text-xs text-white/60">Seasonal offers and new departures, once or twice a month.</p>
          </div>
          <NewsletterSignup />
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Image
              src="/logo.png"
              alt={SITE.name}
              width={140}
              height={55}
              className="h-9 w-auto brightness-0 invert"
            />
            <p className="mt-3 max-w-xs text-sm text-white/70">{SITE.description}</p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={contact.instagram}
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={contact.facebook}
                aria-label="Facebook"
                className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href={SITE.youtube}
                aria-label="YouTube"
                className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <YoutubeIcon className="size-4" />
              </a>
            </div>
          </div>

          <FooterColumn title="Destinations" links={FOOTER_LINKS.destinations} />
          <FooterColumn title="Company" links={FOOTER_LINKS.company} />
          <FooterColumn title="Services" links={FOOTER_LINKS.services} />
          <FooterColumn title="Support" links={FOOTER_LINKS.support} />
        </div>

        <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 text-sm text-white/70 sm:grid-cols-3">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            {contact.address}
          </div>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
            <Phone className="size-4" /> {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-white">
            <Mail className="size-4" /> {contact.email}
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-start gap-2 rounded-xl bg-white/5 p-4 text-xs text-white/70">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-brand-orange" />
          Always verify booking confirmations and pay only through our official payment link or bank account
          listed on our <Link href="/payment-details" className="underline">Payment Details</Link> page. We never ask for full card
          details over call or WhatsApp.
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {contact.name}. All rights reserved.
            <span className="block sm:inline sm:before:mx-2 sm:before:content-['·']">
              GSTIN / CIN: to be updated with the client&rsquo;s registered business details.
            </span>
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {FOOTER_LINKS.policies.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <p className="font-heading text-sm font-semibold text-white">{title}</p>
      <ul className="mt-3 flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-white/70 hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
