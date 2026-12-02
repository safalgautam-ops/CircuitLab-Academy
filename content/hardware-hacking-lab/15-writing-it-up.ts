import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const writingItUp: LessonContent = {
  slug: "writing-it-up",
  title: "Writing it up",
  summary: "A finding, its impact, the steps that reproduce it and the version that fixes it: the page the owner can act on.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Structure a finding so another engineer can reproduce it.",
    "Explain why an advisory names the fixed version.",
  ],
  prerequisites: ["responsible-disclosure-and-legal-scope"],
  blocks: [
    { type: "heading", text: "Write for the person who has to fix it" },
    {
      type: "key-terms",
      terms: [
        { term: "Finding", meaning: "A specific weakness, with the device, version and conditions in which it was observed." },
        { term: "Impact", meaning: "What an attacker gains by using the finding, stated in terms of the owner's assets." },
        { term: "Reproduction steps", meaning: "The ordered actions that make the finding appear, precise enough to repeat." },
        { term: "Remediation", meaning: "The change that removes the weakness, or reduces it to an accepted level." },
        { term: "Advisory", meaning: "The published note describing the finding, its impact, the fix and the versions affected." },
        { term: "Disclosure timeline", meaning: "The agreed dates for telling the vendor, agreeing a fix and publishing." },
      ],
    },
    {
      type: "paragraph",
      text: "A finding is not a story about what you did; it is a set of conditions someone else can recreate. Name the hardware revision and firmware version, give the steps in order, and state what you observed separately from what you concluded. Impact should be written in the owner's terms: an open console matters because it gives a shell with factory credentials, not because it was interesting. The advisory names the fixed version so an owner can decide whether their unit is protected, while holding back the detail that would mainly help someone repeat the attack.",
    },
    {
      type: "reasoning",
      title: "Separate observation from conclusion",
      points: [
        { claim: "Observations survive review.", explanation: "A capture or a voltage is a fact that can be checked; a diagnosis is a claim that can be argued." },
        { claim: "The fix is the deliverable.", explanation: "An owner needs to know what to change and how to tell whether it worked." },
      ],
    },
    {
      type: "worked-example",
      title: "The advisory that said too little",
      problem:
        "An advisory says a doorbell has an open debug console and that customers should update. It names no version. What is missing, and why does it matter?",
      steps: [
        "Without a fixed version, an owner cannot tell whether the update they have includes the fix.",
        "Without the affected versions, a reader cannot tell whether their unit was ever vulnerable.",
      ],
      answer:
        "Both version ranges. The advisory has to connect the finding to the builds it applies to and to the build that removes it.",
    },
  ],
  resources: [ref.fccPart15B, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: writing it up",
    passingPercent: 67,
    questions: [
      {
        id: "repro",
        type: "single-choice",
        prompt: "What makes reproduction steps useful?",
        options: [
          { id: "a", text: "They name the version and the ordered actions precisely enough to repeat" },
          { id: "b", text: "They describe how clever the attack was" },
          { id: "c", text: "They omit the setup to protect the tester" },
        ],
        correctOptionId: "a",
        explanation: "Another engineer must be able to make the finding appear.",
      },
      {
        id: "fixed",
        type: "single-choice",
        prompt: "Why does an advisory name the fixed version?",
        options: [
          { id: "a", text: "It tells an owner whether their unit is protected" },
          { id: "b", text: "It proves the tester had permission" },
          { id: "c", text: "It replaces reproduction steps" },
        ],
        correctOptionId: "a",
        explanation: "The fixed version is the actionable part for the owner.",
      },
    ],
  },
};
