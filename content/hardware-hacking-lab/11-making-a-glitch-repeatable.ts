import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const makingAGlitchRepeatable: LessonContent = {
  slug: "making-a-glitch-repeatable",
  title: "Making a glitch repeatable",
  summary: "From one lucky attempt to a result someone else can reproduce on a second board.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Sweep parameters systematically instead of trying timings at random.",
    "Decide how many successes make a finding.",
  ],
  prerequisites: ["fault-injection"],
  blocks: [
    { type: "heading", text: "A result is a rate, not an anecdote" },
    {
      type: "key-terms",
      terms: [
        { term: "Parameter sweep", meaning: "Trying a grid of timings and amplitudes in a fixed order so the result can be mapped." },
        { term: "Crash versus bypass", meaning: "Telling a reset or hang apart from a successful skip of the check." },
        { term: "Glitch detector", meaning: "A countermeasure that notices an out-of-spec supply or clock and resets or locks the device." },
        { term: "Redundancy", meaning: "Checking the same decision twice, so one corrupted result is outvoted." },
        { term: "Hardening", meaning: "Design changes that make a successful glitch rarer or useless." },
        { term: "Repeatability", meaning: "Getting the same effect again on the same setup and on another unit." },
      ],
    },
    {
      type: "paragraph",
      text: "One success on one board can be a coincidence, a damaged part, or a timing that worked once. A finding needs the same effect at the same window on more than one unit of the same revision, with a success rate you can quote. The sweep should be a grid, not a hunt: fix the amplitude, walk the delay, then change one variable. Between attempts, check that the device still boots normally, because a unit that has been glitched into a strange state will keep producing strange results and look like progress.",
    },
    {
      type: "reasoning",
      title: "What makes it a finding",
      points: [
        { claim: "The window must reproduce.", explanation: "A second unit with the same window shows the effect belongs to the design, not the sample." },
        { claim: "The effect must be the one claimed.", explanation: "A device that resets has not skipped a check, and a device that hangs has not bypassed anything." },
      ],
    },
    {
      type: "worked-example",
      title: "Forty-five in fifty",
      problem:
        "One unit gives the effect in 1 of 50 attempts at a 300 ns window. A second unit gives it in 45 of 50 at the same window. What changed, and what do you report?",
      steps: [
        "The second unit's rate is far higher, so the first unit's low rate was probably setup or contact, not the design.",
        "A quoted rate should come from the repeatable setup, with the unit and revision named.",
      ],
      answer:
        "Report the 90 per cent rate on the second unit and the revision it came from, and treat the first unit's single success as unconfirmed until it repeats.",
    },
  ],
  resources: [ref.chipwhisperer, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: repeatability",
    passingPercent: 67,
    questions: [
      {
        id: "finding",
        type: "single-choice",
        prompt: "When does a glitch become a finding?",
        options: [
          { id: "a", text: "When the same window works on more than one unit of the same revision" },
          { id: "b", text: "When it works once" },
          { id: "c", text: "When the device resets" },
        ],
        correctOptionId: "a",
        explanation: "Repeatability across units separates a design flaw from a lucky sample.",
      },
      {
        id: "sweep",
        type: "single-choice",
        prompt: "Why sweep a grid rather than hunt at random?",
        options: [
          { id: "a", text: "A fixed order maps the window and can be repeated by someone else" },
          { id: "b", text: "Random timings always fail" },
          { id: "c", text: "The device requires a grid" },
        ],
        correctOptionId: "a",
        explanation: "Systematic parameters make the result reproducible.",
      },
    ],
  },
};
