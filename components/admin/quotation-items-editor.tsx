"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/utils";
import type { QuotationItem } from "@/lib/sales";

export function QuotationItemsEditor({
  initialValue,
  taxPercent,
}: {
  initialValue: QuotationItem[];
  taxPercent: number;
}) {
  const [items, setItems] = useState<QuotationItem[]>(
    initialValue.length > 0 ? initialValue : [{ description: "", quantity: 1, unitPrice: 0, amount: 0 }]
  );
  const [tax, setTax] = useState(taxPercent);

  function update(index: number, patch: Partial<QuotationItem>) {
    setItems((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const next = { ...item, ...patch };
        next.amount = next.quantity * next.unitPrice;
        return next;
      })
    );
  }

  function addItem() {
    setItems((prev) => [...prev, { description: "", quantity: 1, unitPrice: 0, amount: 0 }]);
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const taxAmount = Math.round((subtotal * tax) / 100);
  const total = subtotal + taxAmount;

  return (
    <div className="flex flex-col gap-3">
      <input type="hidden" name="itemsJson" value={JSON.stringify(items)} />
      <input type="hidden" name="taxPercent" value={tax} />

      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">Description</th>
              <th className="w-20 px-3 py-2 font-medium">Qty</th>
              <th className="w-32 px-3 py-2 font-medium">Unit price</th>
              <th className="w-32 px-3 py-2 font-medium">Amount</th>
              <th className="w-10 px-3 py-2" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item, i) => (
              <tr key={i}>
                <td className="px-3 py-2">
                  <Input
                    value={item.description}
                    onChange={(e) => update(i, { description: e.target.value })}
                    placeholder="e.g. Spiti Valley Circuit (per person)"
                  />
                </td>
                <td className="px-3 py-2">
                  <Input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => update(i, { quantity: Number(e.target.value) || 1 })}
                  />
                </td>
                <td className="px-3 py-2">
                  <Input
                    type="number"
                    min={0}
                    value={item.unitPrice}
                    onChange={(e) => update(i, { unitPrice: Number(e.target.value) || 0 })}
                  />
                </td>
                <td className="px-3 py-2 text-sm font-medium text-foreground">{formatPrice(item.amount)}</td>
                <td className="px-3 py-2">
                  {items.length > 1 && (
                    <button type="button" onClick={() => removeItem(i)} className="text-destructive">
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={addItem}
        className="flex w-fit items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-1.5 text-sm font-medium text-navy transition-colors hover:bg-muted"
      >
        <Plus className="size-4" />
        Add line item
      </button>

      <div className="ml-auto flex w-full max-w-xs flex-col gap-2 rounded-xl border border-border p-4 text-sm">
        <div className="flex items-center justify-between text-foreground/70">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-foreground/70">
          <Label htmlFor="taxPercentInput">Tax %</Label>
          <Input
            id="taxPercentInput"
            type="number"
            min={0}
            max={100}
            value={tax}
            onChange={(e) => setTax(Number(e.target.value) || 0)}
            className="h-8 w-20 text-right"
          />
        </div>
        <div className="flex items-center justify-between text-foreground/70">
          <span>Tax amount</span>
          <span>{formatPrice(taxAmount)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-2 font-semibold text-navy">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>
    </div>
  );
}
