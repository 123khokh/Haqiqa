import type { Request, Response } from "express";
import { eq } from "drizzle-orm";
import { sdk } from "./_core/sdk";
import { getDb } from "./db";
import { refreshFacts } from "./facts";
import { refreshJobs } from "../drizzle/schema";

export async function refreshFactsScheduled(req: Request, res: Response) {
  const timestamp = new Date().toISOString();
  try {
    const user = await sdk.authenticateRequest(req);
    if (!user.isCron || !user.taskUid) return res.status(403).json({ error: "cron-only" });
    const db = await getDb();
    if (!db) return res.status(503).json({ error: "database-unavailable", timestamp });
    const job = (await db.select().from(refreshJobs).where(eq(refreshJobs.scheduleCronTaskUid, user.taskUid)).limit(1))[0];
    if (!job) return res.json({ ok: true, skipped: "orphan" });
    const refreshed = await refreshFacts();
    await db.update(refreshJobs).set({ lastRunAt: new Date(), lastStatus: "success", lastError: null }).where(eq(refreshJobs.id, job.id));
    return res.json({ ok: true, refreshed, timestamp });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    try { const db = await getDb(); if (db) await db.update(refreshJobs).set({ lastRunAt: new Date(), lastStatus: "failed", lastError: message }).where(eq(refreshJobs.jobName, "facts-refresh")); } catch { /* preserve original error response */ }
    return res.status(500).json({ error: message, timestamp });
  }
}
