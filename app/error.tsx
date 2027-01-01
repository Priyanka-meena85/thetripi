"use client";

import { useEffect } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
      <TriangleAlert className="size-12 text-brand-orange" />
      <h1 className="font-heading text-2xl font-bold text-navy">Something went wrong</h1>
      <p className="text-sm text-muted-foreground">
        That&rsquo;s on us. Try again, or head back to the homepage.
      </p>
      <div className="mt-2 flex gap-3">
        <Button onClick={reset} className="bg-navy text-white hover:bg-navy-light">
          Try again
        </Button>
        <Link href="/">
          <Button variant="outline">Back to homepage</Button>
        </Link>
      </div>
    </div>
  );
}
