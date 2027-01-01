"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { OfferBar } from "@/components/layout/offer-bar";
import { WhatsAppFloatButton } from "@/components/layout/whatsapp-float-button";
import { TripsyWidget } from "@/components/chutki/chutki-widget";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { ScrollProgressBar } from "@/components/layout/scroll-progress-bar";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <ScrollProgressBar />
      <OfferBar />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFloatButton />
      <TripsyWidget />
      <MobileBottomBar />
    </>
  );
}
