"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  Phone,
  MessageCircle,
  Compass,
  Users,
  HeartHandshake,
  Sparkles,
  Info,
  Newspaper,
  UserCircle2,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { AccountMenu } from "@/components/layout/account-menu";
import { NAV_LINKS, SITE, isNavActive } from "@/lib/constants";
import { cn } from "@/lib/utils";

const NAV_ICONS: Record<(typeof NAV_LINKS)[number]["label"], LucideIcon> = {
  Group: Users,
  Personal: HeartHandshake,
  Customised: Sparkles,
  Blogs: Newspaper,
  "About Us": Info,
};

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquireOpen, setEnquireOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Once the page scrolls past the top, the header tightens and gains a shadow. An observer on a
  // 1px marker (not a scroll listener) flips a data attribute; CSS does the rest, no re-render.
  useEffect(() => {
    const marker = sentinelRef.current;
    const header = headerRef.current;
    if (!marker || !header) return;
    const io = new IntersectionObserver(([entry]) => {
      header.dataset.scrolled = entry && !entry.isIntersecting ? "true" : "false";
    });
    io.observe(marker);
    return () => io.disconnect();
  }, []);

  return (
    <>
    <div ref={sentinelRef} aria-hidden className="h-px -mb-px" />
    <header
      ref={headerRef}
      className="group/header sticky top-0 z-40 border-b border-border/70 bg-white/90 backdrop-blur-md transition-shadow duration-300 data-[scrolled=true]:shadow-[0_6px_24px_-12px_rgb(16_41_74/0.25)]"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 transition-[height] duration-300 ease-[var(--ease-out-soft)] group-data-[scrolled=true]/header:h-14 sm:px-6 lg:px-8 motion-reduce:transition-none">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/logo.png"
            alt={SITE.name}
            width={140}
            height={55}
            priority
            className="h-9 w-auto origin-left transition-transform duration-300 ease-[var(--ease-out-soft)] group-data-[scrolled=true]/header:scale-[0.92] motion-reduce:transition-none"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isNavActive(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1 text-sm font-medium text-foreground/80 transition-colors hover:text-navy",
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-orange-ink after:transition-transform hover:after:scale-x-100",
                  active && "font-semibold text-navy after:scale-x-100"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {SITE.phone && (
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="hidden items-center gap-1.5 text-sm font-medium text-navy md:flex"
            >
              <Phone className="size-4" />
              {SITE.phoneDisplay}
            </a>
          )}
          {SITE.whatsapp && (
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center rounded-full bg-[#25D366]/10 p-2 text-[#1fae54] md:flex"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="size-4" />
            </a>
          )}
          <div className="hidden md:flex">
            <AccountMenu />
          </div>

          <Dialog open={enquireOpen} onOpenChange={setEnquireOpen}>
            <Button
              className="hidden bg-brand-orange-ink text-white hover:bg-brand-orange-dark sm:inline-flex"
              onClick={() => setEnquireOpen(true)}
            >
              Enquire Now
            </Button>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Plan your trip</DialogTitle>
                <DialogDescription>
                  Share a few details and our team will call you back.
                </DialogDescription>
              </DialogHeader>
              <EnquiryForm context="header-enquire" />
            </DialogContent>
          </Dialog>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-5" />
            </Button>
            <SheetContent side="right" className="flex flex-col">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav data-lenis-prevent className="flex flex-col gap-1 overflow-y-auto px-4">
                <SheetClose nativeButton={false} render={<Link href="/" />}>
                  <span
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm font-semibold hover:bg-muted",
                      pathname === "/" ? "bg-brand-blue/10 text-navy" : "text-navy"
                    )}
                  >
                    <Compass className="size-4 text-brand-blue-dark" />
                    Home
                  </span>
                </SheetClose>
                {NAV_LINKS.map((link) => {
                  const Icon = NAV_ICONS[link.label];
                  const active = isNavActive(pathname, link.match);
                  return (
                    <SheetClose key={link.href} nativeButton={false} render={<Link href={link.href} />}>
                      <span
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm font-medium hover:bg-muted",
                          active ? "bg-brand-blue/10 font-semibold text-navy" : "text-foreground"
                        )}
                      >
                        <Icon className="size-4 text-brand-blue-dark" />
                        {link.label}
                      </span>
                    </SheetClose>
                  );
                })}
                <Accordion>
                  <AccordionItem value="account">
                    <AccordionTrigger className="px-2 text-sm font-medium text-foreground">
                      <span className="flex items-center gap-2.5">
                        <UserCircle2 className="size-4 text-brand-blue-dark" />
                        My Account
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="flex flex-col gap-0.5 pl-8 [&_a]:no-underline!">
                        {[
                          { label: "Register / Login", href: "/login" },
                          { label: "My Profile", href: "/account#profile" },
                          { label: "My Bookings", href: "/account#bookings" },
                          { label: "My Payments", href: "/account#payments" },
                          { label: "Saved Packages", href: "/account#saved" },
                          { label: "Support Requests", href: "/account#support" },
                        ].map((item) => (
                          <SheetClose key={item.label} nativeButton={false} render={<Link href={item.href} />}>
                            <span className="block rounded-lg px-2 py-2 text-sm text-foreground/80 hover:bg-muted">
                              {item.label}
                            </span>
                          </SheetClose>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </nav>
              {(SITE.phone || SITE.whatsapp) && (
                <div className="mt-auto flex flex-col gap-2 border-t border-border p-4">
                  {SITE.phone && (
                    <a
                      href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                      className="flex items-center gap-2 text-sm font-medium text-navy"
                    >
                      <Phone className="size-4" /> {SITE.phoneDisplay}
                    </a>
                  )}
                  {SITE.whatsapp && (
                    <a
                      href={`https://wa.me/${SITE.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-[#1fae54]"
                    >
                      <MessageCircle className="size-4" /> WhatsApp us
                    </a>
                  )}
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
    </>
  );
}
