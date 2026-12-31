import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const aMethodForFindingFaults: LessonContent = {
  slug: "a-method-for-finding-faults",
  title: "A method for finding faults",
  summary: "A repeatable way to move from a symptom to a root cause: reproduce, measure, form hypotheses, split the system, change one thing and confirm the fix.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Apply a structured fault-finding method to an embedded board.",
    "Classify faults by the subsystem that can cause them.",
    "Confirm a root cause instead of stopping at the first change that seems to help.",
  ],
  prerequisites: ["troubleshooting", "probing-safely"],
  blocks: [
    { type: "heading", text: "A method beats a hunch" },
    {
      type: "key-terms",
      terms: [
        { term: "Symptom", meaning: "The observable behaviour that is wrong, stated without a cause." },
        { term: "Reproduction", meaning: "A reliable way to make the symptom appear." },
        { term: "Hypothesis", meaning: "A specific, testable explanation for the symptom." },
        { term: "Bisection", meaning: "Splitting the system or the signal path in half to locate the faulty part." },
        { term: "Root cause", meaning: "The underlying reason the symptom occurs, not the first thing that made it change." },
        { term: "Regression test", meaning: "A check that the fix works and has not broken something else." },
        { term: "Latent fault", meaning: "A fault that exists but has not yet produced a visible symptom." },
      ],
    },
    {
      type: "paragraph",
      text: "A board that does not work can fail for a hundred reasons, and random probing finds them slowly. A method narrows the possibilities in a fixed order, so that every measurement either eliminates a group of causes or points to one. The method also produces a record, which is what turns a lucky repair into knowledge that helps the next board.",
    },
    {
      type: "list",
      style: "numbered",
      items: [
        "State the symptom precisely: what should happen, what happens instead, and when.",
        "Reproduce it reliably, and note the conditions under which it does not appear.",
        "Gather evidence without changing anything: supply current, rail voltages, clock, reset, bus activity.",
        "List hypotheses and order them by likelihood and by how cheaply they can be tested.",
        "Test one hypothesis at a time, changing one thing and recording the result.",
        "Bisect the remaining system: if power, clock and reset are good, move to the bus, then firmware.",
        "Confirm the root cause by reversing the change and seeing the symptom return.",
        "Fix, retest, and add a regression check so the fault cannot return unnoticed.",
      ],
    },
    {
      type: "table",
      caption: "Fault classes and their first measurements",
      headers: ["Class", "Typical symptom", "First check"],
      rows: [
        ["Power", "Nothing happens, or the board resets repeatedly", "Rail voltages and total current at the supply"],
        ["Clock", "No communication, or timing that drifts", "Clock output at the crystal or the configured pin"],
        ["Reset", "The board runs only while a button is held", "Reset pin level and the reset supervisor's output"],
        ["Bus", "A device is not detected", "Bus lines idle levels, pull-ups and activity during access"],
        ["Firmware", "The board runs but behaves wrongly", "Version, configuration and a known-good image"],
        ["Mechanical", "Intermittent faults when the board is moved", "Connectors, solder joints and flexing the board gently with power off"],
        ["Thermal", "Fails after warming up", "Freeze spray or a heat gun, used carefully, with current monitoring"],
      ],
    },
    {
      type: "paragraph",
      text: "Bisection is the core of the method because it is the fastest way to cover a large space. If the boot process has sixteen stages, testing the middle stage removes half the possibilities whichever way the result goes. The same idea applies in space: split a signal chain at its midpoint and measure there. A fault before the midpoint and a fault after it produce different results at that point, and each measurement halves the remaining work.",
    },
    {
      type: "paragraph",
      text: "Beware the first change that seems to help. A board that starts working after a connector is reseated may have a cracked solder joint, a contaminated contact or a cable that is being stressed by the case. The symptom is gone, but the cause is still there. Reversing the change and seeing the fault return is the cheapest way to confirm that the change was actually the cause, and it is the step most often skipped.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Intermittent faults and heat",
      text: "A fault that appears only when a board is warm may be a solder joint, a marginal component or a timing margin that closes with temperature. Freeze spray and hot air can locate it, but they can also damage parts and burn skin. Use them at low voltage and only on hardware you are prepared to lose.",
    },
    {
      type: "reasoning",
      title: "Splitting the search space",
      points: [
        { claim: "Count the candidate stages or nets.", explanation: "A boot chain might have 16 stages; a bus might have 8 candidate nets." },
        { claim: "Choose a test that divides them in half.", explanation: "A measurement at the midpoint tells you which half contains the fault." },
        { claim: "Repeat on the remaining half.", explanation: "The number of tests is the base-2 logarithm of the candidate count." },
      ],
    },
    {
      type: "worked-example",
      title: "Finding one bad net among 64",
      problem: "A board has 64 candidate nets in a signal path, and exactly one is broken. Each continuity test can tell you whether the break is before or after a chosen point. How many tests are needed in the worst case?",
      steps: [
        "Each test halves the remaining candidates.",
        "After one test: at most 32 remain; after two: 16; three: 8; four: 4; five: 2; six: 1.",
        "The number of tests is log base 2 of 64, which is 6.",
        "A linear search could take up to 64 tests.",
      ],
      answer: "Six tests in the worst case. The same halving applies to boot stages, firmware functions and subsystems.",
    },
    {
      type: "callout",
      tone: "application",
      title: "The fix is not the finding",
      text: "Write down what the root cause was, how it was confirmed, and what would have caught it earlier. A board that is repaired but not understood will fail again in the field, and the next person will start from zero.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "State the symptom, reproduce it and gather evidence before changing anything.",
        "Order hypotheses by likelihood and by the cost of testing them.",
        "Bisect stages and signal paths; each test halves the search space.",
        "Confirm the root cause by reversing the change, then retest and record it.",
      ],
    },
  ],
  resources: [ref.gdbManual, ref.flukeDmm, ref.armDebug],
  assessment: {
    title: "Checkpoint: fault-finding method",
    passingPercent: 67,
    questions: [
      {
        id: "first",
        type: "single-choice",
        prompt: "What should you do first when a board fails?",
        options: [
          { id: "a", text: "State the symptom and reproduce it reliably" },
          { id: "b", text: "Replace the microcontroller" },
          { id: "c", text: "Rewrite the firmware" },
        ],
        correctOptionId: "a",
        explanation: "A precise, reproducible symptom is what makes every later test meaningful.",
      },
      {
        id: "bisection",
        type: "numeric",
        prompt: "A boot chain has 16 stages and one is failing. With tests that halve the remaining stages, how many tests are needed in the worst case?",
        unit: "tests",
        answer: 4,
        relativeTolerance: 0,
        explanation: "log base 2 of 16 is 4.",
      },
      {
        id: "confirm",
        type: "single-choice",
        prompt: "How do you confirm that a change fixed the root cause?",
        options: [
          { id: "a", text: "Reverse the change and check that the fault returns" },
          { id: "b", text: "Wait a week and see" },
          { id: "c", text: "Replace another component as well" },
        ],
        correctOptionId: "a",
        explanation: "Reversing the change shows whether it was responsible rather than coincidental.",
      },
      {
        id: "thermal",
        type: "single-choice",
        prompt: "A board fails only after it warms up. Which class of fault is most likely?",
        options: [
          { id: "a", text: "A marginal joint or component whose behaviour shifts with temperature" },
          { id: "b", text: "A missing compiler flag" },
          { id: "c", text: "A wrong baud rate" },
        ],
        correctOptionId: "a",
        explanation: "Temperature-dependent faults point to joints, components or timing margins rather than configuration.",
      },
    ],
  },
};
