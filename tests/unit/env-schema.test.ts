import { describe, expect, it } from "vitest";
import { EnvValidationError, parseServerEnv } from "@/lib/env-schema";

const validUrl = "postgresql://postgres:postgres@localhost:5432/circuitlab";

describe("parseServerEnv", () => {
  it("accepts a valid postgresql URL and defaults NODE_ENV", () => {
    expect(parseServerEnv({ DATABASE_URL: validUrl })).toEqual({
      DATABASE_URL: validUrl,
      NODE_ENV: "development",
    });
  });

  it("accepts the postgres:// scheme", () => {
    const env = parseServerEnv({ DATABASE_URL: "postgres://u@db:5432/x", NODE_ENV: "test" });
    expect(env.NODE_ENV).toBe("test");
  });

  it("reports a missing DATABASE_URL as required", () => {
    expect(() => parseServerEnv({})).toThrowError(/DATABASE_URL: is required/);
  });

  it("treats an empty DATABASE_URL as missing", () => {
    expect(() => parseServerEnv({ DATABASE_URL: "" })).toThrowError(/DATABASE_URL: is required/);
  });

  it("rejects non-postgres URLs", () => {
    expect(() => parseServerEnv({ DATABASE_URL: "mysql://u:p@localhost/db" })).toThrowError(
      /postgres/,
    );
  });

  it("rejects an unknown NODE_ENV", () => {
    expect(() => parseServerEnv({ DATABASE_URL: validUrl, NODE_ENV: "staging" })).toThrowError(
      /NODE_ENV/,
    );
  });

  it("never includes the secret value in the error", () => {
    const secret = "not-a-url-but-a-s3cr3t-password";
    try {
      parseServerEnv({ DATABASE_URL: secret });
      expect.unreachable("should have thrown");
    } catch (error) {
      expect(error).toBeInstanceOf(EnvValidationError);
      expect((error as EnvValidationError).message).not.toContain(secret);
      expect((error as EnvValidationError).issues).toHaveLength(1);
    }
  });
});
