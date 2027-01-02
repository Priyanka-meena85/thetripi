"use client";

import { useState, useTransition } from "react";
import { changeBookingStatus } from "@/lib/actions/bookings";
import { BOOKING_STATUSES, BOOKING_STATUS_META, type BookingStatus } from "@/lib/sales";
import { cn } from "@/lib/utils";

export function BookingStatusSelect({ bookingId, status }: { bookingId: string; status: BookingStatus }) {
  const [value, setValue] = useState(status);
  const [isPending, startTransition] = useTransition();

  return (
    <select
      value={value}
      disabled={isPending}
      aria-label="Booking status"
      onChange={(e) => {
        const next = e.target.value as BookingStatus;
        // Confirming messages the customer and cancelling is hard to undo: ask first.
        const warning =
          next === "CONFIRMED"
            ? "Mark this booking as confirmed? The customer gets a confirmation by email and WhatsApp."
            : next === "CANCELLED"
              ? "Cancel this booking?"
              : null;
        if (warning && !window.confirm(warning)) {
          e.target.value = value;
          return;
        }
        setValue(next);
        startTransition(() => {
          changeBookingStatus(bookingId, next);
        });
      }}
      className={cn(
        "h-8 rounded-full border-0 px-3 text-xs font-semibold outline-none disabled:opacity-60",
        BOOKING_STATUS_META[value].badgeClass
      )}
    >
      {BOOKING_STATUSES.map((s) => (
        <option key={s} value={s}>
          {BOOKING_STATUS_META[s].label}
        </option>
      ))}
    </select>
  );
}
