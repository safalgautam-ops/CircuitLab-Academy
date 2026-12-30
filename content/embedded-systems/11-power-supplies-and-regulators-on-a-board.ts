import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs as ef } from "../electronics-foundations/shared";
import { ref } from "./shared";

export const boardPowerSupplies: LessonContent = {
  slug: "power-supplies-and-regulators-on-a-board",
  title: "Power supplies and regulators on a board",
  summary: "Follow the power from a USB cable or battery to the chip's core. Learn what each rail is for, why a linear regulator gets hot while a switching regulator stays cool, how much power each wastes, and why decoupling capacitors and power sequencing matter.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Name the voltage rails on a typical microcontroller board and what each one feeds.",
    "Compare a linear regulator and a switching regulator for efficiency and heat.",
    "Explain the job of decoupling capacitors and why power sequencing matters.",
  ],
  prerequisites: ["inside-a-microcontroller", "linear-regulators-and-ldos", "switching-regulators"],
  blocks: [
    { type: "heading", text: "Every board is a chain of rails" },
    { type: "paragraph", text: "A microcontroller does not run from one voltage. On a Pico 2 W, USB provides about 5 V, a regulator makes 3.3 V for the pins and the external flash, and inside the RP2350 another regulator makes about 1.1 V for the processor core. Each of these voltages is called a rail. A rail has a name, a voltage, a maximum current and a job. Understanding the chain explains most power problems before you reach for a meter." },
    { type: "key-terms", terms: [
      { term: "Rail", meaning: "One power supply net at a particular voltage, such as 5 V, 3.3 V or 1.1 V." },
      { term: "Regulator", meaning: "A circuit that holds an output voltage steady while the input and the load change." },
      { term: "LDO", meaning: "Low-dropout linear regulator: a regulator that behaves like a controlled resistor and needs only a small voltage difference to work." },
      { term: "Switching regulator", meaning: "A regulator that switches energy into an inductor or capacitor many times a second. It is efficient but noisier." },
      { term: "Dropout voltage", meaning: "The smallest difference between input and output at which an LDO can still regulate." },
      { term: "Efficiency", meaning: "Useful output power divided by input power, as a percentage." },
      { term: "Decoupling capacitor", meaning: "A small capacitor placed close to a chip to supply short current pulses and keep the rail steady." },
      { term: "Power sequencing", meaning: "The order in which rails come up and go down, which some chips require." },
    ] },
    { type: "heading", text: "Linear regulators turn excess voltage into heat" },
    { type: "paragraph", text: "A linear regulator works by dropping the extra voltage across a transistor, like a valve. Its output is smooth and quiet, and it needs few external parts. But the current that flows through the load also flows through the regulator, so the power it wastes is the voltage difference times the current. If the difference is large, the heat is large. A 12 V to 3.3 V linear supply at 500 mA wastes 4.35 W, which needs a heatsink and is unacceptable in a small box." },
    { type: "equation", expression: "P_loss = (V_in - V_out) × I_out", description: "Power wasted as heat in a linear regulator.", inWords: "Subtract the output voltage from the input voltage, then multiply by the output current.", variables: [
      { symbol: "V_in", meaning: "the regulator's input voltage", unit: "volts (V)" },
      { symbol: "V_out", meaning: "the regulated output voltage", unit: "volts (V)" },
      { symbol: "I_out", meaning: "the current the load draws", unit: "amperes (A)" },
      { symbol: "P_loss", meaning: "heat produced by the regulator", unit: "watts (W)" },
    ] },
    { type: "equation", expression: "efficiency = P_out / P_in × 100%", description: "Efficiency of any regulator.", inWords: "Divide the useful output power by the input power and multiply by 100.", variables: [
      { symbol: "P_out", meaning: "V_out times I_out, the power delivered to the load", unit: "watts (W)" },
      { symbol: "P_in", meaning: "V_in times I_in, the power taken from the source", unit: "watts (W)" },
    ] },
    { type: "reasoning", title: "How to choose a regulator", points: [
      { claim: "Work out the power the load needs.", explanation: "Add the current of every part on the rail, including LEDs and sensors." },
      { claim: "Compare the heat each option produces.", explanation: "An LDO is simple but wastes the voltage difference as heat; a switcher is efficient but adds noise and complexity." },
      { claim: "Leave margin on current and temperature.", explanation: "A regulator run near its limit will shut down or fail early, especially in a warm enclosure." },
    ] },
    { type: "worked-example", title: "12 V to 3.3 V at 200 mA", problem: "A board takes 12 V in and needs 3.3 V at 200 mA. Compare an LDO with a buck converter that is 90 percent efficient. How much heat does each produce?", steps: [
      "Load power = 3.3 V x 0.2 A = 0.66 W.",
      "LDO loss = (12 - 3.3) x 0.2 = 1.74 W. Its efficiency is 0.66 / (0.66 + 1.74) = 27.5 percent.",
      "Buck input power = 0.66 / 0.90 = 0.733 W, so its loss is 0.733 - 0.66 = 0.073 W.",
      "The LDO wastes about 24 times as much heat as the buck converter.",
      "A small LDO in a plastic package would overheat; the buck converter would stay cool.",
    ], answer: "The LDO wastes 1.74 W and the buck converter about 73 mW. For a large voltage drop, use a switching regulator." },
    { type: "heading", text: "When an LDO is still the right choice" },
    { type: "paragraph", text: "An LDO is excellent when the voltage difference is small or the current is low. Dropping 5 V to 3.3 V at 100 mA wastes only 0.17 W, and the output is clean, which suits analogue sensors and radios. An LDO also needs no inductor, so it is smaller and cheaper. Many boards use a buck converter for the big step down and then an LDO for a quiet sub-rail. The Pico 2 W uses a buck-boost regulator to make 3.3 V from USB or a battery, which keeps the rail steady even when the battery falls below 3.3 V." },
    { type: "heading", text: "Decoupling and layout" },
    { type: "paragraph", text: "When a chip switches, it draws a short pulse of current. That pulse must come from a capacitor close to the chip, because the trace back to the regulator has inductance and cannot supply it quickly. Without decoupling, the rail dips at each switching edge, and the chip may misbehave. A typical board places a 100 nF capacitor beside every power pin and a larger 1 to 10 µF capacitor nearby for slower, bigger demands." },
    { type: "list", style: "bullet", items: [
      "Put the small capacitor as close as possible to the power pin, with a short path to ground.",
      "Use a ground plane so the return current has a direct path.",
      "Do not share a thin trace between a noisy load and a sensitive chip.",
      "Add bulk capacitance near the power input to absorb cable inductance and inrush.",
    ] },
    { type: "heading", text: "Power sequencing and protection" },
    { type: "paragraph", text: "Some chips require one rail to rise before another, or specify a maximum time between rails. The RP2350's datasheet gives power-up requirements, and the board's regulator usually handles them. On a board you design, check the sequencing requirements before connecting regulators together. Also protect the input: a reverse-polarity diode or ideal-diode circuit, a fuse or polyfuse, and TVS diodes for ESD. These parts cost little and prevent the most common failures." },
    { type: "callout", tone: "warning", title: "Do not back-power a board", text: "Feeding 5 V into a 3.3 V rail, or driving a signal into an unpowered board, can push current through protection diodes and damage chips. Power the board first, then connect signals, and use a shifter or a buffer if the other device is powered separately." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A board has several rails: input, 3.3 V for I/O, and a lower core voltage inside the chip.",
      "A linear regulator wastes (V_in - V_out) x I as heat; a switching regulator is far more efficient.",
      "Use an LDO for small drops and quiet rails, a switcher for large drops and higher currents.",
      "Decoupling capacitors supply fast current pulses and must sit close to the chip.",
      "Check power sequencing, reverse polarity and ESD protection when designing a board.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, ef.malvino, ef.sedraSmith],
  assessment: {
    title: "Checkpoint: board power",
    passingPercent: 67,
    questions: [
      { id: "loss", type: "numeric", prompt: "An LDO takes 5 V in and gives 3.3 V out at 300 mA. How much heat does it produce, in watts?", unit: "W", answer: 0.51, relativeTolerance: 0.02, explanation: "(5 - 3.3) x 0.3 = 0.51 W." },
      { id: "eff", type: "numeric", prompt: "A regulator delivers 1.2 W and draws 1.5 W from its input. What is its efficiency, in percent?", unit: "%", answer: 80, relativeTolerance: 0.02, explanation: "1.2 / 1.5 = 0.8, or 80 percent." },
      { id: "decouple", type: "single-choice", prompt: "Why is a decoupling capacitor placed close to a chip?", options: [
        { id: "a", text: "It supplies short current pulses before the regulator and trace inductance can respond" },
        { id: "b", text: "It raises the rail voltage" },
        { id: "c", text: "It stores the program" },
      ], correctOptionId: "a", explanation: "The capacitor acts as a local charge reservoir for fast switching currents." },
      { id: "choice", type: "single-choice", prompt: "When is an LDO a good choice?", options: [
        { id: "a", text: "A small voltage drop at low current, where a quiet output matters" },
        { id: "b", text: "A 12 V to 3.3 V drop at 2 A" },
        { id: "c", text: "Whenever efficiency matters most" },
      ], correctOptionId: "a", explanation: "Large drops at high current make an LDO hot; a switching regulator is better there." },
    ],
  },
};
