import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Minimal key/value table for application metadata; also verifies the
 * migration workflow.
 */
export const appMeta = pgTable("app_meta", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
