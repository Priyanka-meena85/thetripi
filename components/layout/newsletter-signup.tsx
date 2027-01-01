"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire to a real newsletter provider (Mailchimp / Apps Script) once available.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="flex items-center gap-1.5 text-sm text-white/80">
        <CheckCircle2 className="size-4 text-brand-blue" />
        You&rsquo;re subscribed — watch your inbox for deals.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-sm gap-2">
      <Input
        type="email"
        required
        placeholder="Your email address"
        className="h-10 border-white/20 bg-white/10 text-white placeholder:text-white/50"
      />
      <Button type="submit" className="h-10 shrink-0 bg-brand-orange text-white hover:bg-brand-orange-dark">
        Subscribe
      </Button>
    </form>
  );
}
