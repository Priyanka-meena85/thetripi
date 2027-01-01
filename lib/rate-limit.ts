import { headers } from "next/headers";

/**
 * Small fixed-window limiter for the public (unauthenticated) server actions.
 * In-memory, so on serverless hosts it is per instance: it stops casual flooding
 * from one address, not a distributed attack. Move to a shared store (Redis/Upstash)
 * once the site has a hosted database.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

async function clientIp(): Promise<string> {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "unknown").trim();
}

export async function assertWithinRateLimit(name: string, limit: number, windowMs: number) {
  const key = `${name}:${await clientIp()}`;
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
  } else if (++bucket.count > limit) {
    throw new Error("Too many requests. Please try again in a few minutes.");
  }
  if (buckets.size > 10_000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  }
}
