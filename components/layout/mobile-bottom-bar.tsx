"use client";

import { useState } from "react";
import { Phone, MessageCircle, Send } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { SITE } from "@/lib/constants";

export function MobileBottomBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-white pb-[env(safe-area-inset-bottom)] sm:hidden [&>*]:flex-1 [&>*+*]:border-l [&>*+*]:border-border">
        {SITE.phone && (
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-navy"
          >
            <Phone className="size-5" />
            <span className="text-xs font-medium">Call</span>
          </a>
        )}
        {SITE.whatsapp && (
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[#15803d]"
          >
            <MessageCircle className="size-5" />
            <span className="text-xs font-medium">WhatsApp</span>
          </a>
        )}
        <button
          onClick={() => setOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-brand-orange-ink"
        >
          <Send className="size-5" />
          <span className="text-xs font-medium">Enquire</span>
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Plan your trip</DialogTitle>
            <DialogDescription>Share a few details and we&rsquo;ll call you back shortly.</DialogDescription>
          </DialogHeader>
          <EnquiryForm context="mobile-bar-enquire" />
        </DialogContent>
      </Dialog>
    </>
  );
}
