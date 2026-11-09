/**
 * Ohm's law for an ideal linear (ohmic) resistance: V = I × R.
 * Framework-independent; all quantities are in SI base units (V, A, Ω, W).
 * Not valid for non-linear components such as diodes or LEDs.
 */
export type OhmsLawQuantity = "voltage" | "current" | "resistance";

export type OhmsLawInput = Partial<Record<OhmsLawQuantity, number>>;

export type OhmsLawResult =
  | {
      ok: true;
      solvedFor: OhmsLawQuantity;
      voltage: number;
      current: number;
      resistance: number;
      power: number;
    }
  | { ok: false; error: OhmsLawError };

export type OhmsLawError =
  | { code: "wrong-input-count"; message: string }
  | { code: "invalid-value"; quantity: OhmsLawQuantity; message: string };

const labels: Record<OhmsLawQuantity, string> = {
  voltage: "Voltage",
  current: "Current",
  resistance: "Resistance",
};

/**
 * Solves for the one missing quantity given exactly two. Values must be finite
 * and greater than zero; zero resistance (a short) and zero current/voltage
 * (an undefined resistance) are rejected rather than producing Infinity/NaN.
 */
export function solveOhmsLaw(input: OhmsLawInput): OhmsLawResult {
  const provided = (Object.keys(labels) as OhmsLawQuantity[]).filter(
    (key) => input[key] !== undefined,
  );

  if (provided.length !== 2) {
    return {
      ok: false,
      error: {
        code: "wrong-input-count",
        message: "Enter exactly two of voltage, current and resistance.",
      },
    };
  }

  for (const key of provided) {
    const value = input[key] as number;
    if (!Number.isFinite(value) || value <= 0) {
      return {
        ok: false,
        error: {
          code: "invalid-value",
          quantity: key,
          message: `${labels[key]} must be a finite number greater than zero.`,
        },
      };
    }
  }

  const { voltage: v, current: i, resistance: r } = input;
  if (v !== undefined && i !== undefined) {
    return result("resistance", v, i, v / i);
  }
  if (v !== undefined && r !== undefined) {
    return result("current", v, v / r, r);
  }
  // Remaining case: current and resistance provided.
  return result("voltage", (i as number) * (r as number), i as number, r as number);
}

function result(
  solvedFor: OhmsLawQuantity,
  voltage: number,
  current: number,
  resistance: number,
): OhmsLawResult {
  return { ok: true, solvedFor, voltage, current, resistance, power: voltage * current };
}
