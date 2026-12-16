import { sql } from "drizzle-orm";
import { connection } from "next/server";
import { getDb } from "@/server/db/client";
import { checkDatabase } from "@/server/db/health";

export async function GET() {
  // Opt out of prerendering: health must reflect request-time state.
  await connection();

  const database = await checkDatabase(async () => {
    await getDb().execute(sql`select 1`);
  });

  if (database.status !== "ok") {
    console.error(`[health] database ${database.status} (${database.reason})`);
  }

  const ok = database.status === "ok";
  return Response.json(
    { status: ok ? "ok" : "degraded", database },
    { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
