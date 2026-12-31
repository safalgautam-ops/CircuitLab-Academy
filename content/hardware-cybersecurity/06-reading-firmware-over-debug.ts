import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const readingFirmwareOverDebug: LessonContent = {
  slug: "reading-firmware-over-debug",
  title: "Reading firmware over a debug port",
  summary: "How a debug probe can read a device's memory without desoldering anything, what limits that access, and how to tell a protected target from a working one.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain how a debug probe reads memory through the access port.",
    "Estimate the time to dump a memory region over SWD.",
    "Recognise read-out protection and other barriers to a debug read.",
  ],
  prerequisites: ["swd-on-arm-cortex-m", "jtag-chain-and-tap-states"],
  blocks: [
    { type: "heading", text: "Memory access without desoldering" },
    {
      type: "key-terms",
      terms: [
        { term: "Memory access port", meaning: "The debug component that turns debug transactions into reads and writes of the target's memory map." },
        { term: "Halt", meaning: "Stopping the core so its state and memory can be inspected." },
        { term: "Read-out protection", meaning: "A device setting that blocks debug reads of protected memory." },
        { term: "Boot ROM", meaning: "Fixed code that runs first and may enforce security checks before the application starts." },
        { term: "Debug authentication", meaning: "A challenge that must be answered before a debug port grants access." },
        { term: "Memory-mapped flash", meaning: "Flash that the core can read through ordinary addresses, so a debugger can read it too." },
      ],
    },
    {
      type: "paragraph",
      text: "A debug probe can read memory because the chip's debug logic is connected to the same bus as the processor. The probe writes an address to the memory access port, then reads the data back, one word at a time. No firmware cooperation is needed, and no desoldering, as long as the debug port is enabled and the memory is not protected. That is why an unprotected debug header is such a serious finding: it gives a complete view of the running device.",
    },
    {
      type: "paragraph",
      text: "Reading is usually done with the core halted, so the memory does not change underneath the dump. Halting is itself a side effect: a watchdog may reset the device, a motor may stop, a radio may drop a connection, and the act of halting can change the state you are trying to observe. For a clean dump, halt at a known point, read the region, and record exactly where the core was stopped. For analysis of behaviour, a trace or a logging buffer is less intrusive.",
    },
    {
      type: "table",
      caption: "What debug access can reach",
      headers: ["Target", "Access", "Barrier"],
      rows: [
        ["SRAM", "Read and write through the memory access port", "Usually open if debug is enabled"],
        ["Flash", "Read through its memory-mapped window", "Read-out protection, encryption"],
        ["Peripheral registers", "Read and write", "Some registers are write-only or have side effects"],
        ["Core registers", "Read and write", "A running core can change them immediately"],
        ["Protected key storage", "Usually blocked", "Security subsystem, debug authentication"],
      ],
    },
    {
      type: "callout",
      tone: "warning",
      title: "Reading can change the device",
      text: "A halted core stops controlling its outputs. On a device that drives a relay, a heater or a motor, that can be dangerous. Use a test device and a safe load, keep the supply current-limited, and never halt a device that is controlling something physical without a plan for what happens when it stops.",
    },
    { type: "heading", text: "Barriers you will meet" },
    {
      type: "paragraph",
      text: "The first barrier is a disabled debug port. Production firmware or a fuse can turn SWD or JTAG off, and the probe then sees no target at all. The second is read-out protection, which may let the probe connect but refuse memory reads, return zeros, or reset the device when a read is attempted. The third is debug authentication, where the port exists but requires a signed challenge or a password before granting access. Each barrier is a deliberate design decision, and each leaves a different signature in the probe's behaviour.",
    },
    {
      type: "paragraph",
      text: "Some protections erase the device when they are disabled or when a debug connection is made, so an attempt to unlock can destroy the very firmware you wanted to read. Before trying anything that might clear a protection, find out what the vendor's documentation says about the side effects, and make sure the device is expendable. A dump you cannot reproduce is worth less than a device you can still use.",
    },
    {
      type: "callout",
      tone: "security",
      title: "A protected target is a result",
      text: "If the debug port refuses access, that is evidence about the device's defences, not a failure of your work. Record the probe's messages, the protection state you can observe and the vendor's documentation. A well-documented dead end is more useful than an unrecorded attempt.",
    },
    {
      type: "reasoning",
      title: "Estimating a debug dump",
      points: [
        { claim: "Use the measured cost of one word read.", explanation: "A 32-bit access with address setup is about 90 SWD clocks." },
        { claim: "Divide the region size by four to get the word count.", explanation: "1 kB is 256 words." },
        { claim: "Divide the total clocks by the adapter speed.", explanation: "That gives seconds, before any retries or protection delays." },
      ],
    },
    {
      type: "worked-example",
      title: "Dumping 512 kB over SWD",
      problem: "A target's flash is 512 kB and each 32-bit read costs about 92 SWD clocks. The adapter runs at 1 MHz. How long does a full dump take, and how long at 4 MHz?",
      steps: [
        "512 kB = 524288 bytes = 131072 words.",
        "At 92 clocks per word: 131072 x 92 = 12058624 clocks.",
        "At 1 MHz, that is 12.06 seconds.",
        "At 4 MHz, the same clocks take 3.01 seconds, assuming the wiring supports the higher speed.",
      ],
      answer: "About 12 seconds at 1 MHz and about 3 seconds at 4 MHz. Protection checks, retries and halting add to both figures.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Record the access path",
      text: "A dump is only reproducible if the path is recorded: the probe, the adapter speed, the target voltage, the reset state, the software and the exact commands. Without those, a second person cannot tell whether a different result came from a different device or a different method.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A debug probe reads memory through the access port, without firmware help.",
        "Halting the core changes the device, so plan for what its outputs will do.",
        "Disabled debug, read-out protection and authentication are distinct barriers.",
        "Dump time is roughly word count times clocks per word divided by adapter speed.",
      ],
    },
  ],
  resources: [ref.openocd, ref.armDebug, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: reading over debug",
    passingPercent: 67,
    questions: [
      {
        id: "path",
        type: "single-choice",
        prompt: "How does a debugger read a target's memory?",
        options: [
          { id: "a", text: "Through the memory access port, one word at a time" },
          { id: "b", text: "By asking the firmware to send a file" },
          { id: "c", text: "By reading the USB descriptor" },
        ],
        correctOptionId: "a",
        explanation: "The debug access port issues bus reads without involving the application's code.",
      },
      {
        id: "time",
        type: "numeric",
        prompt: "A dump needs 131072 words at 92 clocks each, with a 2 MHz adapter. How many seconds does it take?",
        unit: "s",
        answer: 6.03,
        relativeTolerance: 0.03,
        explanation: "131072 x 92 = 12058624 clocks; at 2 MHz that is 6.03 s.",
      },
      {
        id: "halt",
        type: "single-choice",
        prompt: "What is a side effect of halting the core?",
        options: [
          { id: "a", text: "The device stops driving its outputs and a watchdog may reset it" },
          { id: "b", text: "The flash becomes read-only" },
          { id: "c", text: "The debug port closes permanently" },
        ],
        correctOptionId: "a",
        explanation: "A halted core no longer runs its control loop, which can be dangerous for connected hardware.",
      },
      {
        id: "protection",
        type: "single-choice",
        prompt: "Which behaviour suggests read-out protection rather than a disabled port?",
        options: [
          { id: "a", text: "The probe connects and identifies the core, but memory reads return zeros or fail" },
          { id: "b", text: "The probe cannot see any target at all" },
          { id: "c", text: "The target runs faster than expected" },
        ],
        correctOptionId: "a",
        explanation: "A visible target with blocked memory access points to protection, not a disconnected port.",
      },
    ],
  },
};
