import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const toleranceCornersAndMonteCarlo: LessonContent = {
  slug: "tolerance-corners-and-monte-carlo",
  title: "Tolerance, corners and Monte Carlo",
  summary: "Two ways to ask what happens when the parts are not nominal, and the different question each one answers.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Tell a corner run from a Monte Carlo run by the question they answer.",
    "Compute a worst case for a two-resistor divider.",
  ],
  prerequisites: ["when-the-model-misleads-you"],
  blocks: [
    { type: "heading", text: "Nominal is a fiction too" },
    {
      type: "key-terms",
      terms: [
        { term: "Tolerance", meaning: "The range a part's value is allowed to sit in around its nominal figure." },
        { term: "Distribution", meaning: "How values are spread within that range, such as uniform or normal." },
        { term: "Corner analysis", meaning: "A run at a few extreme combinations of tolerances, chosen to test the worst case." },
        { term: "Monte Carlo analysis", meaning: "Many runs with values drawn at random from their distributions." },
        { term: "Sensitivity", meaning: "How much the output moves for a small change in one part, which says where to spend money." },
        { term: "Yield estimate", meaning: "The fraction of simulated builds that meet the specification." },
      ],
    },
    {
      type: "paragraph",
      text: "A corner run is cheap and pessimistic: pick the extreme value of every part in the direction that hurts, run it, and check the specification. It answers whether the design can fail, not how often. Monte Carlo draws many builds from the distributions and counts how many pass, which answers how likely a failure is at the cost of far more runs. A divider with two 5 per cent resistors can be checked by hand before either tool is opened, which is a good habit: the simulation then confirms the arithmetic rather than replacing it.",
    },
    {
      type: "reasoning",
      title: "Corner first, Monte Carlo when it matters",
      points: [
        { claim: "Corners catch design errors.", explanation: "If the worst-case combination fails, no distribution will save it." },
        { claim: "Monte Carlo sizes the risk.", explanation: "A design that passes corners may still fail one board in a thousand, and that is a yield question." },
      ],
    },
    {
      type: "worked-example",
      title: "A divider's worst case",
      problem:
        "A 10 V supply feeds a divider of 1 kΩ above and 1 kΩ below, both 5 per cent. The nominal output is 5 V. What are the extreme outputs, and what does that mean for a 5 per cent specification?",
      steps: [
        "Highest output: top resistor 950 Ω, bottom 1050 Ω, so 10 x 1050 / 2000 = 5.25 V.",
        "Lowest output: top 1050 Ω, bottom 950 Ω, so 10 x 950 / 2000 = 4.75 V.",
      ],
      answer:
        "5.25 V and 4.75 V, which is plus or minus 5 per cent. The divider can just meet a 5 per cent specification at the extremes, so any additional error breaks it.",
    },
  ],
  resources: [ref.ngspice, ref.ltspice],
  assessment: {
    title: "Checkpoint: tolerance",
    passingPercent: 67,
    questions: [
      {
        id: "corner",
        type: "single-choice",
        prompt: "What does a corner run tell you?",
        options: [
          { id: "a", text: "Whether the design can fail at extreme part values" },
          { id: "b", text: "How many boards per thousand will fail" },
          { id: "c", text: "The average output over production" },
        ],
        correctOptionId: "a",
        explanation: "Corners test the worst combination; the frequency of failure needs Monte Carlo.",
      },
      {
        id: "sensitivity",
        type: "single-choice",
        prompt: "What does a sensitivity result tell you?",
        options: [
          { id: "a", text: "Which part's tolerance moves the output most" },
          { id: "b", text: "The board's selling price" },
          { id: "c", text: "The simulation runtime" },
        ],
        correctOptionId: "a",
        explanation: "Sensitivity ranks the parts, so you tighten the one that matters.",
      },
    ],
  },
};
