"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function NavDropdown({
  label,
  navLabel,
  href,
  items,
}: {
  label: string;
  navLabel?: string;
  href: string;
  items: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div className="group/nav relative">
      <Link
        href={href}
        className="flex items-center gap-1 text-sm font-medium whitespace-nowrap text-foreground/80 transition-colors hover:text-navy"
      >
        {navLabel ?? label}
        <ChevronDown className="size-3.5 transition-transform group-hover/nav:rotate-180" />
      </Link>
      <div
        className={cn(
          "invisible absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150",
          "group-hover/nav:visible group-hover/nav:opacity-100 group-focus-within/nav:visible group-focus-within/nav:opacity-100"
        )}
      >
        <div className="flex min-w-52 flex-col gap-0.5 rounded-xl bg-white p-2 shadow-xl ring-1 ring-foreground/10">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 whitespace-nowrap hover:bg-muted hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
