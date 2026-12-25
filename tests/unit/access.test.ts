import { describe, expect, it } from "vitest";
import { isProtectedPath, PROTECTED_PREFIXES, signInPath } from "@/lib/access";
import { primaryNav } from "@/lib/navigation";

describe("isProtectedPath", () => {
  it("protects every app section and the pages beneath it", () => {
    for (const path of ["/dashboard", "/learn", "/learn/electronics-foundations", "/learn/electronics-foundations/ohms-law", "/components", "/circuit-lab", "/hardware-lab"]) {
      expect(isProtectedPath(path)).toBe(true);
    }
  });

  it("leaves the landing page, auth pages and API routes open", () => {
    for (const path of ["/", "/sign-in", "/sign-up", "/api/health", "/api/auth/get-session"]) {
      expect(isProtectedPath(path)).toBe(false);
    }
  });

  it("does not match paths that only share a prefix", () => {
    expect(isProtectedPath("/learning-notes")).toBe(false);
    expect(isProtectedPath("/dashboards")).toBe(false);
  });

  it("covers every link in the app navigation", () => {
    const hrefs = primaryNav.map((item) => item.href);
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) expect(isProtectedPath(href), href).toBe(true);
    expect(PROTECTED_PREFIXES.length).toBe(hrefs.length);
  });
});

describe("signInPath", () => {
  it("returns to a same-origin path after sign-in", () => {
    expect(signInPath("/learn/electronics-foundations")).toBe("/sign-in?next=%2Flearn%2Felectronics-foundations");
  });

  it("drops external or protocol-relative targets", () => {
    expect(signInPath("https://evil.example")).toBe("/sign-in");
    expect(signInPath("//evil.example")).toBe("/sign-in");
    expect(signInPath()).toBe("/sign-in");
  });
});
