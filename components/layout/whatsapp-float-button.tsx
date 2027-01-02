"use client";

import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/constants";
import { useFooterVisible } from "@/components/shared/use-footer-visible";

export function WhatsAppFloatButton() {
  const footerVisible = useFooterVisible();
  if (!SITE.whatsapp) return null;

  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi! I'd like help planning a trip.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-all duration-300 hover:scale-110 active:scale-95 sm:flex ${
        footerVisible ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40 [animation-iteration-count:3] motion-reduce:hidden" />
      <MessageCircle className="relative size-6 fill-white" />
    </a>
  );
}
