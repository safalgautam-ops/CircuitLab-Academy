import { describe, expect, it } from "vitest";
import { isNavItemActive, primaryNav } from "@/lib/navigation";

describe("isNavItemActive", () => {
  it("matches the exact route", () => {
    expect(isNavItemActive("/learn", "/learn")).toBe(true);
  });

  it("matches nested routes", () => {
    expect(isNavItemActive("/learn/electronics-foundations/ohms-law", "/learn")).toBe(true);
  });

  it("ignores a trailing slash", () => {
    expect(isNavItemActive("/components/", "/components")).toBe(true);
  });

  it("does not match routes that only share a prefix", () => {
    expect(isNavItemActive("/learning-tools", "/learn")).toBe(false);
  });

  it("does not match the landing page", () => {
    expect(isNavItemActive("/", "/dashboard")).toBe(false);
  });
});

describe("primaryNav", () => {
  it("lists the app sections with unique routes", () => {
    expect(primaryNav.map((item) => item.href)).toEqual([
      "/dashboard",
      "/learn",
      "/components",
      "/circuit-lab",
      "/hardware-lab",
    ]);
  });
});
