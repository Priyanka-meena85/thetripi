"use client";

import { PendingButton } from "@/components/admin/submit-button";
import { Trash2 } from "lucide-react";

export function DeleteButton({
  action,
  label = "item",
  confirmText,
}: {
  action: () => Promise<void>;
  label?: string;
  /** Replaces the default "Delete this …? This cannot be undone." question. */
  confirmText?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(confirmText ?? `Delete this ${label}? This cannot be undone.`)) {
          e.preventDefault();
        }
      }}
    >
      <PendingButton
        className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
      >
        <Trash2 className="size-4" />
        Delete
      </PendingButton>
    </form>
  );
}
