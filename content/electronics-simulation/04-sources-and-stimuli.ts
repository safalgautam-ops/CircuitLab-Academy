import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const sourcesAndStimuli: LessonContent = {
  slug: "sources-and-stimuli",
  title: "Sources and stimuli",
  summary: "The source types a netlist offers, and why an unrealistically fast edge invents problems the board does not have.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Choose a source type that matches the signal you are studying.",
    "Explain how edge time sets the frequencies a simulation will show.",
  ],
  prerequisites: ["device-models-and-where-they-come-from"],
  blocks: [
    { type: "heading", text: "The stimulus is part of the circuit" },
    {
      type: "key-terms",
      terms: [
        { term: "Independent source", meaning: "A source whose value is set by you and not by anything else in the circuit." },
        { term: "PULSE source", meaning: "A source that repeats a defined waveform with stated rise, high, fall and low times." },
        { term: "PWL source", meaning: "A source defined by a list of time and value points, joined by straight lines." },
        { term: "AC source", meaning: "A source used only by the AC analysis, carrying an amplitude and phase at each frequency." },
        { term: "Edge time", meaning: "The rise or fall time of a transition, which sets the highest frequency the edge contains." },
        { term: "Source resistance", meaning: "The resistance inside a source, which limits current and forms a divider with the load." },
      ],
    },
    {
      type: "paragraph",
      text: "A simulation shows you the stimulus as much as the circuit. A 1 ns edge carries energy far above the frequencies a real driver produces, so it excites every parasitic the model contains and returns ringing that came from your own instruction. The usual estimate is a bandwidth of about 0.35 divided by the edge time, so 1 ns implies roughly 350 MHz of content while 10 ns implies 35 MHz. Set an edge the real part can produce, then tighten it only when you are studying something that needs it.",
    },
    {
      type: "reasoning",
      title: "Match the stimulus to the question",
      points: [
        { claim: "Ask what the real driver does, not what is easy to type.", explanation: "A GPIO takes a few nanoseconds; a bench generator may be faster; a slow optocoupler is far slower." },
        { claim: "Include the source resistance.", explanation: "An ideal source holds its voltage under any load, which hides the sag a real supply shows." },
      ],
    },
    {
      type: "worked-example",
      title: "The edge that invented a ring",
      problem:
        "A 3.3 V logic output drives a 20 cm trace. With a 1 ns edge the simulation rings for 30 ns after each transition. With a 10 ns edge the ring is gone. Which is right?",
      steps: [
        "A 1 ns edge has content to about 350 MHz; a 10 ns edge to about 35 MHz.",
        "The ringing sits at a frequency the slow edge does not excite, and a real GPIO of that family takes several nanoseconds.",
      ],
      answer:
        "The 10 ns edge is the honest one for that driver. The ring was a property of the stimulus, and it would have sent you hunting for a termination the board may not need.",
    },
  ],
  resources: [ref.ltspice, ref.ngspice],
  assessment: {
    title: "Checkpoint: sources and stimuli",
    passingPercent: 67,
    questions: [
      {
        id: "edge",
        type: "single-choice",
        prompt: "What does a 10 ns edge imply about the highest frequency content of that transition?",
        options: [
          { id: "a", text: "About 35 MHz, from 0.35 divided by the edge time" },
          { id: "b", text: "About 10 MHz, equal to one over the edge time" },
          { id: "c", text: "Nothing above 1 MHz" },
        ],
        correctOptionId: "a",
        explanation: "The 0.35 over edge-time estimate is the standard first approximation.",
      },
      {
        id: "ideal",
        type: "single-choice",
        prompt: "What does an ideal voltage source hide?",
        options: [
          { id: "a", text: "The sag a real supply shows when the load draws current" },
          { id: "b", text: "The circuit's ground reference" },
          { id: "c", text: "The value of the load resistor" },
        ],
        correctOptionId: "a",
        explanation: "An ideal source holds its voltage at any current, so source resistance and supply droop never appear.",
      },
    ],
  },
};
