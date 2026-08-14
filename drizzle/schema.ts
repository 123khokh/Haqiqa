import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, index, uniqueIndex } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const facts = mysqlTable("facts", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 180 }).notNull(),
  category: varchar("category", { length: 40 }).notNull(),
  titleAr: varchar("titleAr", { length: 500 }).notNull(),
  titleEn: varchar("titleEn", { length: 500 }).notNull(),
  summaryAr: text("summaryAr").notNull(),
  summaryEn: text("summaryEn").notNull(),
  imageUrl: text("imageUrl"),
  imageCredit: text("imageCredit"),
  sourceName: varchar("sourceName", { length: 160 }).notNull(),
  sourceUrl: text("sourceUrl").notNull(),
  sourceLicense: text("sourceLicense"),
  publishedAt: timestamp("publishedAt"),
  refreshedAt: timestamp("refreshedAt").defaultNow().notNull(),
  isDaily: int("isDaily").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  slugUnique: uniqueIndex("facts_slug_unique").on(table.slug),
  categoryIdx: index("facts_category_idx").on(table.category),
  refreshedIdx: index("facts_refreshed_idx").on(table.refreshedAt),
}));

export const refreshJobs = mysqlTable("refresh_jobs", {
  id: int("id").autoincrement().primaryKey(),
  jobName: varchar("jobName", { length: 100 }).notNull(),
  scheduleCronTaskUid: varchar("scheduleCronTaskUid", { length: 65 }),
  lastRunAt: timestamp("lastRunAt"),
  lastStatus: varchar("lastStatus", { length: 30 }),
  lastError: text("lastError"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  taskUidIdx: index("refresh_jobs_task_uid_idx").on(table.scheduleCronTaskUid),
  nameUnique: uniqueIndex("refresh_jobs_name_unique").on(table.jobName),
}));

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Fact = typeof facts.$inferSelect;
export type InsertFact = typeof facts.$inferInsert;
