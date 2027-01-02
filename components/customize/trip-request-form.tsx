"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Mountain, HeartHandshake, UsersRound, Users, CalendarClock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SectionHeading } from "@/components/shared/section-heading";
import { useReducedMotion } from "@/components/shared/use-reduced-motion";
import { cn } from "@/lib/utils";
import { createLeadPublic } from "@/lib/actions/leads";

const INTERESTS = [
  { label: "Honeymoon", icon: HeartHandshake },
  { label: "Family", icon: UsersRound },
  { label: "Trek / Adventure", icon: Mountain },
  { label: "Group of friends", icon: Users },
  { label: "Weekend getaway", icon: CalendarClock },
] as const;

export type TripRequestKind = "custom" | "personal";

const COPY: Record<TripRequestKind, { badge: string; title: string; description: string }> = {
  custom: {
    badge: "Built around you",
    title: "Customise Your Trip",
    description: "Three quick steps: tell us the place, dates and budget, and we'll plan the trip around you.",
  },
  personal: {
    badge: "Just your people",
    title: "Plan a Personal Trip",
    description: "A private trip for you, your partner, family or friends, on the dates you choose.",
  },
};

const STEPS = ["Interest", "Trip details", "Your details"];

export function TripRequestForm({ kind }: { kind: TripRequestKind }) {
  const copy = COPY[kind];
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [interest, setInterest] = useState<string | null>(null);
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [budget, setBudget] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  async function handleFinalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const messageParts = [
      kind === "personal" && "Type: Personal trip",
      `Interest: ${interest ?? "Not specified"}`,
      destination && `Destination: ${destination}`,
      dates && `Dates: ${dates}`,
      `Travellers: ${travelers}`,
      budget && `Budget: ${budget}`,
    ].filter(Boolean);

    try {
      await createLeadPublic({
        name: String(formData.get("name") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        email: String(formData.get("email") ?? "") || undefined,
        message: messageParts.join(" · "),
        source: "customize-trip",
        website: String(formData.get("website") ?? ""),
      });
      setDone(true);
    } catch {
      setError("Something went wrong submitting your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-3 px-4 text-center">
        <motion.div
          initial={{ scale: prefersReducedMotion ? 1 : 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: "easeOut" }}
        >
          <CheckCircle2 className="size-14 text-emerald-500" />
        </motion.div>
        <h1 className="font-heading text-2xl font-bold text-navy">Got it — we&rsquo;re on it!</h1>
        <p className="text-sm text-muted-foreground">
          We&rsquo;ve got your {interest ? `${interest.toLowerCase()} ` : ""}trip request
          {destination ? ` for ${destination}` : ""}. Our team will call you back.
        </p>
        <Link href="/">
          <Button className="mt-3 bg-navy text-white hover:bg-navy-light">Back to homepage</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-16 -left-16 -z-10 size-72 rounded-full bg-brand-blue/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-40 -right-16 -z-10 size-72 rounded-full bg-brand-orange/10 blur-3xl" />

      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange/15 px-3 py-1 text-xs font-semibold text-brand-orange">
            <Sparkles className="size-3.5" />
            {copy.badge}
          </span>
          <SectionHeading
            title={copy.title}
            as="h1"
            description={copy.description}
            align="center"
            className="mt-3"
          />
        </div>

        <div className="mb-8 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 items-center gap-2">
              <motion.div
                animate={{ scale: i === step ? 1.1 : 1 }}
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors duration-300",
                  i <= step ? "bg-brand-orange-ink text-white shadow-md shadow-brand-orange/30" : "bg-muted text-muted-foreground"
                )}
              >
                {i < step ? <CheckCircle2 className="size-4" /> : i + 1}
              </motion.div>
              <span className={cn("text-xs font-medium whitespace-nowrap", i <= step ? "text-navy" : "text-muted-foreground")}>
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="h-full bg-brand-orange-ink"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: i < step ? 1 : 0 }}
                    style={{ transformOrigin: "left" }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: "easeOut" }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-foreground/10">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -16 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
              >
                <h2 className="font-heading text-lg font-semibold text-navy">What&rsquo;s this trip for?</h2>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {INTERESTS.map(({ label, icon: Icon }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setInterest(label)}
                      className={cn(
                        "group flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all duration-200",
                        interest === label
                          ? "border-brand-blue bg-brand-blue/10 shadow-sm"
                          : "border-border hover:border-brand-blue/50 hover:bg-brand-blue/5"
                      )}
                    >
                      <Icon className="size-5 text-brand-blue-dark transition-transform duration-300 group-hover:scale-110" />
                      <span className="text-xs font-semibold text-navy">{label}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-5 flex flex-col gap-1.5">
                  <Label htmlFor="destination">Destination (optional)</Label>
                  <Input
                    id="destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Bali, Himachal, not sure yet"
                  />
                </div>
                <Button
                  className="mt-6 h-11 w-full bg-brand-orange-ink text-white hover:bg-brand-orange-dark disabled:opacity-50"
                  disabled={!interest}
                  onClick={() => setStep(1)}
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -16 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
              >
                <h2 className="font-heading text-lg font-semibold text-navy">Dates, travellers & budget</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="dates">Approx. travel dates</Label>
                    <Input id="dates" value={dates} onChange={(e) => setDates(e.target.value)} placeholder="e.g. Last week of March" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="travelers">Number of travellers</Label>
                    <Input
                      id="travelers"
                      type="number"
                      min={1}
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <Label>Budget per person</Label>
                    <Select value={budget} onValueChange={(v) => setBudget(v ?? "")}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-15k">Under ₹15,000</SelectItem>
                        <SelectItem value="15k-30k">₹15,000 – ₹30,000</SelectItem>
                        <SelectItem value="30k-50k">₹30,000 – ₹50,000</SelectItem>
                        <SelectItem value="50k-plus">₹50,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <Button variant="outline" className="h-11 flex-1" onClick={() => setStep(0)}>
                    Back
                  </Button>
                  <Button className="h-11 flex-1 bg-brand-orange-ink text-white hover:bg-brand-orange-dark" onClick={() => setStep(2)}>
                    Continue
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.form
                key="step-2"
                initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: prefersReducedMotion ? 0 : -16 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                onSubmit={handleFinalSubmit}
                className="relative"
              >
                {/* Spam trap: hidden from people, filled in by bots. */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
                <h2 className="font-heading text-lg font-semibold text-navy">Where should we reach you?</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="name">Full name</Label>
                    <Input id="name" name="name" required placeholder="Your name" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="phone">Mobile number</Label>
                    <Input id="phone" name="phone" type="tel" inputMode="numeric" required placeholder="10-digit mobile number" />
                  </div>
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <Label htmlFor="email">Email (optional)</Label>
                    <Input id="email" name="email" type="email" placeholder="you@example.com" />
                  </div>
                </div>
                {error && <p className="mt-3 text-center text-xs font-medium text-destructive">{error}</p>}
                <div className="mt-6 flex gap-3">
                  <Button type="button" variant="outline" className="h-11 flex-1" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-11 flex-1 bg-brand-orange-ink text-white hover:bg-brand-orange-dark disabled:opacity-60"
                  >
                    {submitting ? "Submitting…" : "Submit request"}
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
