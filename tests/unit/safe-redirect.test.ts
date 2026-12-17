import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "@/lib/safe-redirect";

describe("safeRedirectPath", () => {
  it.each([
    ["/learn/electronics-foundations/ohms-law", "/learn/electronics-foundations/ohms-law"],
    ["/dashboard?tab=progress#recent", "/dashboard?tab=progress#recent"],
  ])("allows relative path %s", (input, expected) => {
    expect(safeRedirectPath(input)).toBe(expected);
  });

  it.each([
    undefined,
    null,
    "",
    "https://evil.example",
    "//evil.example/path",
    "/\\evil.example",
    "javascript:alert(1)",
    "learn",
    "/\u0000/evil",
  ])("falls back for unsafe target %o", (input) => {
    expect(safeRedirectPath(input)).toBe("/dashboard");
  });
});
