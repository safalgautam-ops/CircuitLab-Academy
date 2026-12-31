import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs as ef } from "../electronics-foundations/shared";
import { ref } from "./shared";

export const clockSourcesAndPlls: LessonContent = {
  slug: "clock-sources-and-plls",
  title: "Clock sources and PLLs",
  summary: "Where a microcontroller's clocks come from: ring and crystal oscillators, phase-locked loops that multiply a crystal up to hundreds of megahertz, and the clock generators that feed each part of the chip, with the RP2350's PLL arithmetic worked through step by step.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Compare ring oscillators and crystal oscillators for accuracy, start-up and cost.",
    "Calculate a PLL output frequency and check a configuration against the RP2350's limits.",
    "Name the RP2350's main clock domains and what each one drives.",
  ],
  prerequisites: ["inside-a-microcontroller", "bare-metal-blink-lab"],
  blocks: [
    { type: "heading", text: "Every block needs a clock" },
    { type: "paragraph", text: "Digital logic moves one step on each clock edge, so the clock frequency sets how fast a core runs, how fast a UART can send, and how accurately a timer keeps time. In the bare-metal lab you ran the RP2350 on its built-in ring oscillator and found that its frequency was uncertain. Real firmware almost always switches to a crystal oscillator and multiplies it up with a phase-locked loop (PLL). That is the first thing the Pico SDK does at start-up." },
    { type: "key-terms", terms: [
      { term: "Ring oscillator (ROSC)", meaning: "An oscillator made from a loop of logic gates. Starts instantly and needs no parts, but its frequency varies with process, voltage and temperature." },
      { term: "Crystal oscillator (XOSC)", meaning: "An oscillator controlled by a quartz crystal, accurate to a few tens of parts per million. The Pico 2 W uses 12 MHz." },
      { term: "PLL", meaning: "Phase-locked loop: a circuit that produces a high, stable frequency locked to a slower reference such as a crystal." },
      { term: "VCO", meaning: "Voltage-controlled oscillator: the high-frequency oscillator inside a PLL whose speed the loop adjusts." },
      { term: "Clock generator", meaning: "A block that selects a clock source and divides it to produce one of the chip's clocks, such as clk_sys." },
      { term: "Jitter", meaning: "Small variation in the timing of each clock edge." },
    ] },
    { type: "heading", text: "Oscillators" },
    { type: "paragraph", text: "The RP2350 has three oscillators (datasheet chapter 8). The ring oscillator starts automatically when the core powers up and clocks the chip during boot; its nominal frequency is about 11 MHz but is only guaranteed to lie between 4.6 and 19.6 MHz. The crystal oscillator drives an external quartz crystal, 12 MHz on the Pico 2 W, and is accurate enough for USB and timing; it takes a short time to start and needs the crystal and two capacitors on the board. A low-power oscillator keeps the always-on timer running when most of the chip is switched off." },
    { type: "heading", text: "Multiplying with a PLL" },
    { type: "paragraph", text: "A crystal fast enough to clock a 150 MHz core directly would be expensive and power-hungry. Instead, a PLL runs its VCO at a high frequency, divides that down with a feedback divider, compares the result with the reference, and adjusts the VCO until the two match exactly. The VCO then runs at precisely FBDIV times the reference, with the crystal's accuracy. Two post dividers bring it down to the frequency you want. The RP2350 has two PLLs: PLL_SYS for the system clock and PLL_USB, usually set to 48 MHz for USB and the ADC." },
    { type: "equation", expression: "f_out = (f_ref / REFDIV) × FBDIV / (POSTDIV1 × POSTDIV2)", description: "Output frequency of an RP2350 PLL (datasheet section 8.6).", inWords: "Divide the reference by REFDIV, multiply by the feedback divider to get the VCO frequency, then divide by both post dividers.", variables: [
      { symbol: "f_ref", meaning: "reference frequency, normally the 12 MHz crystal", unit: "hertz (Hz)" },
      { symbol: "REFDIV", meaning: "reference divider, usually 1", unit: "no unit" },
      { symbol: "FBDIV", meaning: "feedback divider, 16 to 320", unit: "no unit" },
      { symbol: "POSTDIV1, POSTDIV2", meaning: "post dividers, each 1 to 7", unit: "no unit" },
    ] },
    { type: "table", caption: "RP2350 PLL limits (datasheet section 8.6)", headers: ["Quantity", "Limit"], rows: [
      ["VCO frequency (f_ref / REFDIV x FBDIV)", "750 MHz to 1600 MHz"],
      ["Reference after REFDIV", "at least 5 MHz"],
      ["FBDIV", "16 to 320 (63 to 133 with a 12 MHz crystal, to stay inside the VCO range)"],
      ["PLL_SYS output", "at most 150 MHz"],
      ["PLL_USB output", "at most 48 MHz"],
    ] },
    { type: "reasoning", title: "How to check a PLL setting", points: [
      { claim: "Work out the VCO first.", explanation: "VCO = f_ref / REFDIV x FBDIV. It must be between 750 and 1600 MHz." },
      { claim: "Then divide by both post dividers.", explanation: "Output = VCO / (POSTDIV1 x POSTDIV2), and it must not exceed the generator's maximum." },
      { claim: "Prefer a higher VCO for less jitter, a lower one for less power.", explanation: "The datasheet notes that jitter falls as the VCO frequency rises, at the cost of power, and suggests putting the larger post divider in POSTDIV1." },
    ] },
    { type: "worked-example", title: "The Pico SDK's 150 MHz setting", problem: "The Pico SDK sets PLL_SYS to a 1500 MHz VCO with POSTDIV1 = 5 and POSTDIV2 = 2, from the 12 MHz crystal with REFDIV = 1. What are FBDIV and the output frequency, and is the setting within limits?", steps: [
      "FBDIV = 1500 / 12 = 125. That is inside 63 to 133.",
      "VCO = 12 MHz x 125 = 1500 MHz, inside 750 to 1600 MHz.",
      "Output = 1500 / (5 x 2) = 150 MHz, exactly the PLL_SYS maximum.",
      "POSTDIV1 (5) is larger than POSTDIV2 (2), as the datasheet recommends for lower power.",
    ], answer: "FBDIV = 125 and the output is 150 MHz. Every value is within the datasheet's limits." },
    { type: "heading", text: "Clock generators and domains" },
    { type: "paragraph", text: "The PLLs and oscillators are clock sources. Clock generators pick one source each and divide it to make the clocks the rest of the chip uses. Each clock feeds a clock domain: all the logic that runs from it." },
    { type: "table", caption: "Main RP2350 clocks (datasheet section 8.1)", headers: ["Clock", "Drives", "Typical source with the SDK"], rows: [
      ["clk_sys", "Processors, bus fabric, memories, most registers", "PLL_SYS, 150 MHz"],
      ["clk_ref", "Watchdog and timer ticks, and the reference for measuring other clocks", "Ring oscillator at power-up, switched to the 12 MHz crystal"],
      ["clk_peri", "UART and SPI", "Typically clk_sys; can use another source so peripherals keep a steady speed when clk_sys changes"],
      ["clk_usb", "USB controller (must be 48 MHz)", "PLL_USB"],
      ["clk_adc", "ADC (must be 48 MHz)", "PLL_USB"],
      ["clk_hstx", "HSTX high-speed transmitter", "Nominally 150 MHz"],
    ] },
    { type: "paragraph", text: "Because the timers count ticks made from clk_ref, sleep_ms() keeps the same length even if you change clk_sys, while code that counts loop passes speeds up or slows down. The next lab shows this directly." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Clocks are also an attack surface. Fault injection attacks try to disturb a chip by glitching its clock or supply, and power analysis can recover secrets from tiny variations in current at each clock edge. The RP2350 counters these with hardware glitch detectors and an option to randomise the ring oscillator's frequency during boot (datasheet chapters 8 and 10). Understanding the clock tree is the starting point for understanding those defences." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Ring oscillators start instantly but are inaccurate; crystals are accurate but need external parts.",
      "A PLL multiplies the crystal: VCO = f_ref / REFDIV x FBDIV, output = VCO / (POSTDIV1 x POSTDIV2).",
      "On the RP2350 the VCO must be 750 to 1600 MHz and PLL_SYS at most 150 MHz.",
      "Clock generators feed domains; timers use clk_ref, so they keep time when clk_sys changes.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, ef.harrisDigital, ref.picoSdkGuide],
  assessment: {
    title: "Checkpoint: clocks and PLLs",
    passingPercent: 67,
    questions: [
      { id: "out", type: "numeric", prompt: "f_ref = 12 MHz, REFDIV = 1, FBDIV = 100, POSTDIV1 = 6, POSTDIV2 = 2. What is the output frequency in MHz?", unit: "MHz", answer: 100, relativeTolerance: 0, explanation: "VCO = 12 x 100 = 1200 MHz; 1200 / (6 x 2) = 100 MHz." },
      { id: "fbdiv", type: "numeric", prompt: "With a 12 MHz reference and REFDIV = 1, what FBDIV gives a 1440 MHz VCO?", unit: "", answer: 120, relativeTolerance: 0, explanation: "1440 / 12 = 120, which is inside the allowed 63 to 133." },
      { id: "usb", type: "numeric", prompt: "PLL_USB has a 1440 MHz VCO and POSTDIV1 = 6. What POSTDIV2 gives 48 MHz?", unit: "", answer: 5, relativeTolerance: 0, explanation: "1440 / 48 = 30 = 6 x 5, so POSTDIV2 = 5." },
      { id: "vco", type: "single-choice", prompt: "Is FBDIV = 150 allowed with a 12 MHz crystal and REFDIV = 1?", options: [
        { id: "a", text: "No: the VCO would be 1800 MHz, above the 1600 MHz limit" },
        { id: "b", text: "Yes: FBDIV may be up to 320" },
        { id: "c", text: "Yes, if POSTDIV1 is 7" },
      ], correctOptionId: "a", explanation: "FBDIV's own range is 16 to 320, but the VCO limit restricts it to 63 to 133 with a 12 MHz reference." },
    ],
  },
};
