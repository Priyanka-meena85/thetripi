/**
 * Stub flight/hotel rate lookup. To wire up a real provider for real:
 * 1. Pick a provider (e.g. Amadeus Self-Service, TravelportJSON, or a hotel
 *    rate API), get API credentials, set RATE_LOOKUP_API_KEY in .env.
 * 2. Uncomment and adapt the fetch() call below in place of the mock data.
 */
const RATE_LOOKUP_API_KEY = process.env.RATE_LOOKUP_API_KEY ?? "";

export type RateLookupResult = {
  label: string;
  price: number;
  provider: string;
};

export async function lookupRates(query: string): Promise<{ ok: boolean; results: RateLookupResult[] }> {
  if (!RATE_LOOKUP_API_KEY) {
    console.log(`[rate-lookup stub] Would look up live rates for: ${query}`);
    return {
      ok: true,
      results: [
        { label: `${query} — Economy / Standard`, price: 0, provider: "Add RATE_LOOKUP_API_KEY to enable live rates" },
      ],
    };
  }

  // const res = await fetch(`https://api.example-provider.com/v1/rates?q=${encodeURIComponent(query)}`, {
  //   headers: { Authorization: `Bearer ${RATE_LOOKUP_API_KEY}` },
  // });
  // const data = await res.json();
  // return { ok: res.ok, results: data.results };

  return { ok: false, results: [] };
}
