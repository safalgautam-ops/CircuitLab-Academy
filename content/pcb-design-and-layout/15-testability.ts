import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const testability: LessonContent = {
  slug: "testability",
  title: "Testability",
  summary: "Test points, beds of nails and boundary scan: designing a board so it can be proved working.",
  estimatedMinutes: 18,
  reviewStatus: "reviewed",
  objectives: [
    "Choose a test access method for a given volume.",
    "Explain what boundary scan reaches that a probe cannot.",
  ],
  prerequisites: ["thermal-design"],
  blocks: [
    { type: "heading", text: "If you cannot reach it, you cannot test it" },
    {
      type: "key-terms",
      terms: [
        { term: "Test point", meaning: "A pad reserved for a probe or a fixture pin, with no other purpose." },
        { term: "Bed of nails", meaning: "A fixture with spring pins that contact every test point at once." },
        { term: "Flying probe", meaning: "A machine that moves a few probes to test points in sequence, used for low volume." },
        { term: "Boundary scan", meaning: "A JTAG feature that drives and reads a chip's pins from inside, without physical probes." },
        { term: "Test coverage", meaning: "The share of a board's nets and functions a test actually checks." },
        { term: "Test coupon", meaning: "A strip on the panel with the same features as the board, used to check the process." },
      ],
    },
    {
      type: "paragraph",
      text: "Access decides the test, not the other way round. A bed of nails is fast and needs a test point on every net, which crowds a dense board; a flying probe needs fewer points and is slower, which suits prototypes; boundary scan needs no points at all but only reaches nets connected to a supporting chip. Coverage is the number to argue about: a test that checks power rails and nothing else will pass a board with a missing signal. Add the test points while placing, because retrofitting them afterwards costs a board revision.",
    },
    {
      type: "reasoning",
      title: "Volume picks the fixture",
      points: [
        { claim: "High volume pays for a fixture.", explanation: "A bed of nails costs more to build and far less per board." },
        { claim: "Boundary scan needs the chip's support.", explanation: "It can only test the pins its JTAG chain can reach." },
      ],
    },
    {
      type: "worked-example",
      title: "Sixty per cent is not a test",
      problem:
        "A prototype test checks power rails and the main clock, which covers 60 per cent of the board's nets. A batch ships and a memory data line is found open. What was missing?",
      steps: [
        "The test never touched the memory bus, so an open data line passed inspection.",
        "Coverage has to include every net that can fail silently, or the test reports confidence it has not earned.",
      ],
      answer:
        "Coverage of the data bus, through test points or boundary scan. The remaining 40 per cent was where the fault lived.",
    },
  ],
  resources: [ref.ipc2221, ref.oshPark],
  assessment: {
    title: "Checkpoint: testability",
    passingPercent: 67,
    questions: [
      {
        id: "fixture",
        type: "single-choice",
        prompt: "Which method suits high volume?",
        options: [
          { id: "a", text: "A bed of nails, with a test point on every net" },
          { id: "b", text: "A flying probe" },
          { id: "c", text: "Visual inspection only" },
        ],
        correctOptionId: "a",
        explanation: "The fixture cost is amortised over many boards.",
      },
      {
        id: "boundary",
        type: "single-choice",
        prompt: "What limits boundary scan?",
        options: [
          { id: "a", text: "It only reaches pins its JTAG chain supports" },
          { id: "b", text: "It needs a test point on every net" },
          { id: "c", text: "It cannot test power" },
        ],
        correctOptionId: "a",
        explanation: "The scan chain defines the reachable pins.",
      },
    ],
  },
};
