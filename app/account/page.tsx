import type { Metadata } from "next";
import Link from "next/link";
import { UserCircle2, PackageCheck, CreditCard, Heart, LifeBuoy } from "lucide-react";
import { PageBanner } from "@/components/shared/page-banner";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Account",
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

export default function AccountPage() {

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
          <p className="text-sm text-muted-foreground">Your trip bookings will show here once online booking goes live. Coming soon.</p>
        </SectionCard>

        <SectionCard id="payments" icon={CreditCard} title="My Payments" delay={0.1}>
          <p className="text-sm text-muted-foreground">Payment receipts will show here once online payments go live. Coming soon.</p>
        </SectionCard>

        <SectionCard id="saved" icon={Heart} title="Saved Packages" delay={0.15}>
          <p className="text-sm text-muted-foreground">Trips you save will show here. Coming soon.</p>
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
