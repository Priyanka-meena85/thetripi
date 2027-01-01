"use client";

import { useState, useTransition } from "react";
import { Link2 } from "lucide-react";
import { generatePaymentLinkAction } from "@/lib/actions/bookings";

export function PaymentLinkButton({ bookingId, amountDue }: { bookingId: string; amountDue: number }) {
  const [link, setLink] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <div>
      <button
        type="button"
        disabled={isPending || amountDue <= 0}
        onClick={() => startTransition(async () => setLink((await generatePaymentLinkAction(bookingId, amountDue)).url))}
        className="flex items-center gap-1.5 rounded-lg border border-input px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted disabled:opacity-50"
      >
        <Link2 className="size-3.5" />
        Generate payment link
      </button>
      {link && (
        <p className="mt-2 rounded-lg bg-muted/50 p-2 text-xs break-all text-muted-foreground">
          Stub link (Razorpay not connected yet): {link}
        </p>
      )}
    </div>
  );
}
