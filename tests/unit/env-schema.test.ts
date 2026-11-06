import { describe, expect, it } from "vitest";
import { EnvValidationError, parseDatabaseEnv, parseServerEnv } from "@/lib/env-schema";

const validUrl = "postgresql://postgres:postgres@localhost:5432/circuitlab";
const secret = "a".repeat(40);
const base = { DATABASE_URL: validUrl, BETTER_AUTH_SECRET: secret, BETTER_AUTH_URL: "http://localhost:3000" };

describe("parseServerEnv", () => {
  it("accepts a valid configuration and defaults NODE_ENV", () => {
    expect(parseServerEnv(base)).toEqual({ ...base, NODE_ENV: "development" });
  });

  it("accepts the postgres:// scheme", () => {
    expect(parseServerEnv({ ...base, DATABASE_URL: "postgres://u@db:5432/x" }).DATABASE_URL).toBe(
      "postgres://u@db:5432/x",
    );
  });

  it("reports missing variables as required", () => {
    expect(() => parseServerEnv({})).toThrowError(/DATABASE_URL: is required/);
    expect(() => parseServerEnv({ ...base, BETTER_AUTH_SECRET: "" })).toThrowError(
      /BETTER_AUTH_SECRET: is required/,
    );
  });

  it("rejects non-postgres database URLs", () => {
    expect(() => parseServerEnv({ ...base, DATABASE_URL: "mysql://u:p@localhost/db" })).toThrowError(/postgres/);
  });

  it("rejects an unknown NODE_ENV", () => {
    expect(() => parseServerEnv({ ...base, NODE_ENV: "staging" })).toThrowError(/NODE_ENV/);
  });

  it("rejects short and placeholder auth secrets", () => {
    expect(() => parseServerEnv({ ...base, BETTER_AUTH_SECRET: "short" })).toThrowError(/at least 32/);
    expect(() =>
      parseServerEnv({ ...base, BETTER_AUTH_SECRET: "replace-with-a-long-random-secret" }),
    ).toThrowError(/placeholder/);
  });

  it("requires https auth URLs in production except on localhost", () => {
    expect(() =>
      parseServerEnv({ ...base, NODE_ENV: "production", BETTER_AUTH_URL: "http://learn.example.com" }),
    ).toThrowError(/https in production/);
    expect(parseServerEnv({ ...base, NODE_ENV: "production", BETTER_AUTH_URL: "http://127.0.0.1:3100" }).NODE_ENV).toBe(
      "production",
    );
    expect(parseServerEnv({ ...base, NODE_ENV: "production", BETTER_AUTH_URL: "https://learn.example.com" }).NODE_ENV).toBe(
      "production",
    );
  });

  it("never includes secret values in the error", () => {
    const leaked = "not-a-url-but-a-s3cr3t-password";
    try {
      parseServerEnv({ ...base, DATABASE_URL: leaked, BETTER_AUTH_SECRET: "tiny-secret" });
      expect.unreachable("should have thrown");
    } catch (error) {
      expect(error).toBeInstanceOf(EnvValidationError);
      const message = (error as EnvValidationError).message;
      expect(message).not.toContain(leaked);
      expect(message).not.toContain("tiny-secret");
      expect((error as EnvValidationError).issues).toHaveLength(2);
    }
  });
});

describe("parseDatabaseEnv", () => {
  it("only requires DATABASE_URL", () => {
    expect(parseDatabaseEnv({ DATABASE_URL: validUrl })).toEqual({ DATABASE_URL: validUrl });
  });
});
