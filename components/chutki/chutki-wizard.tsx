"use client";

import { useMemo, useState } from "react";
import { TripImage } from "@/components/shared/trip-image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { format, parseISO } from "date-fns";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Volume2,
  Plane,
  MapPin,
  User,
  Heart,
  Users,
  Home,
  Briefcase,
  Mountain,
  Sun,
  Landmark,
  PartyPopper,
  Trees,
  Sunrise,
  CalendarDays,
  CalendarRange,
  Infinity as InfinityIcon,
  Wallet,
  Hotel,
  Sparkles,
  Crown,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { TripCard } from "@/components/shared/trip-card";
import { TripsyAvatar } from "@/components/chutki/chutki-avatar";
import { SITE } from "@/lib/constants";
import { cn, formatPrice, formatDate } from "@/lib/utils";
import {
  EMPTY_ANSWERS,
  TRAVELLING_AS_OPTIONS,
  VIBE_OPTIONS,
  DURATION_OPTIONS,
  STAY_OPTIONS,
  TRIPSY_DEPARTURE_CITIES,
  destinationsForRegion,
  matchPackages,
  type TripsyAnswers,
  type TravellingAs,
  type TripVibe,
  type TripDuration,
  type StayStyle,
} from "@/lib/data/chutki";
import type { Region } from "@/lib/data/destinations";

const STEPS = [
  { key: "where", label: "Where to?" },
  { key: "who", label: "Who's coming?" },
  { key: "vibe", label: "Your vibe" },
  { key: "duration", label: "How long?" },
  { key: "when", label: "When?" },
  { key: "city", label: "Flying from?" },
  { key: "stay", label: "How do you like to stay?" },
] as const;

const TRAVELLING_ICONS: Record<TravellingAs, typeof User> = {
  solo: User,
  couple: Heart,
  friends: Users,
  family: Home,
  corporate: Briefcase,
};

const VIBE_ICONS: Record<TripVibe, typeof Mountain> = {
  adventure: Mountain,
  relax: Sun,
  culture: Landmark,
  party: PartyPopper,
  honeymoon: Heart,
  wildlife: Trees,
};

const DURATION_ICONS: Record<TripDuration, typeof Sunrise> = {
  weekend: Sunrise,
  short: CalendarDays,
  extended: CalendarRange,
  long: InfinityIcon,
};

const STAY_ICONS: Record<StayStyle, typeof Wallet> = {
  budget: Wallet,
  comfort: Hotel,
  premium: Sparkles,
  luxury: Crown,
};

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.98;
  window.speechSynthesis.speak(utterance);
}

function SpeakButton({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      aria-label="Read question aloud"
      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600 transition-colors hover:bg-emerald-100"
    >
      <Volume2 className="size-4" />
    </button>
  );
}

function OptionCard({
  selected,
  onClick,
  icon: Icon,
  label,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  icon: typeof User;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
        selected
          ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/30"
          : "border-border bg-white"
      )}
    >
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-lg",
          selected ? "bg-emerald-500 text-white" : "bg-brand-blue/15 text-brand-blue-dark"
        )}
      >
        <Icon className="size-4.5" />
      </span>
      <span className="font-heading text-sm font-semibold text-navy">{label}</span>
      {description && <span className="text-xs text-muted-foreground">{description}</span>}
    </button>
  );
}

