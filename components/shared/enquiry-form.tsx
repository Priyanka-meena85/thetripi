"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function EnquiryForm({
  context,
  compact = false,
}: {
  context?: string;
  compact?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire to a real lead-capture endpoint (CRM webhook / Apps Script).
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl bg-muted p-6 text-center">
        <CheckCircle2 className="size-8 text-brand-blue-dark" />
        <p className="font-heading font-semibold text-navy">Thanks! We&rsquo;ve got your enquiry.</p>
        <p className="text-sm text-muted-foreground">
          A trip expert will reach out on WhatsApp within the hour.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="@container flex flex-col gap-3">
      {context && <input type="hidden" name="context" value={context} />}
      <div className="grid gap-3 @sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" placeholder="Your name" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">Mobile number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile number"
            required
          />
        </div>
      </div>
      {!compact && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="message">Tell us about your trip</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Destination, approx dates, number of travellers..."
            rows={3}
          />
        </div>
      )}
      <Button type="submit" className="mt-1 h-11 w-full bg-brand-orange text-white hover:bg-brand-orange-dark">
        Request a callback
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        No spam. We&rsquo;ll only contact you about this enquiry.
      </p>
    </form>
  );
}
