"use server";

import { requireStaff } from "@/lib/session";
import { lookupRates } from "@/lib/integrations/rate-lookup";

export async function lookupRatesAction(query: string) {
  await requireStaff();
  if (!query.trim()) return { ok: true, results: [] };
  return lookupRates(query.trim());
}
