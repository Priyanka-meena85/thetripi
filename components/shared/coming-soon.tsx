import type { LucideIcon } from "lucide-react";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

/** Shown wherever the client hasn't sent the content yet, instead of sample data. */
export function ComingSoon({
  title,
  description,
  icon: Icon = Clock,
  className,
  children,
}: {
  title: string;
  description?: string;
  icon?: LucideIcon;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border bg-white px-6 py-10 text-center",
        className,
      )}
    >
      <Icon className="size-8 text-brand-blue-dark" aria-hidden />
      <p className="font-heading text-lg font-semibold text-navy">{title}</p>
      {description && <p className="max-w-md text-sm text-muted-foreground">{description}</p>}
      {children}
    </div>
  );
}
