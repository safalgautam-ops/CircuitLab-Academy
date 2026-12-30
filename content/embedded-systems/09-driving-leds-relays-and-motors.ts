import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs as ef, topicVideos } from "../electronics-foundations/shared";
import { ref } from "./shared";

export const drivingLoads: LessonContent = {
  slug: "driving-leds-relays-and-motors",
  title: "Driving LEDs, relays and motors",
  summary: "Lights, relays and motors need more current than a GPIO can give, and coils and motors push voltage back when switched off. Learn the low-side transistor switch, how to size its base or gate resistor, why a flyback diode is not optional, and how to keep motor noise away from the microcontroller.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain why a transistor is used between a GPIO and a load.",
    "Design a BJT low-side switch and choose a base resistor for a given load current.",
    "Protect a circuit from the voltage spike of a relay coil or motor.",
  ],
  prerequisites: ["gpio-electrical-limits-and-drive-strength", "bjt-as-a-switch", "how-a-mosfet-works"],
  blocks: [
    { type: "heading", text: "The pin decides, the transistor delivers" },
    { type: "paragraph", text: "A microcontroller pin is good at making decisions and poor at moving power. A relay coil may need 80 mA, a small motor may need 500 mA, and a LED strip may need 2 A. None of these should come from a GPIO. Instead, the pin drives the control terminal of a transistor, and the transistor carries the load current from a separate supply. The pin still decides when the load turns on, but it no longer supplies the energy." },
    { type: "key-terms", terms: [
      { term: "Low-side switch", meaning: "A transistor placed between the load and ground. The load's other end goes to the positive supply." },
      { term: "Base resistor", meaning: "A resistor between the GPIO and a BJT's base that sets the base current." },
      { term: "Saturation", meaning: "The BJT state where it is fully on and drops only a small voltage, typically 0.2 V." },
      { term: "Flyback diode", meaning: "A diode across a coil that gives the coil's current a safe path when it switches off." },
      { term: "Inductive kick", meaning: "The voltage spike produced when current through a coil is interrupted." },
      { term: "Inrush current", meaning: "The brief, larger current a motor or incandescent lamp draws at start-up." },
      { term: "Optocoupler", meaning: "A part that passes a signal as light, giving electrical isolation between two circuits." },
    ] },
    { type: "heading", text: "The low-side switch" },
    { type: "paragraph", text: "In the usual circuit the positive supply goes to the load, the load goes to the transistor's collector or drain, and the transistor's emitter or source goes to ground. When the transistor turns on, current flows from the supply, through the load and the transistor, to ground. This arrangement is called a low-side switch. It works with an NPN BJT or an N-channel MOSFET, and it keeps the load's supply separate from the microcontroller's 3.3 V rail." },
    { type: "table", caption: "Choosing the switch", headers: ["Part", "Control", "Good for", "Watch out for"], rows: [
      ["NPN BJT (for example 2N2222)", "Base current, set by a resistor", "Relays, small lamps, loads up to a few hundred milliamps", "It needs base current all the time it is on"],
      ["Logic-level N-channel MOSFET", "Gate voltage, almost no current", "Motors, LED strips, larger currents", "Its gate threshold must be low enough for 3.3 V"],
      ["Darlington driver (for example ULN2003)", "Base current through a resistor", "Several relays at once, with built-in flyback diodes", "It drops more voltage, about 1 V"],
      ["Relay module with optocoupler", "A logic signal through the module's input", "Mains loads, when the module is properly rated", "Mains safety; never work on live mains"],
    ] },
    { type: "callout", tone: "safety", title: "Mains is out of scope", text: "Relays are often used to switch mains voltages. Everything in this lesson is low voltage. If you ever work with mains, use a properly rated module, an enclosure, and supervision from someone qualified. Never touch a live circuit, and never connect mains to a breadboard." },
    { type: "heading", text: "Sizing a BJT base resistor" },
    { type: "paragraph", text: "A BJT turns on when current flows into its base. To use it as a switch, give it more base current than the minimum needed for the collector current, so it is driven firmly into saturation. The datasheet gives the transistor's current gain, hFE, but hFE falls at high current and varies between parts, so a safe design uses a much lower gain than the typical value, often 10." },
    { type: "equation", expression: "R_B = (V_pin - V_BE) / I_B, with I_B = I_C / 10", description: "Base resistor for a BJT switch, using a forced gain of 10.", inWords: "Subtract the base-emitter voltage from the pin voltage, then divide by the base current. Choose the base current as the collector current divided by ten.", variables: [
      { symbol: "V_pin", meaning: "the GPIO high voltage, about 3.3 V", unit: "volts (V)" },
      { symbol: "V_BE", meaning: "the base-emitter voltage when on, about 0.7 V", unit: "volts (V)" },
      { symbol: "I_C", meaning: "the load current the transistor must carry", unit: "amperes (A)" },
      { symbol: "I_B", meaning: "the base current, chosen as I_C / 10", unit: "amperes (A)" },
      { symbol: "R_B", meaning: "the base resistor", unit: "ohms (Ω)" },
    ] },
    { type: "reasoning", title: "How to design the switch", points: [
      { claim: "Start from the load current.", explanation: "Read it from the relay or motor datasheet, and add the inrush current for a motor." },
      { claim: "Check the transistor's ratings.", explanation: "Its maximum collector current and power must exceed the load, with margin." },
      { claim: "Drive it hard, then check the pin.", explanation: "A forced gain of 10 keeps the transistor in saturation. The resulting base current must stay inside the GPIO's limit." },
    ] },
    { type: "worked-example", title: "Switching a 5 V relay coil", problem: "A 5 V relay coil draws 80 mA. Use a 2N2222 with a forced gain of 10, a 3.3 V GPIO and V_BE = 0.7 V. Find the base resistor and check the pin current.", steps: [
      "Base current = 80 mA / 10 = 8 mA.",
      "Voltage across the base resistor = 3.3 - 0.7 = 2.6 V.",
      "R_B = 2.6 / 0.008 = 325 Ω. Use 330 Ω, giving 7.9 mA.",
      "7.9 mA is inside the RP2350's 12 mA maximum drive strength, but above its 4 mA default, so set the pin to 8 mA or 12 mA.",
      "Transistor power while on = V_CE(sat) x I_C, about 0.2 V x 0.08 A = 16 mW, which is trivial for a 2N2222.",
    ], answer: "Use a 330 Ω base resistor and set the pin's drive strength to at least 8 mA. The transistor dissipates about 16 mW." },
    { type: "heading", text: "The flyback diode" },
    { type: "paragraph", text: "A relay coil is an inductor. When the transistor turns off, the coil's current cannot stop instantly, so the coil produces a large voltage spike that can destroy the transistor and upset the microcontroller. A diode connected across the coil, pointing from the transistor side towards the supply side, gives that current a loop to flow around until it dies away. The diode must be rated for at least the coil current and for a reverse voltage above the supply." },
    { type: "paragraph", text: "The same idea applies to a DC motor, which is also inductive. A diode across the motor helps, though motors also generate noise from their brushes and need a small capacitor across their terminals and from each terminal to the case. Relay modules and Darlington driver chips often include the diodes already, so read the module's schematic before adding more." },
    { type: "callout", tone: "warning", title: "Never omit the diode", text: "Without a flyback diode, the first switch-off can put hundreds of volts on a transistor rated for 40 V. The failure is often immediate, and it can take the microcontroller pin with it. A 1N4007 is a common choice for small relays and motors." },
    { type: "heading", text: "Motors need their own supply" },
    { type: "paragraph", text: "A motor's start-up current can be several times its running current, and a stalled motor draws even more. Powering a motor from the board's 3.3 V regulator can make the voltage sag, which resets the microcontroller. Use a separate motor supply with enough current capacity, connect the grounds together, and add decoupling capacitors near the motor driver. Keep motor wires away from sensitive analogue inputs and from the crystal, and twist the motor's pair of wires to reduce radiated noise." },
    { type: "paragraph", text: "For a MOSFET switch, the gate is controlled by voltage and draws almost no current, but it has capacitance. A gate resistor of about 100 Ω slows the switching edge and reduces ringing, and a 10 kΩ pull-down from gate to ground keeps the MOSFET off while the microcontroller is resetting or unpowered. Choose a logic-level MOSFET whose threshold is specified for 3.3 V gate drive; an ordinary MOSFET that needs 10 V may never turn fully on." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Use a low-side transistor switch for any load that needs more than a GPIO can supply.",
      "For a BJT, choose I_B = I_C / 10 and R_B = (V_pin - 0.7 V) / I_B.",
      "Always fit a flyback diode across a relay coil or motor.",
      "Give motors a separate supply, a common ground and local decoupling.",
      "Use a logic-level MOSFET for 3.3 V gate drive, with a gate resistor and a pull-down.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ef.malvino, ef.sedraSmith, topicVideos.yt_c6I7Ycbv8B8],
  assessment: {
    title: "Checkpoint: driving loads",
    passingPercent: 67,
    questions: [
      { id: "base", type: "numeric", prompt: "A load draws 50 mA. Using a forced gain of 10, V_pin = 3.3 V and V_BE = 0.7 V, what base resistor do you need, in ohms?", unit: "Ω", answer: 520, relativeTolerance: 0.02, explanation: "I_B = 5 mA; R_B = (3.3 - 0.7) / 0.005 = 520 Ω. Use 470 Ω or 560 Ω." },
      { id: "diode", type: "single-choice", prompt: "What does the flyback diode across a relay coil do?", options: [
        { id: "a", text: "It gives the coil current a safe path when the transistor switches off" },
        { id: "b", text: "It makes the relay switch faster" },
        { id: "c", text: "It reduces the coil's current while it is on" },
      ], correctOptionId: "a", explanation: "The inductor's current keeps flowing through the diode instead of producing a damaging voltage spike." },
      { id: "power", type: "single-choice", prompt: "Why should a motor not be powered from the board's 3.3 V regulator?", options: [
        { id: "a", text: "Its inrush and stall currents can make the rail sag and reset the microcontroller" },
        { id: "b", text: "Motors only run on AC" },
        { id: "c", text: "The regulator makes the motor too quiet" },
      ], correctOptionId: "a", explanation: "A separate motor supply with a common ground keeps the logic rail steady." },
      { id: "mosfet", type: "single-choice", prompt: "Why does a MOSFET switch need a pull-down resistor on its gate?", options: [
        { id: "a", text: "So the MOSFET stays off while the microcontroller is resetting or unpowered" },
        { id: "b", text: "To increase the load current" },
        { id: "c", text: "To replace the flyback diode" },
      ], correctOptionId: "a", explanation: "A floating gate could turn the MOSFET on at the wrong moment." },
    ],
  },
};
