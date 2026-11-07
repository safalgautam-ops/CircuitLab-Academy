"use client";

import { useId, useState } from "react";
import { solveOhmsLaw, type OhmsLawQuantity } from "@/domain/electronics/ohms-law";
import { formatSi, siPrefixes, toBaseUnits, type SiPrefix } from "@/domain/electronics/units";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const quantities: Record<OhmsLawQuantity, { label: string; unit: string; symbol: string }> = {
  voltage: { label: "Voltage", unit: "V", symbol: "V" },
  current: { label: "Current", unit: "A", symbol: "I" },
  resistance: { label: "Resistance", unit: "Ω", symbol: "R" },
};
const prefixes = Object.keys(siPrefixes) as SiPrefix[];

type Field = { value: string; prefix: SiPrefix };

/** Interactive V = I × R calculator for ideal resistances. Not a measurement. */
export function OhmsLawCalculator() {
  const id = useId();
  const [solveFor, setSolveFor] = useState<OhmsLawQuantity>("current");
  const [fields, setFields] = useState<Record<OhmsLawQuantity, Field>>({
    voltage: { value: "9", prefix: "" },
    current: { value: "", prefix: "m" },
    resistance: { value: "1", prefix: "k" },
  });

  const inputs = (Object.keys(quantities) as OhmsLawQuantity[]).filter((q) => q !== solveFor);
  const parsed: Partial<Record<OhmsLawQuantity, number>> = {};
  let incomplete = false;
  for (const q of inputs) {
    const raw = fields[q].value.trim();
    if (raw === "") incomplete = true;
    else parsed[q] = toBaseUnits(Number(raw), fields[q].prefix);
  }
  const result = incomplete ? null : solveOhmsLaw(parsed);

  return (
    <section aria-labelledby={`${id}-title`} className="surface-card my-2 p-5 text-base leading-6 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 id={`${id}-title`} className="font-semibold">Ohm&apos;s law calculator</h3>
        <span className="inline-flex items-center rounded-full border bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
          Ideal calculation — not a measurement
        </span>
      </div>

      <fieldset className="mt-4">
        <legend className="text-sm font-medium">Solve for</legend>
        <div className="mt-2 flex flex-wrap gap-4">
          {(Object.keys(quantities) as OhmsLawQuantity[]).map((q) => (
            <label key={q} className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                name={`${id}-solve`}
                value={q}
                checked={solveFor === q}
                onChange={() => setSolveFor(q)}
                className="size-4 accent-primary"
              />
              {quantities[q].label} ({quantities[q].symbol})
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {inputs.map((q) => (
          <div key={q} className="flex flex-col gap-1.5">
            <Label htmlFor={`${id}-${q}`}>
              {quantities[q].label} ({quantities[q].symbol})<span className="sr-only"> value</span>
            </Label>
            <div className="flex gap-2">
              <Input
                id={`${id}-${q}`}
                inputMode="decimal"
                value={fields[q].value}
                onChange={(e) => setFields((f) => ({ ...f, [q]: { ...f[q], value: e.target.value } }))}
                aria-describedby={`${id}-result`}
              />
              <select
                aria-label={`${quantities[q].label} unit`}
                value={fields[q].prefix}
                onChange={(e) => setFields((f) => ({ ...f, [q]: { ...f[q], prefix: e.target.value as SiPrefix } }))}
                className="h-9 rounded-md border bg-background px-2 text-sm"
              >
                {prefixes.map((p) => (
                  <option key={p} value={p}>
                    {p}
                    {quantities[q].unit}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      <div id={`${id}-result`} aria-live="polite" className="mt-5 rounded-lg border bg-brand-50/50 p-4 text-sm">
        {result === null ? (
          <p>Enter both values to calculate.</p>
        ) : result.ok ? (
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <dt className="font-medium">{quantities[solveFor].label}</dt>
            <dd className="font-mono text-base font-semibold">{formatSi(result[solveFor], quantities[solveFor].unit)}</dd>
            <dt className="font-medium">Power</dt>
            <dd className="font-mono">{formatSi(result.power, "W")}</dd>
          </dl>
        ) : (
          <p role="alert" className="text-status-error">
            <span className="font-medium">Cannot calculate: </span>
            {result.error.message}
          </p>
        )}
      </div>
    </section>
  );
}
