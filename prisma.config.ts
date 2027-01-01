import { defineConfig } from "prisma/config";

try {
  process.loadEnvFile(".env");
} catch {
  // .env not present (e.g. in environments where vars are injected another way)
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // `prisma generate` (postinstall, CI, Vercel) needs no database, so don't fail when
    // DATABASE_URL isn't set; migrate/seed still use the real value when it is.
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  },
  migrations: {
    seed: "npx tsx prisma/seed.ts",
  },
});
