"use client";

import { useState, useTransition } from "react";
import { changeLeadStatus } from "@/lib/actions/leads";
import { LEAD_STATUSES, LEAD_STATUS_META, type LeadStatus } from "@/lib/leads";
import { cn } from "@/lib/utils";

export function LeadStatusSelect({ leadId, status }: { leadId: string; status: LeadStatus }) {
  const [value, setValue] = useState(status);
  const [isPending, startTransition] = useTransition();

  return (
    <select
      value={value}
      disabled={isPending}
      onChange={(e) => {
        const next = e.target.value as LeadStatus;
        setValue(next);
        startTransition(() => {
          changeLeadStatus(leadId, next);
        });
      }}
      className={cn(
        "h-8 rounded-full border-0 px-3 text-xs font-semibold outline-none disabled:opacity-60",
        LEAD_STATUS_META[value].badgeClass
      )}
    >
      {LEAD_STATUSES.map((s) => (
        <option key={s} value={s}>
          {LEAD_STATUS_META[s].label}
        </option>
      ))}
    </select>
  );
}
