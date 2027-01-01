"use client";

import { useState, useTransition } from "react";

export function AssignSelect({
  id,
  assignedToId,
  staff,
  action,
}: {
  id: string;
  assignedToId: string | null;
  staff: { id: string; name: string }[];
  action: (id: string, assignedToId: string | null) => Promise<void>;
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
          action(id, next);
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
