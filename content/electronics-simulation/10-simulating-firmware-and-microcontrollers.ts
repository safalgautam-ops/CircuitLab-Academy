import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const simulatingFirmwareAndMicrocontrollers: LessonContent = {
  slug: "simulating-firmware-and-microcontrollers",
  title: "Simulating firmware and microcontrollers",
  summary: "What an instruction set simulator knows, what it does not, and how firmware-in-the-loop testing fits a real board.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Separate instruction-level correctness from peripheral and timing behaviour.",
    "Say when a firmware-in-the-loop test is worth the setup.",
  ],
  prerequisites: ["digital-and-mixed-signal-simulation"],
  blocks: [
    { type: "heading", text: "The instructions are the easy part" },
    {
      type: "key-terms",
      terms: [
        { term: "Instruction set simulator", meaning: "A program that executes a microcontroller's instructions and models its memory map." },
        { term: "Peripheral model", meaning: "A simulation of a timer, UART or ADC that responds to register writes the way the real block does." },
        { term: "Cycle accuracy", meaning: "Whether the model reproduces the exact number of clocks each instruction and bus access takes." },
        { term: "Trace", meaning: "A recorded sequence of executed instructions or bus accesses, used to see what the code did." },
        { term: "Firmware-in-the-loop", meaning: "Running the real firmware against a simulated or connected circuit instead of a board." },
        { term: "Real-time constraint", meaning: "A deadline the system must meet, which a simulator only shows if its timing model is good enough." },
      ],
    },
    {
      type: "paragraph",
      text: "An instruction set simulator gets the arithmetic and the control flow exactly right, which makes it excellent for testing a protocol parser or a state machine. It usually knows nothing about the pin, the bus capacitance or the sensor on the other end, so a driver can pass there and fail on hardware. A peripheral model closes part of that gap by answering register reads and raising interrupts, and cycle accuracy closes the timing part. Firmware-in-the-loop goes further and runs the real binary against a simulated circuit, which is the only way to catch a bug that lives in the interaction rather than in either side.",
    },
    {
      type: "reasoning",
      title: "Decide what the test is really checking",
      points: [
        { claim: "Logic bugs die in an instruction set simulator.", explanation: "Parsing, arithmetic, state transitions and bounds are all visible without any hardware." },
        { claim: "Timing bugs need a model that has time.", explanation: "A setup or hold violation exists only if the simulated peripheral takes the same clocks the real one does." },
      ],
    },
    {
      type: "worked-example",
      title: "The driver that passed and failed",
      problem:
        "A sensor driver passes every test in an instruction set simulator. On the board it reads the device ID correctly but every measurement is stale by one sample. What did the simulator miss?",
      steps: [
        "The driver reads the data register before the conversion-complete flag, which works when the model returns data instantly.",
        "The real part needs a conversion time, so the read returns the previous sample until the flag is polled.",
      ],
      answer:
        "A timing interaction the simulator never modelled. A peripheral model with the conversion delay, or firmware-in-the-loop, would have shown the stale read.",
    },
  ],
  resources: [ref.ngspice, ref.openocd],
  assessment: {
    title: "Checkpoint: firmware simulation",
    passingPercent: 67,
    questions: [
      {
        id: "iss",
        type: "single-choice",
        prompt: "What does an instruction set simulator model well?",
        options: [
          { id: "a", text: "Arithmetic, memory and control flow" },
          { id: "b", text: "The analogue behaviour of a sensor" },
          { id: "c", text: "The capacitance of a pin" },
        ],
        correctOptionId: "a",
        explanation: "It executes instructions against a memory map; the physical world is outside it.",
      },
      {
        id: "fil",
        type: "single-choice",
        prompt: "What does firmware-in-the-loop add?",
        options: [
          { id: "a", text: "The real binary running against a simulated or connected circuit" },
          { id: "b", text: "A faster compiler" },
          { id: "c", text: "A guarantee that no bug remains" },
        ],
        correctOptionId: "a",
        explanation: "It tests the interaction between the firmware and the rest of the system.",
      },
    ],
  },
};
