import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  icon: Icon,
  iconClassName,
  trend,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  iconClassName?: string;
  trend?: { value: number; label: string };
}) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span className={cn("flex size-9 items-center justify-center rounded-xl", iconClassName)}>
          <Icon className="size-4.5" />
        </span>
      </div>
      <p className="mt-2 font-heading text-3xl font-bold text-navy">{value}</p>
      {trend && (
        <p
          className={cn(
            "mt-1 flex items-center gap-1 text-xs font-medium",
            trend.value >= 0 ? "text-emerald-600" : "text-rose-600"
          )}
        >
          {trend.value >= 0 ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
          {trend.label}
        </p>
      )}
    </div>
  );
}
