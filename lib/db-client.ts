import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { dbTarget } from "./db-target";

/** A Prisma client for whichever database `dbTarget()` picks (Turso or SQLite). */
export function createPrismaClient() {
  const target = dbTarget();
  const adapter =
    target.kind === "turso"
      ? new PrismaLibSql({ url: target.url, authToken: target.authToken })
      : new PrismaBetterSqlite3({ url: target.url });
  return new PrismaClient({ adapter });
}