export function TripsyWizard({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<TripsyAnswers>(EMPTY_ANSWERS);
  const [showResults, setShowResults] = useState(false);

  function update<K extends keyof TripsyAnswers>(key: K, value: TripsyAnswers[K]) {
    setAnswers((a) => ({ ...a, [key]: value }));
  }

  function reset() {
    setStepIndex(0);
    setAnswers(EMPTY_ANSWERS);
    setShowResults(false);
  }

  function handleClose(v: boolean) {
    onOpenChange(v);
    if (!v) setTimeout(reset, 300);
  }

  const canContinue = (() => {
    switch (STEPS[stepIndex].key) {
      case "where":
        return !!answers.destinationSlug || !!answers.region;
      case "who":
        return !!answers.travellingAs;
      case "vibe":
        return !!answers.vibe;
      case "duration":
        return !!answers.duration;
      case "when":
        return !!answers.travelDate;
      case "city":
        return !!answers.departureCity;
      case "stay":
        return !!answers.stay;
      default:
        return false;
    }
  })();

  function goNext() {
    if (stepIndex === STEPS.length - 1) {
      setShowResults(true);
      return;
    }
    setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
  }

  function goBack() {
    if (showResults) {
      setShowResults(false);
      return;
    }
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  const matches = useMemo(() => (showResults ? matchPackages(answers, 3) : []), [showResults, answers]);

  const answeredChips = useMemo(() => {
    const chips: string[] = [];
    if (answers.travellingAs) chips.push(TRAVELLING_AS_OPTIONS.find((o) => o.value === answers.travellingAs)!.label);
    if (answers.vibe) chips.push(VIBE_OPTIONS.find((o) => o.value === answers.vibe)!.label);
    if (answers.duration) chips.push(DURATION_OPTIONS.find((o) => o.value === answers.duration)!.label);
    if (answers.travelDate) chips.push(formatDate(answers.travelDate));
    if (answers.departureCity) chips.push(`From ${answers.departureCity}`);
    if (answers.stay) chips.push(STAY_OPTIONS.find((o) => o.value === answers.stay)!.label);
    return chips;
  }, [answers]);

  const packagesHref = useMemo(() => {
    const params = new URLSearchParams();
    if (answers.region) params.set("region", answers.region);
    if (answers.departureCity) params.set("city", answers.departureCity);
    const vibe = VIBE_OPTIONS.find((v) => v.value === answers.vibe);
    if (vibe?.categories[0]) params.set("category", vibe.categories[0]);
    const stay = STAY_OPTIONS.find((s) => s.value === answers.stay);
    if (stay && Number.isFinite(stay.maxPrice)) params.set("budget", String(stay.maxPrice));
    const qs = params.toString();
    return `/packages${qs ? `?${qs}` : ""}`;
  }, [answers]);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[92vh] w-[96vw] max-w-4xl flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-4xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <TripsyAvatar size="sm" />
            <span className="font-heading text-sm font-semibold text-navy sm:text-base">Plan with Tripsy</span>
          </div>

          {!showResults && (
            <div className="hidden flex-1 items-center justify-center gap-1.5 px-4 md:flex">
              {STEPS.map((s, i) => (
                <div key={s.key} className="flex flex-1 items-center gap-1.5 last:flex-none">
                  <button
                    type="button"
                    disabled={i > stepIndex}
                    onClick={() => setStepIndex(i)}
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                      i < stepIndex && "bg-emerald-500 text-white",
                      i === stepIndex && "bg-emerald-500 text-white ring-4 ring-emerald-500/20",
                      i > stepIndex && "bg-muted text-muted-foreground"
                    )}
                  >
                    {i < stepIndex ? <Check className="size-3.5" /> : i + 1}
                  </button>
                  {i < STEPS.length - 1 && (
                    <span className={cn("h-px flex-1", i < stepIndex ? "bg-emerald-500" : "bg-border")} />
                  )}
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() => handleClose(false)}
            aria-label="Close"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
          >
            ✕
          </button>
        </div>

        {/* mobile progress */}
        {!showResults && (
          <div className="border-b border-border px-4 py-2 md:hidden">
            <p className="text-xs font-medium text-muted-foreground">
              Step {stepIndex + 1} of {STEPS.length}
            </p>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
              />
            </div>
            {answeredChips.length > 0 && (
              <div className="mt-2 flex gap-1.5 overflow-x-auto pb-0.5">
                {answeredChips.map((chip) => (
                  <span
                    key={chip}
                    className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-emerald-700"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Body */}
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div data-lenis-prevent className="flex-1 overflow-y-auto p-5 sm:p-6">
            <AnimatePresence mode="wait">
              {showResults ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="text-xs font-semibold tracking-wide text-emerald-600 uppercase">Tripsy suggests</p>
                  <h3 className="font-heading mt-1 text-xl font-bold text-navy">Trips that match your vibe</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Based on what you told me, here are the closest matches from our current departures.
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {matches.map((pkg) => (
                      <TripCard key={pkg.slug} pkg={pkg} />
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 rounded-xl bg-muted/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-muted-foreground">
                      Not quite right? A trip expert can build a fully custom itinerary around this.
                    </p>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      {SITE.whatsapp && (
                      <a
                        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                          "Hi! I just used Tripsy to plan a trip and want to talk to an expert."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="outline" size="sm" className="gap-1.5">
                          <MessageCircle className="size-4" />
                          WhatsApp an expert
                        </Button>
                      </a>
                      )}
                      <Link href={packagesHref} onClick={() => handleClose(false)}>
                        <Button size="sm" className="bg-brand-orange-ink text-white hover:bg-brand-orange-dark">
                          View all matching trips
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={STEPS[stepIndex].key}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.25 }}
                >
                  <StepContent
                    step={STEPS[stepIndex].key}
                    answers={answers}
                    update={update}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary sidebar */}
          <div className="hidden w-full shrink-0 flex-col gap-2 border-t border-border bg-muted/40 p-4 sm:p-5 md:flex md:w-64 md:border-t-0 md:border-l">
            <SummaryRow
              label="Travelling as"
              icon={Users}
              value={answers.travellingAs ? TRAVELLING_AS_OPTIONS.find((o) => o.value === answers.travellingAs)?.label : undefined}
              onClick={() => setStepIndex(1)}
              active={stepIndex === 1 && !showResults}
            />
            <SummaryRow
              label="Your vibe"
              icon={Heart}
              value={answers.vibe ? VIBE_OPTIONS.find((o) => o.value === answers.vibe)?.label : undefined}
              onClick={() => setStepIndex(2)}
              active={stepIndex === 2 && !showResults}
            />
            <SummaryRow
              label="Duration"
              icon={CalendarRange}
              value={answers.duration ? DURATION_OPTIONS.find((o) => o.value === answers.duration)?.label : undefined}
              onClick={() => setStepIndex(3)}
              active={stepIndex === 3 && !showResults}
            />
            <SummaryRow
              label="Departure date"
              icon={CalendarDays}
              value={answers.travelDate ? formatDate(answers.travelDate) : undefined}
              onClick={() => setStepIndex(4)}
              active={stepIndex === 4 && !showResults}
            />
            <SummaryRow
              label="Flying from"
              icon={Plane}
              value={answers.departureCity ?? undefined}
              onClick={() => setStepIndex(5)}
              active={stepIndex === 5 && !showResults}
            />
            <SummaryRow
              label="Budget"
              icon={Wallet}
              value={answers.stay ? STAY_OPTIONS.find((o) => o.value === answers.stay)?.label : undefined}
              onClick={() => setStepIndex(6)}
              active={stepIndex === 6 && !showResults}
            />
          </div>
        </div>

        {/* Footer nav */}
        <div className="flex items-center justify-between gap-3 border-t border-border bg-white px-4 py-3 sm:px-6">
          {showResults ? (
            <button
              onClick={reset}
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="size-3.5" />
              Start over
            </button>
          ) : stepIndex > 0 ? (
            <Button variant="ghost" size="sm" onClick={goBack} className="gap-1">
              <ChevronLeft className="size-4" />
              Back
            </Button>
          ) : (
            <span />
          )}

          {!showResults && (
            <Button
              size="sm"
              disabled={!canContinue}
              onClick={goNext}
              className="gap-1 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              {stepIndex === STEPS.length - 1 ? "See my trips" : "Continue"}
              <ChevronRight className="size-4" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function SummaryRow({
  label,
  icon: Icon,
  value,
  onClick,
  active,
}: {
  label: string;
  icon: typeof Users;
  value?: string;
  onClick: () => void;
  active: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors",
        active ? "border-emerald-500 bg-emerald-50" : "border-border bg-white hover:bg-muted"
      )}
    >
      <Icon className={cn("size-4 shrink-0", value ? "text-emerald-600" : "text-muted-foreground")} />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</span>
        <span className={cn("block truncate text-xs font-medium", value ? "text-navy" : "text-muted-foreground")}>
          {value ?? "—"}
        </span>
      </span>
    </button>
  );
}

function StepContent({
  step,
  answers,
  update,
}: {
  step: (typeof STEPS)[number]["key"];
  answers: TripsyAnswers;
  update: <K extends keyof TripsyAnswers>(key: K, value: TripsyAnswers[K]) => void;
}) {
  if (step === "where") {
    const region = answers.region;
    const list = destinationsForRegion(region).slice(0, 8);
    return (
      <div>
        <StepHeading title="Where to?" subtitle="Pick the destination that's calling your name." />
        <div className="mb-4 inline-flex rounded-full border border-border bg-white p-1">
          {(["india", "international"] as Region[]).map((r) => (
            <button
              key={r}
              onClick={() => update("region", r)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                region === r ? "bg-emerald-600 text-white" : "text-muted-foreground hover:bg-muted"
              )}
            >
              {r === "india" ? <MapPin className="size-3.5" /> : <Plane className="size-3.5" />}
              {r === "india" ? "India" : "International"}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {list.map((d) => (
            <button
              key={d.slug}
              onClick={() => update("destinationSlug", answers.destinationSlug === d.slug ? null : d.slug)}
              className={cn(
                "group relative aspect-[4/5] overflow-hidden rounded-xl ring-2 transition-all",
                answers.destinationSlug === d.slug ? "ring-emerald-500" : "ring-transparent hover:ring-foreground/10"
              )}
            >
              <TripImage src={d.image} alt={d.name} fallbackSlug={d.slug} fill sizes="200px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className="absolute bottom-2 left-2 font-heading text-sm font-semibold text-white">{d.name}</span>
              {answers.destinationSlug === d.slug && (
                <span className="absolute top-2 right-2 flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check className="size-3" />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === "who") {
    return (
      <div>
        <StepHeading title="Who's coming?" subtitle="This helps us pick the right pace and stays." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {TRAVELLING_AS_OPTIONS.map((o) => (
            <OptionCard
              key={o.value}
              selected={answers.travellingAs === o.value}
              onClick={() => update("travellingAs", o.value)}
              icon={TRAVELLING_ICONS[o.value]}
              label={o.label}
              description={o.description}
            />
          ))}
        </div>
      </div>
    );
  }

  if (step === "vibe") {
    return (
      <div>
        <StepHeading title="What's your vibe?" subtitle="Pick what you're most excited about." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {VIBE_OPTIONS.map((o) => (
            <OptionCard
              key={o.value}
              selected={answers.vibe === o.value}
              onClick={() => update("vibe", o.value)}
              icon={VIBE_ICONS[o.value]}
              label={o.label}
              description={o.description}
            />
          ))}
        </div>
      </div>
    );
  }

  if (step === "duration") {
    return (
      <div>
        <StepHeading title="How long's the trip?" subtitle="Roughly how many days do you have?" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DURATION_OPTIONS.map((o) => (
            <OptionCard
              key={o.value}
              selected={answers.duration === o.value}
              onClick={() => update("duration", o.value)}
              icon={DURATION_ICONS[o.value]}
              label={o.label}
              description={o.description}
            />
          ))}
        </div>
      </div>
    );
  }

  if (step === "when") {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selected = answers.travelDate ? parseISO(answers.travelDate) : undefined;
    return (
      <div>
        <StepHeading title="When do you want to travel?" subtitle="Pick the exact date you're targeting — you can jump months or years too." />
        <div className="flex flex-col items-center gap-3">
          <div className="w-full max-w-sm rounded-2xl border border-border bg-white p-2 sm:max-w-none sm:p-3">
            <Calendar
              mode="single"
              selected={selected}
              onSelect={(d) => update("travelDate", d ? format(d, "yyyy-MM-dd") : null)}
              defaultMonth={selected ?? today}
              startMonth={today}
              endMonth={new Date(today.getFullYear() + 1, today.getMonth(), 1)}
              disabled={{ before: today }}
              captionLayout="dropdown"
              className="mx-auto w-full [--cell-size:2.5rem] sm:[--cell-size:2.75rem]"
            />
          </div>
          {selected && (
            <p className="rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700">
              Travelling on {formatDate(answers.travelDate!)}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (step === "city") {
    return (
      <div>
        <StepHeading title="Flying from?" subtitle="Your nearest departure city." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {TRIPSY_DEPARTURE_CITIES.map((city) => (
            <button
              key={city}
              onClick={() => update("departureCity", city)}
              className={cn(
                "flex items-center gap-2 rounded-xl border p-3.5 text-left font-medium transition-all hover:-translate-y-0.5 hover:shadow-md",
                answers.departureCity === city
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-500/30"
                  : "border-border bg-white text-navy"
              )}
            >
              <Plane className="size-4 shrink-0" />
              {city}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // stay
  return (
    <div>
      <StepHeading title="How do you like to stay?" subtitle="We'll match the right budget band for you." />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {STAY_OPTIONS.map((o) => (
          <OptionCard
            key={o.value}
            selected={answers.stay === o.value}
            onClick={() => update("stay", o.value)}
            icon={STAY_ICONS[o.value]}
            label={o.label}
            description={`${o.description} · ${formatPrice(o.minPrice)}${Number.isFinite(o.maxPrice) ? ` - ${formatPrice(o.maxPrice)}` : "+"}`}
          />
        ))}
      </div>
    </div>
  );
}

function StepHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div>
        <h3 className="font-heading text-xl font-bold text-navy sm:text-2xl">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <SpeakButton text={`${title}. ${subtitle}`} />
    </div>
  );
}
