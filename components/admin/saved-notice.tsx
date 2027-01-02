"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

/**
 * A short "Saved" confirmation after a form redirects with ?saved=1.
 * After a few seconds the flag is taken out of the address, which hides the notice
 * (Next keeps useSearchParams in step with history.replaceState) and stops a refresh showing it again.
 */
export function SavedNotice() {
  const params = useSearchParams();
  const saved = params.get("saved") === "1";

  useEffect(() => {
    if (!saved) return;
    const t = window.setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.delete("saved");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }, 3500);
    return () => window.clearTimeout(t);
  }, [saved]);

  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed top-3 right-4 z-[60]">
      {saved && (
        <p className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg">
          <CheckCircle2 className="size-4" aria-hidden />
          Saved
        </p>
      )}
    </div>
  );
}
