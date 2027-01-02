"use client";

import { PendingButton } from "@/components/admin/submit-button";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "bg-navy text-white hover:bg-navy-light",
  outline: "border border-input bg-transparent hover:bg-muted",
  destructive: "text-destructive hover:bg-destructive/10",
  success: "bg-emerald-600 text-white hover:bg-emerald-700",
} as const;

export function ActionButton({
  action,
  children,
  variant = "outline",
  confirmMessage,
  size = "sm",
}: {
  action: () => Promise<void>;
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  confirmMessage?: string;
  size?: "sm" | "md";
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (confirmMessage && !window.confirm(confirmMessage)) {
          e.preventDefault();
        }
      }}
    >
      <PendingButton
        className={cn(
          "flex items-center gap-1.5 rounded-lg font-medium transition-colors",
          size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
          VARIANTS[variant]
        )}
      >
        {children}
      </PendingButton>
    </form>
  );
}
