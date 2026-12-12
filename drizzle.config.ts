import { defineConfig } from "drizzle-kit";

/**
 * Schema source for the Cloudflare D1 database (`DB` binding).
 *
 * Generate SQL only; apply it with Wrangler so D1 picks up the migration
 * bookkeeping table:
 *   npx drizzle-kit generate
 *   npx wrangler d1 migrations apply medil-db --local
 *   npx wrangler d1 migrations apply medil-db --remote
 */
export default defineConfig({
  dialect: "sqlite",
  schema: "./db/schema/index.ts",
  out: "./drizzle/migrations",
  strict: true,
  verbose: true,
});
