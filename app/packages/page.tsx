import { Suspense } from "react";
import type { Metadata } from "next";
import { PackagesClient } from "@/components/packages/packages-client";

export const metadata: Metadata = {
  title: "All Travel Packages | TheTripi",
  description: "Filter group trips and custom packages by destination, trip type and budget.",
};

export default function PackagesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-muted-foreground">Loading packages...</div>}>
      <PackagesClient />
    </Suspense>
  );
}
