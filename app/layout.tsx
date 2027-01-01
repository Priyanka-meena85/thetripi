import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { OfferBar } from "@/components/layout/offer-bar";
import { WhatsAppFloatButton } from "@/components/layout/whatsapp-float-button";
import { TripsyWidget } from "@/components/chutki/chutki-widget";
import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { ScrollProgressBar } from "@/components/layout/scroll-progress-bar";
import { SITE } from "@/lib/constants";

const fontSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fontHeading = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontHeading.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background pb-16 text-foreground sm:pb-0">
        <ScrollProgressBar />
        <OfferBar />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFloatButton />
        <TripsyWidget />
        <MobileBottomBar />
      </body>
    </html>
  );
}
