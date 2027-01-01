"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { TripsyAvatar } from "@/components/chutki/chutki-avatar";
import { TripsyWizard } from "@/components/chutki/chutki-wizard";

export function TripsyWidget() {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [teaserVisible, setTeaserVisible] = useState(false);
  const [teaserDismissed, setTeaserDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTeaserVisible(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="fixed bottom-24 left-3 z-40 flex flex-col items-start gap-2 sm:bottom-6 sm:left-6">
        <AnimatePresence>
          {teaserVisible && !teaserDismissed && !wizardOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative hidden items-center gap-2 rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-xs font-medium text-navy shadow-xl ring-1 ring-foreground/10 sm:flex sm:max-w-[240px] sm:text-sm"
            >
              <button
                onClick={() => setTeaserDismissed(true)}
                aria-label="Dismiss"
                className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-white text-muted-foreground shadow ring-1 ring-foreground/10 hover:text-foreground"
              >
                <X className="size-3" />
              </button>
              Hey! I&rsquo;m Tripsy — want help planning your itinerary?
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => {
            setWizardOpen(true);
            setTeaserDismissed(true);
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Plan a trip with Tripsy"
          className="relative block origin-bottom-left scale-[0.68] sm:scale-100"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-brand-blue/40" />
          <TripsyAvatar size="lg" className="relative" />
        </motion.button>
        <span className="pl-1 text-[11px] font-semibold text-navy/70">Tripsy</span>
      </div>

      <TripsyWizard open={wizardOpen} onOpenChange={setWizardOpen} />
    </>
  );
}
