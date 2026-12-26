import { describe, expect, it } from "vitest";
import { decodeResistor, encodeResistor, formatOhms, isPreferredValue } from "@/domain/components/color-code";

describe("resistor colour code", () => {
  it("encodes common 4-band values", () => {
    expect(encodeResistor(220, 5)).toEqual({ digits: ["red", "red"], multiplier: "brown", tolerance: "gold" });
    expect(encodeResistor(4700, 5)).toEqual({ digits: ["yellow", "violet"], multiplier: "red", tolerance: "gold" });
    expect(encodeResistor(10_000, 1)).toEqual({ digits: ["brown", "black"], multiplier: "orange", tolerance: "brown" });
    expect(encodeResistor(1_000_000, 5)).toEqual({ digits: ["brown", "black"], multiplier: "green", tolerance: "gold" });
  });

  it("uses gold and silver multipliers below 10 Ω", () => {
    expect(encodeResistor(4.7, 5)).toEqual({ digits: ["yellow", "violet"], multiplier: "gold", tolerance: "gold" });
    expect(encodeResistor(0.47, 10)).toEqual({ digits: ["yellow", "violet"], multiplier: "silver", tolerance: "silver" });
  });

  it("encodes 5-band values with three digits", () => {
    expect(encodeResistor(4700, 1, 5)).toEqual({ digits: ["yellow", "violet", "black"], multiplier: "brown", tolerance: "brown" });
  });

  it("rejects values that need more digits than the bands allow", () => {
    expect(() => encodeResistor(4750, 1)).toThrow(RangeError);
    expect(() => encodeResistor(0, 5)).toThrow(RangeError);
    expect(() => encodeResistor(-10, 5)).toThrow(RangeError);
  });

  it("round-trips through decode", () => {
    for (const ohms of [1, 10, 22, 330, 4700, 68_000, 2_200_000]) {
      expect(decodeResistor(encodeResistor(ohms, 5)).ohms).toBe(ohms);
    }
    expect(decodeResistor(encodeResistor(4750, 1, 5))).toEqual({ ohms: 4750, tolerancePercent: 1 });
  });

  it("rejects invalid band colours on decode", () => {
    expect(() => decodeResistor({ digits: ["gold", "red"], multiplier: "red", tolerance: "gold" })).toThrow(RangeError);
    expect(() => decodeResistor({ digits: ["red", "red"], multiplier: "red", tolerance: "orange" })).toThrow(RangeError);
  });
});

describe("preferred values", () => {
  it("recognises E12 and E24 values at any decade", () => {
    expect(isPreferredValue(4700)).toBe(true);
    expect(isPreferredValue(0.47)).toBe(true);
    expect(isPreferredValue(5100)).toBe(true);
    expect(isPreferredValue(5100, [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82])).toBe(false);
    expect(isPreferredValue(4800)).toBe(false);
    expect(isPreferredValue(0)).toBe(false);
  });

  it("formats with SI prefixes", () => {
    expect(formatOhms(220)).toBe("220 Ω");
    expect(formatOhms(4700)).toBe("4.7 kΩ");
    expect(formatOhms(1_000_000)).toBe("1 MΩ");
  });
});
