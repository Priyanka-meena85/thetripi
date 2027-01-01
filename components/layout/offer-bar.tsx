"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "thetripi-offer-dismissed-2027-01";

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
    <div className="relative bg-navy px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
      <Link href="/upcoming-trips" className="inline-flex items-center gap-1.5 hover:underline">
        ✦ Republic Day departures open — Spiti Valley from ₹17,999, book before seats run out
      </Link>
      <button
        aria-label="Dismiss offer"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 hover:bg-white/10"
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
