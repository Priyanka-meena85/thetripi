"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { createLeadPublic } from "@/lib/actions/leads";

function extractPackageSlug(context?: string) {
  if (!context) return undefined;
  if (context.startsWith("package-")) return context.slice("package-".length);
  if (context.startsWith("book-now-")) return context.slice("book-now-".length);
  return undefined;
}

export function EnquiryForm({
  context,
  compact = false,
}: {
  context?: string;
  compact?: boolean;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    try {
      await createLeadPublic({
        name: String(formData.get("name") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        message: String(formData.get("message") ?? "") || undefined,
        source: context ?? "unknown",
        packageSlug: extractPackageSlug(context),
        website: String(formData.get("website") ?? ""),
      });
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or reach us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl bg-muted p-6 text-center">
        <CheckCircle2 className="size-8 text-brand-blue-dark" />
        <p className="font-heading font-semibold text-navy">Thanks! We&rsquo;ve got your enquiry.</p>
        <p className="text-sm text-muted-foreground">
          Our team will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="@container relative flex flex-col gap-3">
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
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
      {error && <p className="text-center text-xs font-medium text-destructive">{error}</p>}
      <Button
        type="submit"
        disabled={submitting}
        className="mt-1 h-11 w-full bg-brand-orange-ink text-white hover:bg-brand-orange-dark disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Request a callback"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        No spam. We&rsquo;ll only contact you about this enquiry.
      </p>
    </form>
  );
}
