/**
 * Small, framework-independent models of digital timing used to draw and
 * check lesson diagrams. Signals are sampled once per time step.
 */
export type Level = 0 | 1;

/** Indices t where the clock goes from 0 (at t − 1) to 1 (at t). */
export function risingEdges(clock: readonly Level[]): number[] {
  const edges: number[] = [];
  for (let t = 1; t < clock.length; t++) if (clock[t - 1] === 0 && clock[t] === 1) edges.push(t);
  return edges;
}

/**
 * Output of an ideal positive-edge-triggered D flip-flop: at each rising clock
 * edge Q takes the value D has at that step, and holds it until the next edge.
 */
export function dFlipFlop(clock: readonly Level[], d: readonly Level[], initial: Level): Level[] {
  if (clock.length !== d.length) throw new Error("clock and d must have the same length");
  const edges = new Set(risingEdges(clock));
  const q: Level[] = [];
  let state = initial;
  for (let t = 0; t < clock.length; t++) {
    if (edges.has(t)) state = d[t] as Level;
    q.push(state);
  }
  return q;
}

/**
 * States of a serial-in shift register after each clock. The new bit enters
 * stage 0 and every stored bit moves one stage along. Starts cleared.
 */
export function shiftRegister(inputs: readonly Level[], width: number): Level[][] {
  let stages: Level[] = Array.from({ length: width }, () => 0 as Level);
  return inputs.map((bit) => {
    stages = [bit, ...stages.slice(0, width - 1)];
    return stages;
  });
}

/** A square wave of `periods` cycles, `highSteps` high out of every `periodSteps`. */
export function pulseTrain(periods: number, periodSteps: number, highSteps: number, lowFirst = 0): Level[] {
  const out: Level[] = [];
  for (let p = 0; p < periods; p++) {
    for (let s = 0; s < periodSteps; s++) out.push(s >= lowFirst && s < lowFirst + highSteps ? 1 : 0);
  }
  return out;
}
