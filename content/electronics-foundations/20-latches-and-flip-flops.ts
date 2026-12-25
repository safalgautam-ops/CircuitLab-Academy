import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs, topicVideos } from "./shared";

export const latchesAndFlipFlops: LessonContent = {
  slug: "latches-and-flip-flops",
  title: "Latches and flip-flops",
  summary: "How feedback turns gates into memory: the SR latch, the D latch and the edge-triggered D flip-flop.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain how cross-coupled gates store one bit.",
    "Tell a level-sensitive latch from an edge-triggered flip-flop.",
    "Describe setup time, hold time and what goes wrong when they are violated.",
  ],
  prerequisites: ["decoders-and-multiplexers"],
  blocks: [
    {
      type: "paragraph",
      text: "Everything so far had no memory: change the inputs and the output follows. To store information, a circuit needs feedback, an output that loops back to an input. Circuits like this are called sequential, and their output depends on the past as well as the present.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Sequential logic", meaning: "Logic with memory: its output depends on what happened before, not just on the present inputs." },
        { term: "Feedback", meaning: "Connecting an output back to an input, which lets a circuit hold a value." },
        { term: "Clock", meaning: "A steady square wave that tells every flip-flop in a system when to update." },
        { term: "Clock edge", meaning: "The instant a clock goes from low to high (rising edge) or high to low (falling edge)." },
      ],
    },
    { type: "heading", text: "The SR latch" },
    {
      type: "paragraph",
      text: "Connect two NOR gates so that each one's output feeds one input of the other. With both inputs at 0, the circuit can rest in either of two stable states, Q = 1 or Q = 0, and it holds whichever one it is in. Pulsing S (set) forces Q to 1, and pulsing R (reset) forces Q to 0. Setting both at once is not allowed, because both outputs go to 0 and the final state when you release them is unpredictable.",
    },
    {
      type: "table",
      caption: "NOR SR latch",
      headers: ["S", "R", "Q next", "Meaning"],
      rows: [
        ["0", "0", "Q", "hold"],
        ["1", "0", "1", "set"],
        ["0", "1", "0", "reset"],
        ["1", "1", "?", "not allowed"],
      ],
    },
    {
      type: "reasoning",
      title: "Why the latch remembers",
      points: [
        { claim: "Each NOR output feeds the other gate.", explanation: "That loop holds whichever state it was last pushed into." },
        { claim: "S and R only push.", explanation: "A pulse on S forces Q to 1 and a pulse on R forces it to 0." },
        { claim: "With both at 0, nothing pushes.", explanation: "The feedback keeps the last state, and that is the memory." },
      ],
    },
    {
      type: "worked-example",
      title: "Tracing an SR latch",
      problem: "A NOR SR latch starts with Q = 0. The inputs (S, R) then go 10, 00, 01, 00. What is Q after each step?",
      steps: ["S = 1: set, so Q = 1", "00: hold, Q stays 1", "R = 1: reset, so Q = 0", "00: hold, Q stays 0"],
      answer: "Q goes 1, 1, 0, 0. The latch keeps its value whenever both inputs are 0.",
    },
    { type: "heading", text: "The D latch" },
    {
      type: "paragraph",
      text: "A D latch removes the forbidden state. It has a data input D and an enable input. While enable is high, Q simply follows D, so the latch is said to be transparent. When enable goes low, Q freezes at whatever D was at that moment. The weakness is that while enable is high, any glitch on D passes straight through.",
    },
    { type: "heading", text: "The edge-triggered D flip-flop" },
    {
      type: "paragraph",
      text: "A D flip-flop samples D only at the instant the clock rises and holds that value for the whole clock cycle. Internally it is two latches back to back with opposite enables, so that one of them is always closed. This is the basic storage cell of synchronous logic: every register in a processor is a row of D flip-flops sharing one clock, and the whole chip moves forward in lockstep, one clock edge at a time.",
    },
    {
      type: "diagram",
      diagram: "d-flip-flop-timing",
      alt: "A timing diagram with three rows: a clock, a data input D, and the flip-flop output Q. Dashed lines mark the rising clock edges. Q changes only at those edges, taking the value D has at that moment, and ignores a short pulse on D between edges.",
      caption: "Q copies D only at each rising clock edge. The short pulse on D between edges is ignored. This waveform is computed from a tested flip-flop model.",
    },
    {
      type: "paragraph",
      text: "The JK and T flip-flops are variations. A T (toggle) flip-flop flips its output on every active clock edge (for example every rising edge) when T is 1, which divides a frequency by two and is the basis of counters in the next lesson. Most modern designs build everything from D flip-flops.",
    },
    {
      type: "paragraph",
      text: "A flip-flop needs D to be stable for a short setup time before the clock edge and a short hold time after it. If D changes inside that window, the flip-flop can become metastable: its output hovers between 0 and 1 for an unpredictable time before settling either way. That is why signals coming from outside a chip's clock domain are passed through two flip-flops in a row, which makes it very unlikely that metastability spreads further into the chip.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Timing is an attack surface",
      text: "Clock glitching attacks inject an extra-short clock pulse so that some flip-flops capture a value before the logic feeding them has settled, violating setup time on purpose. A processor might then skip or corrupt an instruction, such as a comparison in a password or signature check. Understanding setup and hold time is what makes that attack, and the defences against it, make sense.",
    },
  ],
  resources: [refs.harrisDigital, refs.sedraSmith, topicVideos.yt_KM0DdEaY5sY, topicVideos.yt_peCh_859q7Q, topicVideos.yt_YW__GkUguMM],
  assessment: {
    title: "Checkpoint: latches and flip-flops",
    passingPercent: 75,
    questions: [
      {
        id: "sr-hold",
        type: "single-choice",
        prompt: "In a NOR SR latch with S = 0 and R = 0, the output…",
        options: [
          { id: "hold", text: "Holds its previous value" },
          { id: "zero", text: "Goes to 0" },
          { id: "one", text: "Goes to 1" },
        ],
        correctOptionId: "hold",
        explanation: "With both inputs inactive, the feedback keeps the latch in whichever state it was in.",
      },
      {
        id: "edge",
        type: "single-choice",
        prompt: "When does an edge-triggered D flip-flop update its output?",
        options: [
          { id: "edge", text: "Only at the active clock edge" },
          { id: "high", text: "Whenever the clock is high" },
          { id: "always", text: "Whenever D changes" },
        ],
        correctOptionId: "edge",
        explanation: "It samples D at the clock edge and ignores D at all other times. A D latch is the one that follows D while enabled.",
      },
      {
        id: "toggle",
        type: "single-choice",
        prompt: "A rising-edge T flip-flop with T = 1 is clocked at 1 MHz. What frequency appears at its output?",
        options: [
          { id: "half", text: "500 kHz" },
          { id: "same", text: "1 MHz" },
          { id: "double", text: "2 MHz" },
        ],
        correctOptionId: "half",
        explanation: "The output toggles once per rising clock edge, so it completes one cycle every two clock cycles.",
      },
      {
        id: "setup",
        type: "single-choice",
        prompt: "What can happen if D changes during a flip-flop's setup and hold window?",
        options: [
          { id: "metastable", text: "The output can become metastable and settle unpredictably" },
          { id: "nothing", text: "Nothing, the flip-flop ignores it" },
          { id: "damage", text: "The flip-flop is permanently damaged" },
        ],
        correctOptionId: "metastable",
        explanation: "Violating setup or hold time can leave the output between 0 and 1 for an unpredictable time.",
      },
    ],
  },
};
