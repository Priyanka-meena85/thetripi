/**
 * Which database this process talks to.
 *
 * - Vercel production: Turso (TURSO_DATABASE_URL + TURSO_AUTH_TOKEN). Data persists.
 * - Vercel previews: their own SQLite snapshot built at deploy time, so a pull request can
 *   never write to, or migrate, the live database.
 * - Laptop: dev.db, unless DATABASE_TARGET=turso is set on purpose (e.g. to run a one-off
 *   migration or seed against Turso by hand).
 *
 * The same code works for a self-hosted libSQL server (sqld) on the client's VPS later:
 * point TURSO_DATABASE_URL at it.
 */
export type DbTarget = { kind: "turso"; url: string; authToken?: string } | { kind: "sqlite"; url: string };

export function dbTarget(): DbTarget {
  const wantsTurso = process.env.DATABASE_TARGET === "turso" || process.env.VERCEL_ENV === "production";
  const url = process.env.TURSO_DATABASE_URL;
  if (wantsTurso && url) return { kind: "turso", url, authToken: process.env.TURSO_AUTH_TOKEN || undefined };
  if (wantsTurso) console.warn("[db] Turso requested but TURSO_DATABASE_URL is not set; using SQLite.");
  return { kind: "sqlite", url: process.env.DATABASE_URL ?? "file:./dev.db" };
}
