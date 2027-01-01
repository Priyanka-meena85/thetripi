"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type ItineraryDay = { day: number; title: string; description: string };

export function ItineraryEditor({ initialValue }: { initialValue: ItineraryDay[] }) {
  const [days, setDays] = useState<ItineraryDay[]>(
    initialValue.length > 0 ? initialValue : [{ day: 1, title: "", description: "" }]
  );

  function update(index: number, patch: Partial<ItineraryDay>) {
    setDays((prev) => prev.map((d, i) => (i === index ? { ...d, ...patch } : d)));
  }

  function addDay() {
    setDays((prev) => [...prev, { day: prev.length + 1, title: "", description: "" }]);
  }

  function removeDay(index: number) {
    setDays((prev) => prev.filter((_, i) => i !== index).map((d, i) => ({ ...d, day: i + 1 })));
  }

  return (
    <div className="flex flex-col gap-3">
      <input type="hidden" name="itineraryJson" value={JSON.stringify(days)} />
      {days.map((d, i) => (
        <div key={i} className="rounded-xl border border-border p-4">
          <div className="flex items-center justify-between">
            <span className="font-heading text-sm font-semibold text-navy">Day {d.day}</span>
            {days.length > 1 && (
              <button
                type="button"
                onClick={() => removeDay(i)}
                className="flex items-center gap-1 text-xs font-medium text-destructive hover:underline"
              >
                <Trash2 className="size-3.5" />
                Remove
              </button>
            )}
          </div>
          <div className="mt-2 flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <Label>Title</Label>
              <Input value={d.title} onChange={(e) => update(i, { title: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1">
              <Label>Description</Label>
              <Textarea rows={2} value={d.description} onChange={(e) => update(i, { description: e.target.value })} />
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={addDay}
        className="flex w-fit items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-1.5 text-sm font-medium text-navy transition-colors hover:bg-muted"
      >
        <Plus className="size-4" />
        Add day
      </button>
    </div>
  );
}
