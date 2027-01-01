"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { subscribeToNewsletter } from "@/lib/actions/newsletter";

export function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    if (typeof email !== "string") return;

    setPending(true);
    setError(null);
    try {
      await subscribeToNewsletter({ email });
      setSubmitted(true);
    } catch {
      setError("Enter a valid email address.");
    } finally {
      setPending(false);
    }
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
    <div>
      <form onSubmit={handleSubmit} className="flex max-w-sm gap-2">
        <Input
          name="email"
          type="email"
          required
          placeholder="Your email address"
          className="h-10 border-white/20 bg-white/10 text-white placeholder:text-white/50"
        />
        <Button
          type="submit"
          disabled={pending}
          className="h-10 shrink-0 bg-brand-orange-ink text-white hover:bg-brand-orange-dark"
        >
          {pending ? "Subscribing…" : "Subscribe"}
        </Button>
      </form>
      {error && <p className="mt-1.5 text-xs text-red-300">{error}</p>}
    </div>
  );
}
