import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const measuringASimulation: LessonContent = {
  slug: "measuring-a-simulation",
  title: "Measuring a simulation",
  summary: "Probes, expressions and .meas lines: getting a number out of a waveform instead of judging it by eye.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Measure a waveform with an expression rather than a cursor.",
    "Tell average from RMS and say which one answers a heating question.",
  ],
  prerequisites: ["ac-analysis-and-the-frequency-domain"],
  blocks: [
    { type: "heading", text: "A number you can compare" },
    {
      type: "key-terms",
      terms: [
        { term: "Probe", meaning: "A recording point the simulator keeps for one node or branch." },
        { term: "Expression", meaning: "A formula over probed waveforms, such as a difference or a product, evaluated as the run proceeds." },
        { term: ".meas", meaning: "A netlist directive that extracts a named measurement, such as a maximum or a crossing time, after the run." },
        { term: "Waveform viewer", meaning: "The plot window where traces are drawn and cursors are placed." },
        { term: "Average", meaning: "The mean value of a waveform over the interval, which is what a DC meter shows." },
        { term: "RMS", meaning: "The root of the mean square, the equivalent steady value that would heat a resistor the same amount." },
      ],
    },
    {
      type: "paragraph",
      text: "A cursor on a plot gives a rough reading and no record. A .meas line gives a number with a name, which can be compared between runs and quoted in a notebook. The two statistics that get confused most often are average and RMS. For a 3.3 V square wave at 50 per cent duty, the average is 1.65 V and the RMS is 2.33 V. A DC meter reads the average; a resistor heats according to the RMS, which is why a load driven by a square wave runs hotter than its average voltage suggests.",
    },
    {
      type: "reasoning",
      title: "Choose the statistic the question needs",
      points: [
        { claim: "Heating and power need RMS.", explanation: "Power is V squared over R, and the mean of the square is what RMS reports." },
        { claim: "A DC offset or a meter reading needs the average.", explanation: "A DC meter integrates the waveform, so it settles at the mean." },
      ],
    },
    {
      type: "worked-example",
      title: "A square wave through a resistor",
      problem:
        "A 100 Ω resistor sees a 0 to 3.3 V square wave at 50 per cent duty. What power does it dissipate, and what would you get if you used the average voltage instead?",
      steps: [
        "RMS = 3.3 x square root of 0.5 = 2.33 V, so P = 2.33 squared / 100 = 54 mW.",
        "Using the average, 1.65 squared / 100 = 27 mW, which is half the real dissipation.",
      ],
      answer:
        "54 mW, twice what the average voltage predicts. Half the duty means half the time at full voltage, and power scales with the square.",
    },
  ],
  resources: [ref.ngspice, ref.ltspice],
  assessment: {
    title: "Checkpoint: measuring a simulation",
    passingPercent: 67,
    questions: [
      {
        id: "rms",
        type: "single-choice",
        prompt: "Which value decides the heating of a resistor driven by a square wave?",
        options: [
          { id: "a", text: "The RMS value" },
          { id: "b", text: "The average value" },
          { id: "c", text: "The peak value" },
        ],
        correctOptionId: "a",
        explanation: "Power follows the mean of the square, which is what RMS reports.",
      },
      {
        id: "meas",
        type: "single-choice",
        prompt: "Why prefer a .meas line to a cursor reading?",
        options: [
          { id: "a", text: "It gives a named number that can be compared between runs" },
          { id: "b", text: "It makes the simulation faster" },
          { id: "c", text: "It removes the need for a probe" },
        ],
        correctOptionId: "a",
        explanation: "A measurement directive produces a repeatable figure with a name.",
      },
    ],
  },
};
