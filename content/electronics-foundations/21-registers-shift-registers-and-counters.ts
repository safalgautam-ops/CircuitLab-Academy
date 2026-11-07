import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs, topicVideos, tutorials } from "./shared";

export const registersShiftRegistersAndCounters: LessonContent = {
  slug: "registers-shift-registers-and-counters",
  title: "Registers, shift registers and counters",
  summary: "Rows of flip-flops that store words, move bits serially, and count clock pulses.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Describe a parallel register and a shift register.",
    "Explain how serial-in parallel-out and parallel-in serial-out conversion works.",
    "Build a binary counter from toggle flip-flops and use it as a frequency divider.",
  ],
  prerequisites: ["latches-and-flip-flops"],
  blocks: [
    {
      type: "paragraph",
      text: "One flip-flop stores one bit. Put several side by side on a common clock and you have a register that stores a whole word. Connect them in different ways and the same flip-flops can shift data in and out one bit at a time, or count.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Register", meaning: "A row of flip-flops that stores a group of bits, such as one byte, all updated on the same clock edge." },
        { term: "Shift register", meaning: "A register where each clock edge moves every bit one place along, so data can go in or out one bit at a time." },
        { term: "Counter", meaning: "A chain of flip-flops that counts clock pulses in binary." },
        { term: "Frequency divider", meaning: "A circuit whose output repeats a fixed number of times slower than its input." },
      ],
    },
    { type: "heading", text: "Registers" },
    {
      type: "paragraph",
      text: "An 8-bit register is eight D flip-flops with a shared clock. On each clock edge, all eight capture their inputs at once. A processor's registers, the configuration registers of a peripheral, and the output latch of a GPIO port are all built this way. When a datasheet lists a register at some address with named bit fields, it is describing a row of flip-flops like this.",
    },
    { type: "heading", text: "Shift registers" },
    {
      type: "paragraph",
      text: "Chain the flip-flops so each one's output feeds the next one's input, and every clock edge moves the stored bits one place along. Feed bits in at one end and after eight clocks you have a full byte available on eight parallel outputs. That is serial-in, parallel-out (SIPO). Load all eight bits at once and clock them out of the last stage one at a time, and you have parallel-in, serial-out (PISO).",
    },
    {
      type: "table",
      caption: "Shifting the bits 1, 0, 1, 1 into a 4-bit register that starts at 0000. Each clock moves every bit one stage along, so the first bit entered travels down the chain and reaches Q3 on the fourth clock.",
      headers: ["Clock", "Bit in", "Q0", "Q1", "Q2", "Q3"],
      rows: [
        ["1", "1", "1", "0", "0", "0"],
        ["2", "0", "0", "1", "0", "0"],
        ["3", "1", "1", "0", "1", "0"],
        ["4", "1", "1", "1", "0", "1"],
      ],
    },
    {
      type: "paragraph",
      text: "This is exactly what serial protocols do. SPI is essentially two shift registers, one in each device, connected in a loop and clocked together. A common chip such as the 74HC595 is a SIPO shift register with an output latch, used to drive eight outputs from three microcontroller pins, and boards often chain several of them for LED displays.",
    },
    { type: "heading", text: "Counters" },
    {
      type: "paragraph",
      text: "Feed a clock into a toggle flip-flop and its output runs at half the clock frequency. Feed that output into a second toggle flip-flop and you get a quarter. A chain of n stages counts in binary from 0 to 2ⁿ − 1 and then wraps around, and its last stage divides the input frequency by 2ⁿ. In a simple ripple counter each stage clocks the next, so the stages change one after another, briefly showing wrong values. Synchronous counters clock every stage together to avoid that. Adding logic that resets the count at a chosen value gives a modulo-N counter, such as a decade counter that counts 0 to 9.",
    },
    {
      type: "reasoning",
      title: "Why each stage halves the frequency",
      points: [
        { claim: "A toggle flip-flop changes once per clock cycle.", explanation: "It takes two clock cycles to complete one cycle of its own." },
        { claim: "Stages multiply.", explanation: "Each stage halves the frequency again, so n stages divide by 2ⁿ." },
        { claim: "32 768 is a power of two.", explanation: "That is what makes an exact one-second tick possible with a simple chain." },
      ],
    },
    {
      type: "worked-example",
      title: "A one-second tick from a watch crystal",
      problem: "Watches use a 32 768 Hz crystal. How many divide-by-two stages give exactly one pulse per second?",
      steps: ["32 768 = 2¹⁵", "15 stages divide by 2¹⁵ = 32 768", "32 768 Hz / 32 768 = 1 Hz"],
      answer: "15 stages. That is why this odd-looking frequency is used.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Shift registers and counters on targets",
      text: "SPI flash chips, which hold the firmware on many devices, are read with exactly this shift-register mechanism, so understanding it makes dumping flash with a clip and a programmer far less mysterious. JTAG is also built from shift registers: its boundary-scan chain lets you read and drive a chip's pins through four wires. Counters appear as timers and watchdogs inside microcontrollers, and a watchdog that resets the chip when its count runs out is something you often have to account for while debugging.",
    },
  ],
  resources: [refs.harrisDigital, tutorials.sf_shift_registers, topicVideos.yt_CiMaWbz_6E8, topicVideos.yt_exGEmA67dNc],
  assessment: {
    title: "Checkpoint: registers and counters",
    passingPercent: 75,
    questions: [
      {
        id: "sipo",
        type: "single-choice",
        prompt: "A serial-in, parallel-out shift register…",
        options: [
          { id: "sipo", text: "Takes bits in one at a time and presents them all at once on parallel outputs" },
          { id: "piso", text: "Loads all bits at once and sends them out one at a time" },
          { id: "count", text: "Counts clock pulses" },
        ],
        correctOptionId: "sipo",
        explanation: "Bits shift in one per clock, and after n clocks all n are available in parallel.",
      },
      { id: "count-range", type: "numeric", prompt: "What is the highest value a 4-bit binary counter reaches before wrapping to 0?", unit: "", answer: 15, relativeTolerance: 0, explanation: "2⁴ − 1 = 15." },
      {
        id: "divider",
        type: "numeric",
        prompt: "A 1 MHz clock drives a 4-stage binary ripple counter. What frequency comes out of the last stage, in kilohertz?",
        unit: "kHz",
        answer: 62.5,
        relativeTolerance: 0.01,
        explanation: "Four stages divide by 2⁴ = 16, and 1 MHz / 16 = 62.5 kHz.",
      },
      {
        id: "spi",
        type: "single-choice",
        prompt: "SPI communication is essentially built from…",
        options: [
          { id: "shift", text: "Shift registers in each device, clocked together" },
          { id: "adders", text: "Chains of full adders" },
          { id: "decoders", text: "Decoders and multiplexers only" },
        ],
        correctOptionId: "shift",
        explanation: "Each SPI device shifts bits out on one line and in on another, in step with the shared clock.",
      },
    ],
  },
};
