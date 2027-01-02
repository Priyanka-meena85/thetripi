/**
 * Apply prisma/migrations to whichever database `dbTarget()` picks.
 *
 * SQLite: hands over to `prisma migrate deploy`.
 * Turso / libSQL: Prisma's migrate engine can't reach a remote libSQL database, so this applies
 * the same migration.sql files itself and records them in Prisma's own `_prisma_migrations`
 * table (same columns, sha256 checksums), so the history stays readable by Prisma tooling
 * and moves with the data (e.g. a `.dump` to the client's VPS).
 *
 *   npx tsx scripts/db-migrate.ts                          # what the target decides
 *   DATABASE_TARGET=turso npx tsx scripts/db-migrate.ts    # Turso from the laptop, on purpose
 */
import { createHash, randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { createClient } from "@libsql/client";
import { dbTarget } from "../lib/db-target";

try {
  process.loadEnvFile(".env");
} catch {
  // no .env (Vercel injects the variables)
}

const MIGRATIONS = path.join(process.cwd(), "prisma", "migrations");

async function main() {
  const target = dbTarget();
  if (target.kind === "sqlite") {
    console.log(`[db-migrate] SQLite (${target.url}): prisma migrate deploy`);
    execFileSync("npx", ["prisma", "migrate", "deploy"], { stdio: "inherit" });
    return;
  }

  const host = target.url.replace(/^libsql:\/\//, "").split("/")[0];
  console.log(`[db-migrate] Turso (${host})`);
  const db = createClient({ url: target.url, authToken: target.authToken });

  await db.execute(`CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
    "id" TEXT PRIMARY KEY NOT NULL,
    "checksum" TEXT NOT NULL,
    "finished_at" DATETIME,
    "migration_name" TEXT NOT NULL,
    "logs" TEXT,
    "rolled_back_at" DATETIME,
    "started_at" DATETIME NOT NULL DEFAULT current_timestamp,
    "applied_steps_count" INTEGER UNSIGNED NOT NULL DEFAULT 0
  )`);

  const rows = (await db.execute(`SELECT "migration_name", "checksum", "finished_at", "rolled_back_at" FROM "_prisma_migrations"`)).rows;
  const failed = rows.find((r) => r.finished_at == null && r.rolled_back_at == null);
  if (failed) {
    throw new Error(`Migration ${failed.migration_name} failed earlier and was not resolved. Fix the database by hand, then delete or mark that row rolled back.`);
  }
  const applied = new Map(rows.filter((r) => r.finished_at != null).map((r) => [String(r.migration_name), String(r.checksum)]));

  const names = readdirSync(MIGRATIONS, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(path.join(MIGRATIONS, d.name, "migration.sql")))
    .map((d) => d.name)
    .sort();

  let count = 0;
  for (const name of names) {
    const sql = readFileSync(path.join(MIGRATIONS, name, "migration.sql"), "utf8");
    const checksum = createHash("sha256").update(sql).digest("hex");
    if (applied.has(name)) {
      if (applied.get(name) !== checksum) console.warn(`[db-migrate] ${name} was edited after it was applied (checksum differs); not re-running it.`);
      continue;
    }
    const id = randomUUID();
    await db.execute({ sql: `INSERT INTO "_prisma_migrations" ("id", "checksum", "migration_name") VALUES (?, ?, ?)`, args: [id, checksum, name] });
    try {
      await db.executeMultiple(sql);
    } catch (err) {
      await db.execute({ sql: `UPDATE "_prisma_migrations" SET "logs" = ? WHERE "id" = ?`, args: [String(err), id] });
      throw new Error(`Migration ${name} failed: ${String(err)}`);
    }
    await db.execute({
      sql: `UPDATE "_prisma_migrations" SET "finished_at" = current_timestamp, "applied_steps_count" = 1 WHERE "id" = ?`,
      args: [id],
    });
    console.log(`[db-migrate] applied ${name}`);
    count++;
  }
  console.log(`[db-migrate] ${count} applied, ${names.length - count} already there.`);
  db.close();
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
