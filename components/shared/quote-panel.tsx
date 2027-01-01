import type { ComponentType, ReactNode } from "react";

export function QuotePanel({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-foreground/10 lg:sticky lg:top-24">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <h3 className="font-heading text-base font-semibold text-navy">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  );
}
