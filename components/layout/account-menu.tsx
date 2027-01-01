"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";

const ACCOUNT_LINKS = [
  { label: "Register / Login", href: "/login" },
  { label: "My Profile", href: "/account#profile" },
  { label: "My Bookings", href: "/account#bookings" },
  { label: "My Payments", href: "/account#payments" },
  { label: "Saved Packages", href: "/account#saved" },
  { label: "Support Requests", href: "/account#support" },
] as const;

export function AccountMenu() {
  return (
    <div className="group/account relative">
      <Button variant="ghost" size="icon" aria-label="My account">
        <User className="size-4" />
      </Button>
      <div className="invisible absolute top-full right-0 z-50 pt-3 opacity-0 transition-all duration-150 group-hover/account:visible group-hover/account:opacity-100 group-focus-within/account:visible group-focus-within/account:opacity-100">
        <div className="flex min-w-52 flex-col gap-0.5 rounded-xl bg-white p-2 shadow-xl ring-1 ring-foreground/10">
          {ACCOUNT_LINKS.map((item) => (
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
