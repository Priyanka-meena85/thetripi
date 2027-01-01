"use client";

import { useRef, useTransition } from "react";
import { changeUserRole } from "@/lib/actions/users";

export function RoleSelect({ userId, role, disabled }: { userId: string; role: string; disabled?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <form
      ref={formRef}
      action={(formData) => startTransition(() => changeUserRole(userId, formData))}
    >
      <select
        name="role"
        defaultValue={role}
        disabled={disabled || isPending}
        onChange={() => formRef.current?.requestSubmit()}
        className="h-8 rounded-md border border-input bg-transparent px-2 text-xs shadow-xs outline-none disabled:opacity-60"
      >
        <option value="STAFF">Staff</option>
        <option value="OWNER">Owner</option>
      </select>
    </form>
  );
}
