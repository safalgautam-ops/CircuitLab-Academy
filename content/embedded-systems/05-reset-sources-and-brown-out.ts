import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const resetSourcesAndBrownOut: LessonContent = {
  slug: "reset-sources-and-brown-out",
  title: "Reset sources, power-on and brown-out",
  summary: "Why a microcontroller must start from a known state, the many things that can reset it (power-on, brown-out, the RUN pin, the watchdog, a debugger, a glitch detector), the three levels of reset in the RP2350, and how firmware finds out why it restarted.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Explain what power-on reset and brown-out detection protect against.",
    "List the RP2350's chip-level reset sources and the difference between chip, system and subsystem resets.",
    "Read the reset reason at start-up and use it to make the device behave sensibly.",
  ],
  prerequisites: ["clock-sources-and-plls", "watchdog-recovery-lab"],
  blocks: [
    { type: "heading", text: "Starting from a known state" },
    { type: "paragraph", text: "When power is first applied, the supply voltage rises from zero over a few milliseconds. Digital logic powered by a half-risen supply behaves unpredictably: registers can hold random values and the processor can run random instructions. A reset holds the chip still until power and clocks are good, then releases it so every register starts at its documented reset value. Later, other events can deliberately reset the chip to recover from trouble. Knowing which event caused a reset tells firmware a lot about what just happened." },
    { type: "key-terms", terms: [
      { term: "Reset", meaning: "Forcing logic into its defined starting state. While in reset, a block does nothing." },
      { term: "Power-on reset (POR)", meaning: "Holds the chip in reset until the core supply has risen high enough to work reliably." },
      { term: "Brown-out", meaning: "A dip in the supply voltage that is too small to switch the device off but large enough to make it unreliable." },
      { term: "Brown-out detector (BOD)", meaning: "A circuit that resets the chip if the supply falls below a safe level." },
      { term: "DVDD", meaning: "The RP2350's digital core supply, nominally 1.1 V, made by its on-chip regulator." },
      { term: "RUN pin", meaning: "The RP2350's reset input. Pulling it low resets the chip; on the Pico 2 W it is physical pin 30." },
    ] },
    { type: "heading", text: "Power-on reset and brown-out detection" },
    { type: "paragraph", text: "The RP2350's power-on reset block holds the chip in reset until DVDD rises above a threshold of nominally 0.957 V (between 0.924 V and 0.99 V) for at least a few microseconds (datasheet section 7.6.1). The brown-out detector watches DVDD while the chip runs: if it falls below a programmable threshold for long enough, the chip is reset, and released again when the supply has recovered (section 7.6.2). Without a brown-out detector, a sagging supply, such as a weak battery under load, could leave the processor running but making errors, which is far worse than a clean reset." },
    { type: "heading", text: "Chip-level reset sources" },
    { type: "paragraph", text: "The datasheet (section 7.3.3) lists the events that reset the whole chip:" },
    { type: "table", caption: "RP2350 chip-level reset sources", headers: ["Source", "When it happens"], rows: [
      ["Power-on reset", "Power is first applied"],
      ["Brown-out detection", "The core supply dips too low"],
      ["External reset (RUN pin)", "Something pulls RUN low, such as a reset button"],
      ["Debugger reset request", "A debugger connected over SWD asks for a reset"],
      ["Rescue debug port request", "A special debug request used to recover a device that will not boot normally"],
      ["Watchdog", "The watchdog times out, if configured for a chip-level reset"],
      ["SWCORE power-down", "The switched core power domain is turned off by the power manager"],
      ["Glitch detector", "The hardware glitch detectors sense a possible fault-injection attack"],
    ] },
    { type: "heading", text: "Three levels of reset" },
    { type: "list", style: "bullet", items: [
      "Chip-level reset: everything, including the power manager, restarts (the sources above).",
      "System reset: the power-on state machine (PSM) restarts a chosen set of blocks in order: oscillators, clocks, processors and so on. The watchdog normally triggers this kind of reset through the SDK.",
      "Subsystem reset: one peripheral at a time through the RESETS register, as you did when taking IO_BANK0 and PADS_BANK0 out of reset in the register labs.",
    ] },
    { type: "heading", text: "Why did I reset?" },
    { type: "paragraph", text: "The power manager's CHIP_RESET register records which chip-level source caused the last reset, one HAD_ bit per source: HAD_POR, HAD_BOR, HAD_RUN_LOW, HAD_DP_RESET_REQ, HAD_GLITCH_DETECT, several watchdog bits and others. Reading it at start-up lets firmware respond: log a brown-out (perhaps the battery is low), count watchdog resets (perhaps a bug), or raise an alarm after a glitch-detector reset. The next lab prints it." },
    { type: "reasoning", title: "How to decode a register value into causes", points: [
      { claim: "Write the value in binary or test each bit.", explanation: "Each HAD_ bit is one flag; more than one can be set." },
      { claim: "Look up each set bit's position in the register description.", explanation: "The datasheet's CHIP_RESET table gives bit numbers and names." },
      { claim: "Combine with the context.", explanation: "Firmware can also keep its own notes, such as the watchdog scratch register used in the watchdog lab." },
    ] },
    { type: "worked-example", title: "Decoding CHIP_RESET", problem: "From the SDK's register definitions, HAD_POR is bit 16 (0x00010000), HAD_BOR is bit 17 (0x00020000) and HAD_RUN_LOW is bit 18 (0x00040000). At start-up CHIP_RESET reads 0x00040000. What happened? What would 0x00020000 mean?", steps: [
      "0x00040000 has only bit 18 set, which is HAD_RUN_LOW.",
      "So the last reset came from the RUN pin being pulled low, for example by a reset button.",
      "0x00020000 has only bit 17 set: HAD_BOR, a brown-out. The supply dipped, which is worth logging and investigating.",
    ], answer: "0x00040000 means a RUN-pin reset; 0x00020000 would mean a brown-out." },
    { type: "callout", tone: "warning", title: "Reset values are not always what you need", text: "Every register has a documented reset value, but 'reset' is not always 'safe' for your circuit. For example, RP2350 GPIOs come out of reset with their pad isolation set and their outputs off. If an external transistor or relay must be off at start-up, add a pull-down resistor on its control line so it stays off before the firmware runs, and during every reset." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Resets are a security boundary. Many attacks try to disturb a chip during boot with voltage or clock glitches; brown-out detection and glitch detectors turn such disturbances into clean resets instead of skipped instructions. Firmware that logs unusual reset causes, such as repeated glitch-detector or brown-out resets, can notice an attack in progress." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Power-on reset waits for a good supply; brown-out detection resets the chip if the supply sags.",
      "The RP2350 has many chip-level reset sources, plus system (PSM) and subsystem (RESETS) resets.",
      "POWMAN's CHIP_RESET register tells firmware which source caused the last reset.",
      "Design external circuits to be safe in the reset state, before firmware runs.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, ref.picoSdkGuide],
  assessment: {
    title: "Checkpoint: resets",
    passingPercent: 67,
    questions: [
      { id: "bit", type: "numeric", prompt: "Which bit number is set in the value 0x00010000?", unit: "", answer: 16, relativeTolerance: 0, explanation: "0x00010000 = 2 to the power 16, so bit 16, which is HAD_POR in CHIP_RESET." },
      { id: "por", type: "numeric", prompt: "What is the nominal RP2350 power-on reset threshold for DVDD, in volts?", unit: "V", answer: 0.957, relativeTolerance: 0.001, explanation: "Datasheet section 7.6.1: nominally 0.957 V, between 0.924 V and 0.99 V." },
      { id: "bod", type: "single-choice", prompt: "What does a brown-out detector protect against?", options: [
        { id: "a", text: "Unreliable operation when the supply dips too low but does not switch off" },
        { id: "b", text: "Too high a supply voltage" },
        { id: "c", text: "Software crashes" },
      ], correctOptionId: "a", explanation: "A sagging supply can make logic misbehave; the BOD resets the chip cleanly instead." },
      { id: "level", type: "single-choice", prompt: "Taking IO_BANK0 out of reset through the RESETS register is which kind of reset control?", options: [
        { id: "a", text: "Subsystem reset" },
        { id: "b", text: "Chip-level reset" },
        { id: "c", text: "Power-on reset" },
      ], correctOptionId: "a", explanation: "RESETS controls individual peripherals." },
    ],
  },
};
