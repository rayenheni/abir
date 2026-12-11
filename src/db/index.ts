import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const hasDatabase = Boolean(process.env.DATABASE_URL);

function createPool(): Pool | null {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return null;
  if (globalForDb.__arenaNextJsPostgresqlPool) {
    return globalForDb.__arenaNextJsPostgresqlPool;
  }
  const pool = new Pool({ connectionString: databaseUrl });
  if (process.env.NODE_ENV !== "production") {
    globalForDb.__arenaNextJsPostgresqlPool = pool;
  }
  return pool;
}

export const pool = createPool();

const realDb = pool ? drizzle(pool) : null;

export const db: NodePgDatabase =
  realDb ??
  (new Proxy({} as NodePgDatabase, {
    get() {
      throw new Error("DATABASE_URL is not configured");
    },
  }) as NodePgDatabase);
