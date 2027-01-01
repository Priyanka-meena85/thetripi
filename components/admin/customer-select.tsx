"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function CustomerSelect({
  customers,
  defaultValue,
}: {
  customers: { id: string; name: string; phone: string }[];
  defaultValue?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <select
      id="customerId"
      name="customerId"
      defaultValue={defaultValue ?? ""}
      required
      onChange={(e) => {
        const params = new URLSearchParams(searchParams.toString());
        if (e.target.value) params.set("customerId", e.target.value);
        else params.delete("customerId");
        router.replace(`?${params.toString()}`, { scroll: false });
      }}
      className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <option value="" disabled>
        Select a customer…
      </option>
      {customers.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name} · {c.phone}
        </option>
      ))}
    </select>
  );
}
