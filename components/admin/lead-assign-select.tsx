"use client";

import { useState, useTransition } from "react";
import { assignLead } from "@/lib/actions/leads";

export function LeadAssignSelect({
  leadId,
  assignedToId,
  staff,
}: {
  leadId: string;
  assignedToId: string | null;
  staff: { id: string; name: string }[];
}) {
  const [value, setValue] = useState(assignedToId ?? "");
  const [isPending, startTransition] = useTransition();

  return (
    <select
      value={value}
      disabled={isPending}
      onChange={(e) => {
        const next = e.target.value || null;
        setValue(next ?? "");
        startTransition(() => {
          assignLead(leadId, next);
        });
      }}
      className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-60"
    >
      <option value="">Unassigned</option>
      {staff.map((s) => (
        <option key={s.id} value={s.id}>
          {s.name}
        </option>
      ))}
    </select>
  );
}
