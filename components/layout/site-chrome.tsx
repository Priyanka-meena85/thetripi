"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { OfferBar } from "@/components/layout/offer-bar";
import { WhatsAppFloatButton } from "@/components/layout/whatsapp-float-button";
import { TripsyWidget } from "@/components/chutki/chutki-widget";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { ScrollProgressBar } from "@/components/layout/scroll-progress-bar";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

export function SiteChrome({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <SmoothScroll />
      <ScrollProgressBar />
      <OfferBar />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      {footer}
      <WhatsAppFloatButton />
      <TripsyWidget />
      <MobileBottomBar />
    </>
  );
}
