"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "thetripi-offer-dismissed-full-on-himachal";

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return sessionStorage.getItem(STORAGE_KEY) === "1";
}

function getServerSnapshot() {
  return false;
}

export function OfferBar() {
  const storedDismissed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [forceDismissed, setForceDismissed] = useState(false);

  if (storedDismissed || forceDismissed) return null;

  return (
    <div className="relative bg-navy py-2 pr-10 pl-4 sm:px-10 text-center text-xs font-medium text-white sm:text-sm">
      {/* Only ever advertise a trip and price the client has actually given us. */}
      <Link href="/packages/full-on-himachal" className="inline-flex items-center gap-1.5 hover:underline">
        ✦ Full on Himachal: Manali, Shimla &amp; Kangra from ₹12,999 per person, leaving from Delhi
      </Link>
      <button
        aria-label="Dismiss offer"
        className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-2 hover:bg-white/10"
        onClick={() => {
          sessionStorage.setItem(STORAGE_KEY, "1");
          setForceDismissed(true);
        }}
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
