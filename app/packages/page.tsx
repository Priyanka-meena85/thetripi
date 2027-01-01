import { Suspense } from "react";
import type { Metadata } from "next";
import { PackagesClient } from "@/components/packages/packages-client";
import { getAllPackages } from "@/lib/db/packages";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Travel Packages | TheTripi",
  description: "Filter group trips and custom packages by destination, trip type and budget.",
};

export default async function PackagesPage() {
  const packages = await getAllPackages();

  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-muted-foreground">Loading packages...</div>}>
      <PackagesClient packages={packages} />
    </Suspense>
  );
}
