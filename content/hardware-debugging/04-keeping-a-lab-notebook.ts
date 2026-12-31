import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const keepingALabNotebook: LessonContent = {
  slug: "keeping-a-lab-notebook",
  title: "Keeping a lab notebook that answers questions later",
  summary: "What to record so that a fault, a measurement or a working configuration can be reproduced weeks later, and how to record evidence that stands up to review.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Record a session so that another person could repeat it.",
    "Separate observations from conclusions in a written record.",
    "Use a process of elimination to narrow a fault efficiently.",
  ],
  prerequisites: ["probing-safely"],
  blocks: [
    { type: "heading", text: "The cheapest debugging tool" },
    {
      type: "key-terms",
      terms: [
        { term: "Lab notebook", meaning: "A dated record of what was tested, how, and what happened." },
        { term: "Baseline", meaning: "A known-good measurement or configuration to compare against." },
        { term: "Observation", meaning: "Something measured or seen, stated without interpretation." },
        { term: "Hypothesis", meaning: "A proposed explanation that a test can confirm or reject." },
        { term: "Change log", meaning: "A list of what was changed between attempts, one change at a time." },
        { term: "Evidence", meaning: "A capture, photograph or log that supports a conclusion and can be checked later." },
        { term: "Reproducible", meaning: "Repeatable by someone else from the record alone." },
      ],
    },
    {
      type: "paragraph",
      text: "Most debugging time is lost to memory, not to electronics. A board that worked yesterday and fails today is easy to explain if the notebook records that the only change was a different USB cable. Without that record, the same fault is investigated from scratch, and the working configuration may never be recovered. A notebook turns a pile of experiments into a sequence of evidence.",
    },
    {
      type: "paragraph",
      text: "A useful entry has a small, fixed set of fields. The date and time, the board and its serial number, the firmware version or commit, the supply settings, the test equipment and its settings, the wiring, the observation, and what was changed next. Photographs and captures go with the entry, named so they can be found. None of this takes long once it is a habit; all of it is expensive to reconstruct later.",
    },
    {
      type: "table",
      caption: "A page that can be reproduced",
      headers: ["Field", "Example", "Why it matters"],
      rows: [
        ["Identity", "Pico 2 W, board 3, firmware a1b2c3d", "The same model can behave differently, and firmware changes"],
        ["Setup", "Supply 3.3 V, limit 200 mA, probe 10x on TP4", "A measurement without its setup is not evidence"],
        ["Observation", "UART silent; current 18 mA steady", "Facts first, before any theory"],
        ["Hypothesis", "Console pin shared with the LED function", "A testable statement, not a guess"],
        ["Test and result", "Moved LED jumper; console appeared", "What confirmed or rejected the hypothesis"],
        ["Next", "Check pinmux table in datasheet", "The thread to pick up tomorrow"],
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Write the negative results too",
      text: "A test that ruled something out is as valuable as a test that found the cause. Recording that the supply, the cable and the adapter were all replaced and the fault remained saves the next person from repeating three swaps. It also stops you from revisiting a hypothesis you already rejected.",
    },
    { type: "heading", text: "Observations before explanations" },
    {
      type: "paragraph",
      text: "The most common notebook mistake is writing a conclusion where an observation belongs. \"The regulator is oscillating\" is a conclusion; \"the 3.3 V rail shows a 120 mV peak-to-peak wave at about 40 kHz with the scope on 20 MHz bandwidth limit\" is an observation, and it can be checked by someone else. Keep the two in separate lines, and let the conclusion cite the observation that supports it.",
    },
    {
      type: "paragraph",
      text: "Change one thing at a time. If a board starts working after three components are replaced and two settings changed, the cause is unknown, and the fix may not survive the next build. A notebook makes this discipline visible: each line records one change and the result that followed. When a change makes things worse, the record lets you return to the last known state instead of guessing.",
    },
    {
      type: "paragraph",
      text: "For hardware security work, the notebook also records authorisation and scope. Which device, whose device, what was permitted, and what was found. That record protects the tester and makes the findings usable by the owner. A finding without a reproducible method is a rumour; a finding with a dated record, a photograph and a capture is evidence.",
    },
    {
      type: "reasoning",
      title: "Narrowing a fault by halving",
      points: [
        { claim: "List the candidate causes or the chain of stages.", explanation: "A boot failure might have eight stages between power and the application." },
        { claim: "Test the middle of the chain first.", explanation: "A result on the middle stage rules out everything on one side of it." },
        { claim: "Repeat on the remaining half.", explanation: "Each test halves the search space, so the number of tests is the base-2 logarithm of the number of stages." },
      ],
    },
    {
      type: "worked-example",
      title: "How many tests to find the stage",
      problem: "A board's start-up path has 16 distinct stages, and exactly one of them is failing. If each test can tell you whether the fault is before or after a chosen stage, how many tests are needed in the worst case?",
      steps: [
        "Each test splits the remaining stages into two groups.",
        "After one test at most 8 stages remain, after two at most 4, after three at most 2, after four at most 1.",
        "The number of tests is log base 2 of 16, which is 4.",
        "A linear search from the first stage could take up to 16 tests.",
      ],
      answer: "Four tests in the worst case, compared with up to sixteen for a linear search. The notebook should record which stages each test eliminated.",
    },
    {
      type: "callout",
      tone: "application",
      title: "A photograph is a measurement",
      text: "Before removing a connector or moving a jumper, photograph the board. Wire colours, connector orientation and jumper positions are exactly the details that are impossible to recall later, and a photograph with a date is faster than any written description.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Record identity, setup, observation, hypothesis, test and next step for every session.",
        "Keep observations separate from conclusions, and cite the evidence.",
        "Change one thing at a time and record negative results.",
        "A halving search finds a fault in log2(n) tests instead of n.",
      ],
    },
  ],
  resources: [ref.sf_how_to_power_a_project, ref.gdbManual, ref.flukeDmm],
  assessment: {
    title: "Checkpoint: the lab notebook",
    passingPercent: 67,
    questions: [
      {
        id: "observation",
        type: "single-choice",
        prompt: "Which of these is an observation rather than a conclusion?",
        options: [
          { id: "a", text: "The 3.3 V rail shows 120 mV peak to peak at about 40 kHz" },
          { id: "b", text: "The regulator is oscillating" },
          { id: "c", text: "The board is badly designed" },
        ],
        correctOptionId: "a",
        explanation: "A measurement with its conditions is an observation; the others are interpretations.",
      },
      {
        id: "halving",
        type: "numeric",
        prompt: "A start-up path has 32 stages and one is failing. With tests that split the remaining stages in half, how many tests are needed in the worst case?",
        unit: "tests",
        answer: 5,
        relativeTolerance: 0,
        explanation: "log base 2 of 32 is 5.",
      },
      {
        id: "changes",
        type: "single-choice",
        prompt: "Why change only one thing at a time?",
        options: [
          { id: "a", text: "So the result can be attributed to that change" },
          { id: "b", text: "Because instruments cannot measure two changes" },
          { id: "c", text: "Because it makes the notebook shorter" },
        ],
        correctOptionId: "a",
        explanation: "With several simultaneous changes, you cannot tell which one caused the result.",
      },
      {
        id: "negative",
        type: "single-choice",
        prompt: "Why record a test that ruled out a cause?",
        options: [
          { id: "a", text: "It stops the same hypothesis being tested again and narrows the search" },
          { id: "b", text: "It proves the board is working" },
          { id: "c", text: "It is required only for security work" },
        ],
        correctOptionId: "a",
        explanation: "Negative results are evidence that removes candidates from the search.",
      },
    ],
  },
};
