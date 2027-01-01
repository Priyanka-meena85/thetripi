import type { ComponentType } from "react";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { CountUpStat } from "@/components/shared/count-up-stat";

export function StatStrip({
  stats,
}: {
  stats: { icon: ComponentType<{ className?: string }>; value: string; label: string }[];
}) {
  return (
    <ScrollReveal>
      <div className="grid grid-cols-2 gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-foreground/10 sm:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <CountUpStat value={value} className="font-heading block text-lg font-bold text-navy" />
              <p className="text-xs leading-snug text-muted-foreground">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
