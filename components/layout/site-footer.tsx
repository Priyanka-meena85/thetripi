import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { SITE, FOOTER_LINKS } from "@/lib/constants";
import { getSettings } from "@/lib/db/settings";
import { getAllPackages } from "@/lib/db/packages";
import { buildDepartures } from "@/lib/data/trips";
import { NewsletterSignup } from "@/components/layout/newsletter-signup";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { NextDepartureLine } from "@/components/layout/next-departure-line";

/** Frosted glass on the dark card: the blurred colour glows behind it show through. */
const GLASS =
  "rounded-2xl border border-white/15 bg-white/[0.07] shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_20px_40px_-24px_rgb(0_0_0/0.5)] backdrop-blur-xl";

export async function SiteFooter() {
  const [settings, packages] = await Promise.all([getSettings(), getAllPackages()]);
  const departures = buildDepartures(packages);
  const year = new Date().getFullYear();
  const contact = {
    name: settings?.siteName || SITE.name,
    phone: settings?.phone || SITE.phoneDisplay,
    email: settings?.email || SITE.email,
    address: settings?.address || SITE.address,
    instagram: settings?.instagram || SITE.instagram,
    facebook: settings?.facebook || SITE.facebook,
  };
  const socials = [
    { href: contact.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: contact.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: SITE.youtube, label: "YouTube", Icon: YoutubeIcon },
  ].filter((s): s is { href: string; label: string; Icon: typeof InstagramIcon } => Boolean(s.href));

  return (
    <footer className="mt-auto px-3 pt-16 pb-24 sm:px-6 sm:pb-8">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-gradient-to-br from-[#163a6b] via-navy to-[#0b1d36] text-white shadow-[0_30px_80px_-40px_rgb(16_41_74/0.7)] ring-1 ring-white/10">
        {/* Colour glows for the glass to catch, and a faint ridge line: the one nod to the mountains. */}
        <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 -z-10 size-96 rounded-full bg-brand-blue/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-20 bottom-10 -z-10 size-80 rounded-full bg-brand-orange/15 blur-3xl" />
        <svg
          aria-hidden
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 w-full text-white/[0.04]"
        >
          <path
            fill="currentColor"
            d="M0 120V78l90-30 70 22 120-52 90 38 80-24 110 44 90-36 120 30 100-50 110 46 80-20 120 34 90-28 80 18 90-12v80Z"
          />
        </svg>

        <div className="px-6 pt-10 pb-6 sm:px-10 sm:pt-12 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12">
            {/* Link columns */}
            <div className="order-2 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:order-1">
              <FooterColumn title="Destinations" links={FOOTER_LINKS.destinations} />
              <FooterColumn title="Company" links={FOOTER_LINKS.company} />
              <FooterColumn title="Services" links={FOOTER_LINKS.services} />
              <FooterColumn title="Support" links={FOOTER_LINKS.support} />
              <div className="col-span-2 sm:col-span-4">
                <NextDepartureLine departures={departures} />
              </div>
            </div>

            {/* Brand card, frosted glass */}
            <div className={`order-1 p-6 lg:order-2 ${GLASS}`}>
              <Image src="/logo.png" alt={SITE.name} width={140} height={55} className="h-8 w-auto brightness-0 invert" />
              <p className="mt-4 text-sm leading-relaxed text-white/75">{SITE.description}</p>

              {(contact.address || contact.phone || contact.email) && (
              <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5 text-sm text-white/80">
                {contact.address && (
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand-blue" aria-hidden />
                    {contact.address}
                  </p>
                )}
                {contact.phone && (
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2.5 hover:text-white">
                    <Phone className="size-4 shrink-0 text-brand-blue" aria-hidden /> {contact.phone}
                  </a>
                )}
                {contact.email && (
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 break-all hover:text-white">
                    <Mail className="size-4 shrink-0 text-brand-blue" aria-hidden /> {contact.email}
                  </a>
                )}
              </div>
              )}

              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-white/65 uppercase">Trip deals in your inbox</p>
                <p className="mt-1 mb-3 text-xs text-white/60">New departures and seasonal offers, once or twice a month.</p>
                <NewsletterSignup />
              </div>
            </div>
          </div>

          <p className={`mt-10 flex items-start gap-2.5 px-4 py-3 text-xs leading-relaxed text-white/70 ${GLASS}`}>
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden />
            <span>
              Pay only through our official payment link or the bank account on our{" "}
              <Link href="/payment-details" className="font-medium text-white underline underline-offset-2">
                Payment Details
              </Link>{" "}
              page. We never ask for full card details over call or WhatsApp.
            </span>
          </p>

          <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/65">
              <span className="font-semibold text-white">
                {contact.name}, {year}.
              </span>
              {FOOTER_LINKS.policies.map((link) => (
                <Link key={link.href} href={link.href} className="inline-flex min-h-8 items-center transition-colors hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
            {socials.length > 0 && (
              <div className="flex items-center gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:outline-none"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <p className="mt-5 text-center text-[11px] text-white/50">
            © {year} {contact.name}. All rights reserved. · GSTIN / CIN: to be updated with the registered business details.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: ReadonlyArray<{ label: string; href: string }> }) {
  return (
    <div>
      <p className="font-heading text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 flex flex-col gap-0.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex min-h-9 items-center gap-1 text-sm text-white/70 transition-colors hover:text-white"
            >
              {link.label}
              <ArrowRight
                aria-hidden
                className="size-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
