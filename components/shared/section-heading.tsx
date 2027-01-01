import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  viewAllHref,
  viewAllLabel = "View All",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  viewAllHref?: string;
  viewAllLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -left-10 -z-10 size-48 rounded-full bg-brand-blue/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 left-1/3 -z-10 size-56 rounded-full bg-brand-orange/10 blur-3xl"
      />
      <div className={cn(align === "center" && "max-w-2xl")}>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-brand-blue-dark uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl md:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            {description}
          </p>
        )}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy hover:text-brand-orange transition-colors"
        >
          {viewAllLabel}
          <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
