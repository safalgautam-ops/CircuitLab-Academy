/** SI prefixes used for display and input in learning tools. */
export const siPrefixes = {
  M: 1e6,
  k: 1e3,
  "": 1,
  m: 1e-3,
  µ: 1e-6,
} as const;

export type SiPrefix = keyof typeof siPrefixes;

export function toBaseUnits(value: number, prefix: SiPrefix): number {
  return value * siPrefixes[prefix];
}

/**
 * Formats a value in base units with an engineering prefix, e.g. 0.009 A → "9 mA".
 * Uses up to `significantDigits` significant figures and trims trailing zeros.
 */
export function formatSi(value: number, unit: string, significantDigits = 4): string {
  if (!Number.isFinite(value)) return `— ${unit}`;
  if (value === 0) return `0 ${unit}`;
  const magnitude = Math.abs(value);
  const ordered: SiPrefix[] = ["M", "k", "", "m", "µ"];
  const prefix = ordered.find((p) => magnitude >= siPrefixes[p] * 0.9999999) ?? "µ";
  const scaled = value / siPrefixes[prefix];
  const text = Number(scaled.toPrecision(significantDigits)).toString();
  return `${text} ${prefix}${unit}`;
}
