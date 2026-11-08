import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { getServerEnv } from "@/lib/env";
import * as schema from "./schema";

type Database = PostgresJsDatabase<typeof schema>;

// Reuse one pool across dev hot reloads instead of opening a new one per reload.
const globalForDb = globalThis as typeof globalThis & {
  __circuitlabSql?: postgres.Sql;
};

let db: Database | undefined;

export function getDb(): Database {
  if (db) return db;
  const env = getServerEnv();
  const sql =
    globalForDb.__circuitlabSql ?? postgres(env.DATABASE_URL, { max: 10 });
  if (env.NODE_ENV !== "production") globalForDb.__circuitlabSql = sql;
  db = drizzle(sql, { schema });
  return db;
}
