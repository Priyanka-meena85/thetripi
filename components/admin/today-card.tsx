import Link from "next/link";
import { BellRing, UserPlus, CalendarDays, IndianRupee, ChevronRight, CheckCircle2 } from "lucide-react";
import type { TodayTask } from "@/lib/db/today";

const KIND = {
  followup: { icon: BellRing, tint: "bg-brand-orange/10 text-brand-orange" },
  lead: { icon: UserPlus, tint: "bg-brand-blue/10 text-brand-blue-dark" },
  departure: { icon: CalendarDays, tint: "bg-emerald-100 text-emerald-700" },
  balance: { icon: IndianRupee, tint: "bg-rose-100 text-rose-700" },
} as const;

/** The first thing on the dashboard: a short to-do list built from the data, each row one tap from the fix. */
export function TodayCard({ tasks }: { tasks: TodayTask[] }) {
  return (
    <section aria-labelledby="today-heading" className="mt-6 rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="today-heading" className="font-heading text-lg font-semibold text-navy">
          Today
        </h2>
        <p className="text-xs text-muted-foreground">Follow-ups, new leads, trips leaving in 14 days, balances due</p>
      </div>
      {tasks.length === 0 ? (
        <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <CheckCircle2 className="size-4 text-emerald-600" aria-hidden />
          Nothing waiting. New leads and due follow-ups will show up here.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-border">
          {tasks.map((t) => {
            const { icon: Icon, tint } = KIND[t.kind];
            return (
              <li key={t.id}>
                <Link href={t.href} className="group -mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-muted/50">
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${tint}`}>
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{t.label}</span>
                    <span className="block truncate text-xs text-muted-foreground">{t.detail}</span>
                  </span>
                  <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
