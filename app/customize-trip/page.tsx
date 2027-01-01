"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Mountain, HeartHandshake, UsersRound, Users, CalendarClock, Globe2, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const INTERESTS = [
  { label: "Honeymoon", icon: HeartHandshake },
  { label: "Family", icon: UsersRound },
  { label: "Trek / Adventure", icon: Mountain },
  { label: "Group of friends", icon: Users },
  { label: "Weekend getaway", icon: CalendarClock },
  { label: "International", icon: Globe2 },
  { label: "Corporate offsite", icon: Briefcase },
] as const;

const STEPS = ["Interest", "Trip details", "Your details"];

export default function CustomizeTripPage() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [interest, setInterest] = useState<string | null>(null);
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [budget, setBudget] = useState("");

  function handleFinalSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send this lead to a real CRM / Apps Script endpoint.
    setDone(true);
  }

  if (done) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-3 px-4 text-center">
        <CheckCircle2 className="size-12 text-brand-blue-dark" />
        <h1 className="font-heading text-2xl font-bold text-navy">Got it — we&rsquo;re on it!</h1>
        <p className="text-sm text-muted-foreground">
          A trip expert will put together a custom {interest?.toLowerCase()} itinerary
          {destination ? ` for ${destination}` : ""} and call you within a day.
        </p>
        <Link href="/">
          <Button className="mt-3 bg-navy text-white hover:bg-navy-light">Back to homepage</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <SectionHeading
        eyebrow="Built around you"
        title="Customise Your Trip"
        description="Three quick steps — we'll build a private itinerary and quote it within a day."
        className="mb-8"
      />

      <div className="mb-8 flex items-center gap-2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                i <= step ? "bg-brand-orange text-white" : "bg-muted text-muted-foreground"
              )}
            >
              {i + 1}
            </div>
            <span className={cn("text-xs font-medium whitespace-nowrap", i <= step ? "text-navy" : "text-muted-foreground")}>
              {label}
            </span>
            {i < STEPS.length - 1 && <div className="h-px flex-1 bg-border" />}
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white p-6 ring-1 ring-foreground/10">
        {step === 0 && (
          <div>
            <h2 className="font-heading text-lg font-semibold text-navy">What&rsquo;s this trip for?</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {INTERESTS.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setInterest(label)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-colors",
                    interest === label
                      ? "border-brand-blue bg-brand-blue/10"
                      : "border-border hover:border-brand-blue/50"
                  )}
                >
                  <Icon className="size-5 text-brand-blue-dark" />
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
              className="mt-6 h-11 w-full bg-brand-orange text-white hover:bg-brand-orange-dark disabled:opacity-50"
              disabled={!interest}
              onClick={() => setStep(1)}
            >
              Continue
            </Button>
          </div>
        )}

        {step === 1 && (
          <div>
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
              <Button className="h-11 flex-1 bg-brand-orange text-white hover:bg-brand-orange-dark" onClick={() => setStep(2)}>
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleFinalSubmit}>
            <h2 className="font-heading text-lg font-semibold text-navy">Where should we reach you?</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" required placeholder="Your name" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone">Mobile number</Label>
                <Input id="phone" type="tel" inputMode="numeric" required placeholder="10-digit mobile number" />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label htmlFor="email">Email (optional)</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button type="button" variant="outline" className="h-11 flex-1" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button type="submit" className="h-11 flex-1 bg-brand-orange text-white hover:bg-brand-orange-dark">
                Submit request
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
