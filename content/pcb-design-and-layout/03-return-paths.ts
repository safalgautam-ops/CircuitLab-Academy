import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const returnPaths: LessonContent = {
  slug: "return-paths",
  title: "Return paths",
  summary: "Current comes back, and the route it takes decides how quiet the board is.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain why a signal's return current matters as much as the signal.",
    "Say what goes wrong when a trace crosses a split plane.",
  ],
  prerequisites: ["the-stackup"],
  blocks: [
    { type: "heading", text: "The other half of every circuit" },
    {
      type: "key-terms",
      terms: [
        { term: "Return path", meaning: "The route current takes back to its source, which is as real as the outward route." },
        { term: "Reference plane", meaning: "The solid copper layer a trace is measured against and which carries its return current." },
        { term: "Ground plane", meaning: "A continuous copper area connected to the 0 V node, used as reference and return." },
        { term: "Split plane", meaning: "A plane divided into regions at different voltages, with no return current under the gap." },
        { term: "Stitching via", meaning: "A via joining ground areas on different layers so they act as one conductor." },
        { term: "Loop area", meaning: "The area enclosed by the outward and return paths, which sets radiation and pickup." },
      ],
    },
    {
      type: "paragraph",
      text: "At high frequency the return current does not wander; it flows in the plane directly under the trace, because that is the path of least impedance. Keep the plane continuous and the loop is only as tall as the dielectric. Cut it, and the current has to detour around the gap, which grows the loop, raises inductance and radiates. A signal crossing a split plane is therefore in trouble even though its own trace never breaks, and the fix is to move the crossing, bridge the split with stitching vias, or route the signal on a layer with a continuous plane beneath it.",
    },
    {
      type: "reasoning",
      title: "Loop area is the whole story",
      points: [
        { claim: "The return follows the signal.", explanation: "It takes the lowest impedance path, which at high frequency is the plane under the trace." },
        { claim: "A gap forces a detour.", explanation: "The detour adds area, and area is what radiates and picks up." },
      ],
    },
    {
      type: "worked-example",
      title: "Twenty-five times the loop",
      problem:
        "A 50 mm signal runs 5 mm above its return path instead of 0.2 mm. How much larger is the enclosed area, and what does that mean?",
      steps: [
        "Area is length times separation, so the ratio is 5 / 0.2 = 25.",
        "The loop is 25 times larger, so its radiation and pickup rise with it.",
      ],
      answer:
        "25 times the area. Bringing the return close is the cheapest quieting change on any board.",
    },
  ],
  resources: [ref.tiEmiDesign, ref.ipc2221],
  assessment: {
    title: "Checkpoint: return paths",
    passingPercent: 67,
    questions: [
      {
        id: "split",
        type: "single-choice",
        prompt: "Why does a trace crossing a split plane get into trouble?",
        options: [
          { id: "a", text: "Its return current has to detour around the gap, growing the loop" },
          { id: "b", text: "The trace itself breaks" },
          { id: "c", text: "The plane short-circuits the signal" },
        ],
        correctOptionId: "a",
        explanation: "The trace is continuous; the return path is not.",
      },
      {
        id: "stitch",
        type: "single-choice",
        prompt: "What does a stitching via do?",
        options: [
          { id: "a", text: "Joins ground areas on different layers" },
          { id: "b", text: "Connects a signal to the plane" },
          { id: "c", text: "Adds a test point" },
        ],
        correctOptionId: "a",
        explanation: "Stitching makes separate pours behave as one ground.",
      },
    ],
  },
};
