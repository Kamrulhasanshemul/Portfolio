import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { env } from "@/env";
import * as schema from "./schema";

type DbInstance = ReturnType<typeof drizzle<typeof schema>>;

let cachedDb: DbInstance | null = null;

export function getDb(): DbInstance {
  if (!cachedDb) {
    const sql = neon(env.DATABASE_URL);
    cachedDb = drizzle(sql, { schema });
  }
  return cachedDb;
}

export const db: DbInstance = new Proxy({} as DbInstance, {
  get(_target, prop) {
    return Reflect.get(getDb(), prop);
  },
});
