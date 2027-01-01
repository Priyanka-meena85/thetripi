"use client";

import { useState, useTransition } from "react";
import { changeTicketStatus } from "@/lib/actions/tickets";
import { TICKET_STATUSES, TICKET_STATUS_META, type TicketStatus } from "@/lib/tickets";
import { cn } from "@/lib/utils";

export function TicketStatusSelect({ ticketId, status }: { ticketId: string; status: TicketStatus }) {
  const [value, setValue] = useState(status);
  const [isPending, startTransition] = useTransition();

  return (
    <select
      value={value}
      disabled={isPending}
      onChange={(e) => {
        const next = e.target.value as TicketStatus;
        setValue(next);
        startTransition(() => {
          changeTicketStatus(ticketId, next);
        });
      }}
      className={cn(
        "h-8 rounded-full border-0 px-3 text-xs font-semibold outline-none disabled:opacity-60",
        TICKET_STATUS_META[value].badgeClass
      )}
    >
      {TICKET_STATUSES.map((s) => (
        <option key={s} value={s}>
          {TICKET_STATUS_META[s].label}
        </option>
      ))}
    </select>
  );
}
