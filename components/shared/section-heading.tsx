import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { RevealText } from "@/components/motion/reveal-text";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  viewAllHref,
  viewAllLabel = "View All",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  viewAllHref?: string;
  viewAllLabel?: string;
  className?: string;
  /** Use "h1" when the section heading is the page's main heading. */
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className
      )}
    >
      <div className={cn(align === "center" && "max-w-2xl")}>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-brand-blue-dark uppercase">
            {eyebrow}
          </p>
        )}
        <Heading className="font-heading text-[1.75rem] leading-tight font-bold tracking-tight text-balance text-navy sm:text-4xl">
          <RevealText text={title} />
        </Heading>
        {description && (
          <p className="mt-3 max-w-xl text-base text-pretty text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-brand-orange-ink"
        >
          {viewAllLabel}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
