"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";

type NotificationItem = { id: string; label: string; href: string };

export function NotificationsBell({ items, count }: { items: NotificationItem[]; count: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={count > 0 ? `Notifications (${count})` : "Notifications"}
        aria-expanded={open}
        className="relative flex size-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-muted"
      >
        <Bell className="size-5" />
        {count > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-semibold text-white">
            {count > 9 ? "9+" : count}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-20 mt-2 w-80 rounded-xl border border-border bg-white p-2 shadow-lg">
          <p className="px-2 py-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Notifications</p>
          {items.length === 0 ? (
            <p className="px-2 py-4 text-center text-sm text-muted-foreground">You&apos;re all caught up.</p>
          ) : (
            <div className="flex flex-col">
              {items.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
