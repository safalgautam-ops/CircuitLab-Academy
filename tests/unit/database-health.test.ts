import { describe, expect, it } from "vitest";
import { checkDatabase } from "@/server/db/health";

describe("checkDatabase", () => {
  it("reports ok with latency when the probe resolves", async () => {
    let t = 100;
    const result = await checkDatabase(async () => {
      t = 112;
    }, { now: () => t });
    expect(result).toEqual({ status: "ok", latencyMs: 12 });
  });

  it("reports an error without exposing the driver message", async () => {
    const result = await checkDatabase(async () => {
      throw new Error("password authentication failed for user postgres at 10.0.0.5");
    });
    expect(result).toEqual({ status: "unavailable", reason: "error" });
    expect(JSON.stringify(result)).not.toContain("password");
  });

  it("reports a timeout when the probe hangs", async () => {
    const result = await checkDatabase(() => new Promise(() => {}), { timeoutMs: 20 });
    expect(result).toEqual({ status: "unavailable", reason: "timeout" });
  });
});
