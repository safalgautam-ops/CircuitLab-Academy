import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { applyProgressEvent, type ProgressEvent, type VerificationStatus } from "@/domain/learning/verification-status";
import { lessonProgress } from "@/server/db/schema";
import type { getDb } from "@/server/db/client";

type Tx = Parameters<Parameters<ReturnType<typeof getDb>["transaction"]>[0]>[0];

/**
 * Applies a progress event inside a transaction. The row is locked so that
 * concurrent events (e.g. two tabs) cannot overwrite each other's upgrade.
 */
export async function applyProgress(
  tx: Tx,
  userId: string,
  lessonId: string,
  event: ProgressEvent,
): Promise<VerificationStatus> {
  await tx
    .insert(lessonProgress)
    .values({ userId, lessonId, status: "not_started" })
    .onConflictDoNothing();

  const [row] = await tx
    .select()
    .from(lessonProgress)
    .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.lessonId, lessonId)))
    .for("update");

  const current = row?.status ?? "not_started";
  const next = applyProgressEvent(current, event);
  if (next === current && row?.firstOpenedAt) return current;

  await tx
    .update(lessonProgress)
    .set({
      status: next,
      firstOpenedAt: sql`coalesce(${lessonProgress.firstOpenedAt}, now())`,
      ...(next === "theory_verified" && current !== "theory_verified" ? { theoryVerifiedAt: new Date() } : {}),
    })
    .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.lessonId, lessonId)));
  return next;
}
