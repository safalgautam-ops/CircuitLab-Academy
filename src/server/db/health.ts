export type DatabaseHealth =
  | { status: "ok"; latencyMs: number }
  | { status: "unavailable"; reason: "timeout" | "error" };

/**
 * Runs a database probe with a timeout. Failure details are intentionally not
 * returned, because driver errors can contain hostnames or credentials.
 */
export async function checkDatabase(
  probe: () => Promise<unknown>,
  { timeoutMs = 2000, now = () => performance.now() } = {},
): Promise<DatabaseHealth> {
  const started = now();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<"timeout">((resolve) => {
    timer = setTimeout(() => resolve("timeout"), timeoutMs);
  });

  try {
    const outcome = await Promise.race([probe().then(() => "ok" as const), timeout]);
    if (outcome === "timeout") return { status: "unavailable", reason: "timeout" };
    return { status: "ok", latencyMs: Math.round(now() - started) };
  } catch {
    return { status: "unavailable", reason: "error" };
  } finally {
    clearTimeout(timer);
  }
}
