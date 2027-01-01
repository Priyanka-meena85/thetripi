import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { UserCircle2, PackageCheck, CreditCard, Heart, LifeBuoy } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { packages } from "@/lib/data/packages";
import { formatPrice, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "My Account | TheTripi",
  description: "Manage your profile, bookings, payments, saved packages and support requests.",
};

const MOCK_BOOKINGS = [
  { pkg: packages[0], status: "Upcoming", date: "2027-01-16" },
  { pkg: packages[4], status: "Completed", date: "2026-11-02" },
];

const MOCK_PAYMENTS = [
  { label: "Booking deposit — " + packages[0].title, amount: 5000, date: "2026-12-10", status: "Paid" },
  { label: "Balance payment — " + packages[4].title, amount: 4999, date: "2026-10-20", status: "Paid" },
];

const SAVED_SLUGS = [packages[2].slug, packages[9].slug];

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Your account"
        title="My Account"
        description="This is a preview of the customer account area — sign in to see your real bookings once login is fully wired up."
        className="mb-10"
      />

      <section id="profile" className="mb-10 scroll-mt-24 rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
        <div className="mb-4 flex items-center gap-2">
          <UserCircle2 className="size-5 text-brand-blue-dark" />
          <h2 className="font-heading text-lg font-semibold text-navy">My Profile</h2>
        </div>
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
      </section>

      <section id="bookings" className="mb-10 scroll-mt-24 rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
        <div className="mb-4 flex items-center gap-2">
          <PackageCheck className="size-5 text-brand-blue-dark" />
          <h2 className="font-heading text-lg font-semibold text-navy">My Bookings</h2>
        </div>
        <div className="flex flex-col gap-3">
          {MOCK_BOOKINGS.map(({ pkg, status, date }) => (
            <div key={pkg.slug} className="flex items-center gap-3 rounded-xl border border-border p-3">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                <Image src={pkg.image} alt={pkg.title} fill className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-navy">{pkg.title}</p>
                <p className="text-xs text-muted-foreground">{formatDate(date)}</p>
              </div>
              <span
                className={
                  "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium " +
                  (status === "Upcoming" ? "bg-brand-blue/15 text-brand-blue-dark" : "bg-muted text-muted-foreground")
                }
              >
                {status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="payments" className="mb-10 scroll-mt-24 rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
        <div className="mb-4 flex items-center gap-2">
          <CreditCard className="size-5 text-brand-blue-dark" />
          <h2 className="font-heading text-lg font-semibold text-navy">My Payments</h2>
        </div>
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
      </section>

      <section id="saved" className="mb-10 scroll-mt-24 rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
        <div className="mb-4 flex items-center gap-2">
          <Heart className="size-5 text-brand-blue-dark" />
          <h2 className="font-heading text-lg font-semibold text-navy">Saved Packages</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {SAVED_SLUGS.map((slug) => {
            const pkg = packages.find((p) => p.slug === slug);
            if (!pkg) return null;
            return (
              <Link
                key={slug}
                href={`/packages/${slug}`}
                className="flex items-center gap-3 rounded-xl border border-border p-3 hover:border-brand-blue/50"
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
      </section>

      <section id="support" className="scroll-mt-24 rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
        <div className="mb-4 flex items-center gap-2">
          <LifeBuoy className="size-5 text-brand-blue-dark" />
          <h2 className="font-heading text-lg font-semibold text-navy">Support Requests</h2>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">
          You have no open support requests. Need help with a booking?
        </p>
        <Link href="/contact">
          <Button className="bg-brand-orange text-white hover:bg-brand-orange-dark">Raise a request</Button>
        </Link>
      </section>
    </div>
  );
}
