"use server";

import { lookupRates } from "@/lib/integrations/rate-lookup";

export async function lookupRatesAction(query: string) {
  if (!query.trim()) return { ok: true, results: [] };
  return lookupRates(query.trim());
}
