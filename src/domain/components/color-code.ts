/**
 * Resistor colour code (IEC 60062) and preferred values (IEC 60063 E12/E24).
 * Pure functions, used by the 3D resistor model and by catalog checks.
 */

export const bandColors = [
  "black",
  "brown",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "violet",
  "grey",
  "white",
  "gold",
  "silver",
] as const;

export type BandColor = (typeof bandColors)[number];

const digitColors: readonly BandColor[] = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"];

/** Multiplier exponent (power of ten) for each multiplier band colour. */
const multiplierExponent: Partial<Record<BandColor, number>> = {
  silver: -2,
  gold: -1,
  black: 0,
  brown: 1,
  red: 2,
  orange: 3,
  yellow: 4,
  green: 5,
  blue: 6,
  violet: 7,
  grey: 8,
  white: 9,
};

/** Tolerance bands in common use, in percent. */
export const toleranceColors = {
  brown: 1,
  red: 2,
  green: 0.5,
  blue: 0.25,
  violet: 0.1,
  gold: 5,
  silver: 10,
} as const satisfies Partial<Record<BandColor, number>>;

export type TolerancePercent = (typeof toleranceColors)[keyof typeof toleranceColors];

/** Approximate sRGB colours for drawing bands. Not part of the standard. */
export const bandHex: Record<BandColor, string> = {
  black: "#141414",
  brown: "#6b3a1f",
  red: "#c4161c",
  orange: "#ee7a1a",
  yellow: "#f2c718",
  green: "#178a3c",
  blue: "#1f4fbf",
  violet: "#7a3fb0",
  grey: "#8a8a8a",
  white: "#f2f2f2",
  gold: "#c9a227",
  silver: "#b8bcc2",
};

export type ColorCode = {
  digits: BandColor[];
  multiplier: BandColor;
  tolerance: BandColor;
};

/** Rounds away floating-point noise so 4.7 * 10 compares equal to 47. */
function clean(n: number): number {
  return Number(n.toPrecision(12));
}

/**
 * Encodes a resistance into 4-band (2 digits) or 5-band (3 digits) colours.
 * Throws if the value cannot be written exactly with that many digits.
 */
export function encodeResistor(ohms: number, tolerancePercent: TolerancePercent, bands: 4 | 5 = 4): ColorCode {
  if (!Number.isFinite(ohms) || ohms <= 0) throw new RangeError("resistance must be a positive number");
  const digitCount = bands === 4 ? 2 : 3;
  for (let exponent = -2; exponent <= 9; exponent++) {
    const significand = clean(ohms / 10 ** exponent);
    if (Number.isInteger(significand) && significand >= 10 ** (digitCount - 1) && significand < 10 ** digitCount) {
      const digits = String(significand).split("").map((d) => digitColors[Number(d)]!);
      const multiplier = (Object.keys(multiplierExponent) as BandColor[]).find((c) => multiplierExponent[c] === exponent)!;
      const tolerance = (Object.keys(toleranceColors) as (keyof typeof toleranceColors)[]).find(
        (c) => toleranceColors[c] === tolerancePercent,
      );
      if (!tolerance) throw new RangeError(`no band colour for ±${tolerancePercent} %`);
      return { digits, multiplier, tolerance };
    }
  }
  throw new RangeError(`${ohms} Ω cannot be written with ${digitCount} significant digits`);
}

/** Decodes band colours back to ohms and tolerance. */
export function decodeResistor(code: ColorCode): { ohms: number; tolerancePercent: number } {
  if (code.digits.length < 2 || code.digits.length > 3) throw new RangeError("expected 2 or 3 digit bands");
  const significand = code.digits.reduce((acc, color) => {
    const d = digitColors.indexOf(color);
    if (d < 0) throw new RangeError(`${color} is not a digit colour`);
    return acc * 10 + d;
  }, 0);
  const exponent = multiplierExponent[code.multiplier];
  if (exponent === undefined) throw new RangeError(`${code.multiplier} is not a multiplier colour`);
  const tolerancePercent = (toleranceColors as Partial<Record<BandColor, number>>)[code.tolerance];
  if (tolerancePercent === undefined) throw new RangeError(`${code.tolerance} is not a tolerance colour`);
  return { ohms: clean(significand * 10 ** exponent), tolerancePercent };
}

export const e12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82] as const;
export const e24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91] as const;

/** True when `ohms` is a decade multiple of a value in the given E-series. */
export function isPreferredValue(ohms: number, series: readonly number[] = e24): boolean {
  if (!Number.isFinite(ohms) || ohms <= 0) return false;
  const exponent = Math.floor(Math.log10(ohms)) - 1;
  const significand = clean(ohms / 10 ** exponent);
  return series.includes(significand);
}

/** Formats ohms with an SI prefix, e.g. 4700 → "4.7 kΩ". */
export function formatOhms(ohms: number): string {
  const units: [number, string][] = [
    [1e6, "MΩ"],
    [1e3, "kΩ"],
    [1, "Ω"],
  ];
  const [scale, unit] = units.find(([s]) => ohms >= s) ?? [1, "Ω"];
  return `${clean(ohms / scale)} ${unit}`;
}
