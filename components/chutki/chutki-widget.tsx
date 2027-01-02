"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { TripsyAvatar } from "@/components/chutki/chutki-avatar";
import { TripsyWizard } from "@/components/chutki/chutki-wizard";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { useFooterVisible } from "@/components/shared/use-footer-visible";

export function TripsyWidget() {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [waving, setWaving] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const footerVisible = useFooterVisible();
  // On the home page the hero's search sits where Tripsy floats, so Tripsy waits until the hero is scrolled past.
  const onHome = usePathname() === "/";
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    if (!onHome) return;
    const update = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener("scroll", update, { passive: true });
    const id = requestAnimationFrame(update);
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(id);
    };
  }, [onHome]);
  const hidden = footerVisible || (onHome && !pastHero);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let timeout: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      setWaving(true);
      timeout = setTimeout(() => setWaving(false), 1500);
    }, 9000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      <div
        className={`fixed bottom-24 left-3 z-40 flex flex-col items-start gap-2 transition-opacity duration-300 sm:bottom-6 sm:left-6 ${
          hidden ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence>
          {hovered && !wizardOpen && (
            <m.div
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="relative hidden max-w-[220px] items-center gap-2 rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-xs font-medium text-navy shadow-xl ring-1 ring-foreground/10 sm:flex sm:text-sm"
            >
              Hey! I&rsquo;m Tripsy — want help planning your itinerary?
            </m.div>
          )}
        </AnimatePresence>

        <m.button
          onClick={() => setWizardOpen(true)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Plan a trip with Tripsy"
          className="relative block origin-bottom-left scale-[0.68] sm:scale-100"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-brand-blue/40 [animation-delay:2s] [animation-iteration-count:3] motion-reduce:hidden" />
          <TripsyAvatar size="lg" animated className="relative" />

          <AnimatePresence>
            {waving && (
              <m.span
                initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: [0, 18, -10, 14, 0] }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-white text-base shadow-md ring-1 ring-foreground/10"
                aria-hidden
              >
                👋
              </m.span>
            )}
          </AnimatePresence>
        </m.button>
        <span className="ml-1 rounded-full bg-white/95 px-2 py-0.5 text-xs font-semibold text-navy shadow-sm ring-1 ring-foreground/10">Tripsy</span>
      </div>

      <TripsyWizard open={wizardOpen} onOpenChange={setWizardOpen} />
    </>
  );
}
