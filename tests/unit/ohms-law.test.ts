import { describe, expect, it } from "vitest";
import { solveOhmsLaw } from "@/domain/electronics/ohms-law";
import { formatSi, toBaseUnits } from "@/domain/electronics/units";

const close = (actual: number, expected: number) =>
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(Math.abs(expected) * 1e-12);

describe("solveOhmsLaw", () => {
  it("solves current: 9 V across 1 kΩ is 9 mA and 81 mW", () => {
    const r = solveOhmsLaw({ voltage: 9, resistance: 1000 });
    if (!r.ok) throw new Error(r.error.message);
    expect(r.solvedFor).toBe("current");
    close(r.current, 0.009);
    close(r.power, 0.081);
  });

  it("solves voltage: 20 mA through 220 Ω is 4.4 V", () => {
    const r = solveOhmsLaw({ current: 0.02, resistance: 220 });
    if (!r.ok) throw new Error(r.error.message);
    expect(r.solvedFor).toBe("voltage");
    close(r.voltage, 4.4);
    close(r.power, 0.088);
  });

  it("solves resistance: 5 V at 2.5 mA is 2 kΩ", () => {
    const r = solveOhmsLaw({ voltage: 5, current: 0.0025 });
    if (!r.ok) throw new Error(r.error.message);
    expect(r.solvedFor).toBe("resistance");
    close(r.resistance, 2000);
  });

  it.each([{}, { voltage: 1 }, { voltage: 1, current: 1, resistance: 1 }])(
    "requires exactly two inputs (%o)",
    (input) => {
      const r = solveOhmsLaw(input);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.error.code).toBe("wrong-input-count");
    },
  );

  it.each([
    [{ voltage: 5, resistance: 0 }, "resistance"],
    [{ voltage: -5, resistance: 10 }, "voltage"],
    [{ current: Number.NaN, resistance: 10 }, "current"],
    [{ voltage: Number.POSITIVE_INFINITY, current: 1 }, "voltage"],
  ] as const)("rejects zero, negative and non-finite values (%o)", (input, quantity) => {
    const r = solveOhmsLaw(input);
    expect(r.ok).toBe(false);
    if (!r.ok && r.error.code === "invalid-value") expect(r.error.quantity).toBe(quantity);
    else throw new Error("expected invalid-value error");
  });
});

describe("units", () => {
  it("converts prefixed values to base units", () => {
    expect(toBaseUnits(4.7, "k")).toBe(4700);
    close(toBaseUnits(20, "m"), 0.02);
  });

  it.each([
    [0.009, "A", "9 mA"],
    [4700, "Ω", "4.7 kΩ"],
    [1_000_000, "Ω", "1 MΩ"],
    [4.4, "V", "4.4 V"],
    [0.000_002_5, "A", "2.5 µA"],
    [0, "V", "0 V"],
    [-0.012, "A", "-12 mA"],
  ] as const)("formats %d %s as %s", (value, unit, expected) => {
    expect(formatSi(value, unit)).toBe(expected);
  });

  it("does not render Infinity or NaN as numbers", () => {
    expect(formatSi(Number.POSITIVE_INFINITY, "A")).toBe("— A");
    expect(formatSi(Number.NaN, "V")).toBe("— V");
  });
});
