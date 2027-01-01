import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { UserCircle2, PackageCheck, CreditCard, Heart, LifeBuoy } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Button } from "@/components/ui/button";
import { getAllPackages } from "@/lib/db/packages";
import { formatPrice, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Account | TheTripi",
  description: "Manage your profile, bookings, payments, saved packages and support requests.",
};

function SectionCard({
  id,
  icon: Icon,
  title,
  children,
  delay = 0,
}: {
  id: string;
  icon: typeof UserCircle2;
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <ScrollReveal delay={delay}>
      <section id={id} className="scroll-mt-24 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-foreground/10">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue-dark">
            <Icon className="size-4.5" />
          </span>
          <h2 className="font-heading text-lg font-semibold text-navy">{title}</h2>
        </div>
        {children}
      </section>
    </ScrollReveal>
  );
}

export default async function AccountPage() {
  const packages = await getAllPackages();

  const MOCK_BOOKINGS = [
    packages[0] && { pkg: packages[0], status: "Upcoming", date: "2027-01-16" },
    packages[4] && { pkg: packages[4], status: "Completed", date: "2026-11-02" },
  ].filter(Boolean) as { pkg: (typeof packages)[number]; status: string; date: string }[];

  const MOCK_PAYMENTS = [
    packages[0] && { label: "Booking deposit — " + packages[0].title, amount: 5000, date: "2026-12-10", status: "Paid" },
    packages[4] && { label: "Balance payment — " + packages[4].title, amount: 4999, date: "2026-10-20", status: "Paid" },
  ].filter(Boolean) as { label: string; amount: number; date: string; status: string }[];

  const SAVED_SLUGS = [packages[2]?.slug, packages[9]?.slug].filter(Boolean) as string[];

  return (
    <div>
      <PageBanner
        eyebrow="Your account"
        title="My Account"
        description="This is a preview of the customer account area — sign in to see your real bookings once login is fully wired up."
      />

      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <SectionCard id="profile" icon={UserCircle2} title="My Profile">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">Name</p>
              <p className="text-sm font-medium text-navy">Demo Traveller</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Mobile number</p>
              <p className="text-sm font-medium text-navy">+91 98xxx xxx10</p>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Profile editing will be available once account login is connected to a real backend.
          </p>
        </SectionCard>

        <SectionCard id="bookings" icon={PackageCheck} title="My Bookings" delay={0.05}>
          <div className="flex flex-col gap-3">
            {MOCK_BOOKINGS.map(({ pkg, status, date }) => (
              <div
                key={pkg.slug}
                className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-brand-blue/40"
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                  <Image src={pkg.image} alt={pkg.title} fill className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy">{pkg.title}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(date)}</p>
                </div>
                <span
                  className={
                    "shrink-0 rounded-full px-2 py-0.5 text-xs font-medium " +
                    (status === "Upcoming" ? "bg-brand-blue/15 text-brand-blue-dark" : "bg-muted text-muted-foreground")
                  }
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard id="payments" icon={CreditCard} title="My Payments" delay={0.1}>
          <div className="flex flex-col divide-y divide-border">
            {MOCK_PAYMENTS.map((p) => (
              <div key={p.label} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-medium text-navy">{p.label}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(p.date)}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-navy">{formatPrice(p.amount)}</p>
                  <p className="text-xs text-emerald-600">{p.status}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard id="saved" icon={Heart} title="Saved Packages" delay={0.15}>
          <div className="grid gap-3 sm:grid-cols-2">
            {SAVED_SLUGS.map((slug) => {
              const pkg = packages.find((p) => p.slug === slug);
              if (!pkg) return null;
              return (
                <Link
                  key={slug}
                  href={`/packages/${slug}`}
                  className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:border-brand-blue/50 hover:bg-brand-blue/5"
                >
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                    <Image src={pkg.image} alt={pkg.title} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-navy">{pkg.title}</p>
                    <p className="text-xs text-muted-foreground">{formatPrice(pkg.price)} /person</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard id="support" icon={LifeBuoy} title="Support Requests" delay={0.2}>
          <p className="mb-4 text-sm text-muted-foreground">
            You have no open support requests. Need help with a booking?
          </p>
          <Link href="/contact">
            <Button className="bg-brand-orange-ink text-white hover:bg-brand-orange-dark">Raise a request</Button>
          </Link>
        </SectionCard>
      </div>
    </div>
  );
}
