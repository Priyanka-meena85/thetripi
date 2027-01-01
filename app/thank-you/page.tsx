import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export default function ThankYouPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
      <CheckCircle2 className="size-12 text-brand-blue-dark" />
      <h1 className="font-heading text-2xl font-bold text-navy">Thank you!</h1>
      <p className="text-sm text-muted-foreground">
        We&rsquo;ve received your request. A trip expert from {SITE.name} will reach out on WhatsApp or
        call within the hour.
      </p>
      <Link href="/">
        <Button className="mt-3 bg-navy text-white hover:bg-navy-light">Back to homepage</Button>
      </Link>
    </div>
  );
}
