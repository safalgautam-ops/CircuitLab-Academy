import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const findingTheDebugPort: LessonContent = {
  slug: "finding-the-debug-port",
  title: "Finding the debug port",
  summary: "Looking for the pads that carry a console, and proving what a pad is before connecting anything to it.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Identify candidate debug pads from their behaviour rather than their position.",
    "Use a meter and a scope to separate a data line from a rail.",
  ],
  prerequisites: ["locating-debug-headers-and-unpopulated-pads"],
  blocks: [
    { type: "heading", text: "Pads that talk" },
    {
      type: "key-terms",
      terms: [
        { term: "Port hunt", meaning: "The systematic search for a debug or console interface on a board." },
        { term: "Header", meaning: "A row of plated holes or pins that a connector or probe can use." },
        { term: "Pad array", meaning: "A group of unpopulated pads, often the footprint of a connector that was never fitted." },
        { term: "Idle level", meaning: "The steady voltage a line rests at when nothing is being sent, which tells you its logic family." },
        { term: "Baud sweep", meaning: "Trying a series of common baud rates until the received bytes make sense." },
        { term: "Pinout inference", meaning: "Working out which pad is which from behaviour, continuity and the datasheet." },
      ],
    },
    {
      type: "paragraph",
      text: "A debug port is usually a small group of pads near the processor, and its behaviour gives it away. A pad that sits at 3.3 V and bursts during boot is a UART transmit line. A pair that idles high and moves together is likely SWD. A pad at 0 V with continuity to the ground plane is ground, and one at a steady rail is a supply. Measure before connecting: a probe on a rail does nothing, but a probe on a pin that is actually an output can load or damage it. Power the board from its own supply and watch with a scope or a logic analyser rather than a meter alone, because a meter averages away the bursts that identify the port.",
    },
    {
      type: "reasoning",
      title: "Behaviour before position",
      points: [
        { claim: "Boot is when the port speaks.", explanation: "A console prints during start-up, so a capture from power-on shows more than one taken later." },
        { claim: "The idle level names the family.", explanation: "3.3 V idle is a 3.3 V CMOS line; 5 V idle needs a level-safe probe." },
      ],
    },
    {
      type: "worked-example",
      title: "Four pads, one port",
      problem:
        "A board has four pads in a row. At power-on, pad 1 is steady at 3.3 V, pad 2 is 0 V, pad 3 bursts at 115200 baud and pad 4 is steady at 0 V. Which is which, and what do you connect?",
      steps: [
        "Pad 1 is the supply rail and pad 2 is ground, confirmed by continuity to the ground plane.",
        "Pad 3 carries data during boot, so it is the console transmit line; pad 4 may be the receive line or an unused pin.",
      ],
      answer:
        "Ground on pad 2, the analyser input on pad 3, and the supply only as a reference. Do not drive pad 4 until its direction is known.",
    },
  ],
  resources: [ref.openocd, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: finding the port",
    passingPercent: 67,
    questions: [
      {
        id: "burst",
        type: "single-choice",
        prompt: "Which pad is most likely a console transmit line?",
        options: [
          { id: "a", text: "One that bursts during boot" },
          { id: "b", text: "One that sits at a steady 3.3 V" },
          { id: "c", text: "One with continuity to the ground plane" },
        ],
        correctOptionId: "a",
        explanation: "Data appears during start-up; a steady rail does not carry a console.",
      },
      {
        id: "idle",
        type: "single-choice",
        prompt: "What does a line's idle level tell you?",
        options: [
          { id: "a", text: "Which logic family it belongs to, and so what a safe probe is" },
          { id: "b", text: "The baud rate" },
          { id: "c", text: "The firmware version" },
        ],
        correctOptionId: "a",
        explanation: "The resting voltage identifies the signalling level.",
      },
    ],
  },
};
