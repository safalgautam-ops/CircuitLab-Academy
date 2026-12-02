import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const attachingAnSwdProbe: LessonContent = {
  slug: "attaching-an-swd-probe",
  title: "Attaching an SWD probe",
  summary: "Connecting to a Cortex-M debug port, reading the identity, and telling a working link from a protected one.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Connect SWD without damaging the target.",
    "Tell a failed connection from a successful one that is blocked by read-out protection.",
  ],
  prerequisites: ["swd-and-jtag-probes"],
  blocks: [
    { type: "heading", text: "A link is not access" },
    {
      type: "key-terms",
      terms: [
        { term: "SWD header", meaning: "The pads or connector carrying serial wire clock, data, ground and often a reference voltage." },
        { term: "Debug probe", meaning: "The hardware that speaks SWD or JTAG to the target on behalf of the debugger." },
        { term: "Read-out protection", meaning: "A device setting that blocks reading flash and memory through the debug port." },
        { term: "Mass erase", meaning: "A command that wipes the device, often clearing read-out protection as a side effect." },
        { term: "Halt", meaning: "Stopping the core at an instruction so its registers and memory can be examined." },
        { term: "Memory map", meaning: "The table of which address ranges hold flash, RAM and peripherals." },
      ],
    },
    {
      type: "paragraph",
      text: "Connect ground first, then the reference voltage if the probe needs it, then clock and data. A probe that connects and reports an identity has won the link; it has not won access. Read-out protection can leave the identity readable while every memory access fails, which looks like a broken probe if you do not expect it. Mass erase may clear the protection, at the cost of the firmware, so it is a decision to take deliberately and to record. Check the target's logic level before the first connection, because an SWD probe set for 5 V on a 3.3 V part is a good way to damage a pin.",
    },
    {
      type: "reasoning",
      title: "Separate the three failures",
      points: [
        { claim: "No identity means the link is wrong.", explanation: "Wiring, ground, clock speed or the target being held in reset." },
        { claim: "Identity but no memory means protection.", explanation: "The port works and the device refuses reads, which is a policy result, not a wiring fault." },
      ],
    },
    {
      type: "worked-example",
      title: "The probe that read the ID",
      problem:
        "OpenOCD reports the expected Cortex-M identity but every memory read returns an error. The wiring has been checked twice. What is the likely cause, and what are the options?",
      steps: [
        "A correct identity proves clock, data and ground are working.",
        "Refused reads with a working link are the signature of read-out protection.",
      ],
      answer:
        "Read-out protection. The choices are a different technique, such as a glitch or a chip-off read, or a mass erase that wipes the device and clears the protection.",
    },
  ],
  resources: [ref.openocd, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: SWD",
    passingPercent: 67,
    questions: [
      {
        id: "id",
        type: "single-choice",
        prompt: "A probe reads the correct identity but no memory. What does that mean?",
        options: [
          { id: "a", text: "The link works and read-out protection is blocking access" },
          { id: "b", text: "The ground wire is missing" },
          { id: "c", text: "The probe is broken" },
        ],
        correctOptionId: "a",
        explanation: "Identity proves the link; refused memory reads show the protection.",
      },
      {
        id: "erase",
        type: "single-choice",
        prompt: "What does a mass erase cost?",
        options: [
          { id: "a", text: "The device's firmware, which is wiped" },
          { id: "b", text: "Nothing, it only clears the lock" },
          { id: "c", text: "The debug port stops working permanently" },
        ],
        correctOptionId: "a",
        explanation: "Clearing protection by erasing also destroys the image you wanted.",
      },
    ],
  },
};
