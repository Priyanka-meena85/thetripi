"use client";

import { useState, useTransition } from "react";
import { Plane, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { lookupRatesAction } from "@/lib/actions/rate-lookup";
import type { RateLookupResult } from "@/lib/integrations/rate-lookup";

export function FlightRateLookup() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<RateLookupResult[] | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSearch() {
    startTransition(async () => {
      const { results } = await lookupRatesAction(query);
      setResults(results);
    });
  }

  return (
    <div className="rounded-xl border border-dashed border-border p-4">
      <p className="flex items-center gap-1.5 text-sm font-medium text-navy">
        <Plane className="size-4" />
        Flight / rate lookup
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        No live provider is connected yet — this is a placeholder so fares can be checked from here once one
        is wired up (see lib/integrations/rate-lookup.ts).
      </p>
      <div className="mt-3 flex gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. DEL-GOI 14 Feb, or hotel name + dates"
          className="h-9"
        />
        <Button type="button" size="sm" onClick={handleSearch} disabled={isPending || !query.trim()}>
          <Search className="size-3.5" />
          {isPending ? "Searching…" : "Search"}
        </Button>
      </div>
      {results && (
        <div className="mt-3 flex flex-col gap-2">
          {results.length === 0 && <p className="text-xs text-muted-foreground">No results.</p>}
          {results.map((r, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm">
              <span>{r.label}</span>
              <span className="text-xs text-muted-foreground">{r.provider}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
