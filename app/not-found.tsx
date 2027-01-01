import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
      <Compass className="size-12 text-brand-blue-dark" />
      <h1 className="font-heading text-3xl font-bold text-navy">404</h1>
      <p className="text-sm text-muted-foreground">
        Looks like this page wandered off the map. Let&rsquo;s get you back on the trail.
      </p>
      <div className="mt-2 flex gap-3">
        <Link href="/">
          <Button className="bg-navy text-white hover:bg-navy-light">Back to homepage</Button>
        </Link>
        <Link href="/packages">
          <Button variant="outline">Browse packages</Button>
        </Link>
      </div>
    </div>
  );
}
