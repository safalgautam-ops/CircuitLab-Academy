import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const logicLevelsAndSharedGround: LessonContent = {
  slug: "logic-levels-and-shared-ground",
  title: "Logic levels, thresholds and a shared ground",
  summary: "What a logic 1 really means in volts, why a 3.3 V output does not always satisfy a 5 V input, and how a missing or noisy ground breaks a link that looks correctly wired.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Read output and input voltage thresholds from a datasheet.",
    "Check whether one device's output can drive another device's input, including noise margin.",
    "Explain why a shared ground is required and how ground current causes errors.",
  ],
  prerequisites: ["synchronous-and-asynchronous-links", "level-shifting-between-3v3-and-5v"],
  blocks: [
    { type: "heading", text: "A logic level is a voltage range" },
    {
      type: "key-terms",
      terms: [
        { term: "Logic level", meaning: "The voltage range that a digital input or output treats as 0 or 1." },
        { term: "VOH", meaning: "Output high voltage: the lowest voltage a driver guarantees when it outputs a 1." },
        { term: "VOL", meaning: "Output low voltage: the highest voltage a driver guarantees when it outputs a 0." },
        { term: "VIH", meaning: "Input high voltage: the lowest voltage an input is guaranteed to read as a 1." },
        { term: "VIL", meaning: "Input low voltage: the highest voltage an input is guaranteed to read as a 0." },
        { term: "Noise margin", meaning: "The spare voltage between what a driver guarantees and what a receiver requires." },
        { term: "Common ground", meaning: "A single ground connection shared by every device on the link, so all voltages are measured from the same reference." },
        { term: "Ground loop", meaning: "A second ground path that lets current flow where it was not intended, adding noise or offset to signals." },
      ],
    },
    {
      type: "paragraph",
      text: "Digital design pretends that a signal is 0 or 1, but the wire carries a voltage. Each family defines ranges: a 3.3 V CMOS output guarantees at least about 3.2 V for a 1 and at most about 0.1 V for a 0, while its inputs accept anything above about 0.7 x 3.3 V = 2.31 V as a 1 and anything below about 0.3 x 3.3 V = 0.99 V as a 0. The gap between the guaranteed output and the required input is the noise margin: it is the interference the link can absorb before a bit is read wrongly.",
    },
    {
      type: "table",
      caption: "Typical input thresholds (always check the actual datasheet)",
      headers: ["Family and supply", "VIL maximum", "VIH minimum", "Logic 0 output", "Logic 1 output"],
      rows: [
        ["3.3 V CMOS", "0.99 V", "2.31 V", "about 0.1 V", "about 3.2 V"],
        ["5 V TTL", "0.8 V", "2.0 V", "about 0.4 V", "about 2.4 V or more"],
        ["5 V CMOS", "1.5 V", "3.5 V", "about 0.1 V", "about 4.9 V"],
        ["RS-232", "n/a (inverted)", "n/a (inverted)", "+3 V to +15 V", "-3 V to -15 V"],
      ],
    },
    {
      type: "paragraph",
      text: "Two facts in that table explain most interfacing mistakes. First, 5 V TTL inputs are easy to drive from 3.3 V, because 3.2 V comfortably exceeds the 2.0 V threshold. Second, 5 V CMOS inputs are not: they need 3.5 V, which a 3.3 V driver cannot guarantee, so the link may work on one board and fail on another as temperature and loading change. RS-232 is a different world again: its levels are inverted and span both polarities, which is why a UART cannot connect to a true RS-232 port without a transceiver.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Never feed 5 V into a 3.3 V input",
      text: "A 5 V signal into a 3.3 V-only pin can forward-bias the input protection diode and push current into the supply rail. The pin, or the whole chip, can be damaged. Check the absolute maximum ratings in the datasheet before connecting two boards, and use a level shifter when the voltage ranges do not overlap.",
    },
    { type: "heading", text: "Why the ground wire matters" },
    {
      type: "paragraph",
      text: "A receiver does not measure the data wire on its own; it measures the voltage between the data wire and its own ground pin. If the two boards do not share a ground, that reference is undefined, and the receiver may read a 1 as a 0 or see edges in the wrong place. This is why a UART cable has at least three wires: transmit, receive and ground.",
    },
    {
      type: "paragraph",
      text: "A shared ground can still be a poor one. The ground wire has resistance and inductance, and any current flowing through it, from the logic supply or from a motor or relay on the same board, drops a voltage along it. That drop adds to or subtracts from every signal measured against it. The usual fixes are to keep return currents away from signal grounds, to use a star connection at the supply, and to avoid sharing a thin ground wire with a heavy load.",
    },
    {
      type: "callout",
      tone: "security",
      title: "The ground is also where attacks land",
      text: "An attacker probing a device connects a clip to its ground before anything else. Understanding that the ground is the reference for every measurement explains why a poor ground can make a device behave erratically, and why protecting the ground path, and the debug connector that exposes it, matters in the hardware security path.",
    },
    {
      type: "reasoning",
      title: "Checking a driver against a receiver",
      points: [
        { claim: "Use the driver's guaranteed output, not its typical value.", explanation: "A datasheet's typical 3.3 V output can fall to 2.9 V at full load or high temperature; only the guaranteed minimum is safe to design with." },
        { claim: "Compare VOH with VIH and VOL with VIL.", explanation: "The output must be at least as high as the input needs for a 1, and at most as low as the input needs for a 0." },
        { claim: "Subtract to find the margin.", explanation: "A positive margin means the link has room for noise; a negative margin means it is not guaranteed at all." },
      ],
    },
    {
      type: "worked-example",
      title: "A 3.3 V sensor into a 5 V board",
      problem: "A sensor with a 3.3 V CMOS output guarantees VOH = 3.2 V. It must drive two possible receivers: a 5 V TTL input with VIH = 2.0 V, and a 5 V CMOS input with VIH = 3.5 V. Which connection is guaranteed to work?",
      steps: [
        "For the TTL receiver: margin = VOH - VIH = 3.2 V - 2.0 V = 1.2 V.",
        "For the CMOS receiver: margin = 3.2 V - 3.5 V = -0.3 V.",
        "A positive margin means the driver exceeds the threshold even in the worst case; a negative margin means it does not.",
        "The CMOS case needs a level shifter (or a 5 V-tolerant input), not a direct wire.",
      ],
      answer: "The 5 V TTL input works with 1.2 V of margin. The 5 V CMOS input does not, because the driver misses its threshold by 0.3 V.",
    },
    {
      type: "callout",
      tone: "application",
      title: "A cheap trick that is not a design",
      text: "A series resistor or a diode clamp can sometimes protect a 5 V signal into a 3.3 V input, but it slows the edges and relies on the input's protection structure. Use it only as a temporary bench measure; a proper level shifter or a 5 V-tolerant buffer is the reliable answer.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Logic levels are voltage ranges defined by VOH, VOL, VIH and VIL in the datasheet.",
        "Design with guaranteed worst-case values; typical numbers do not guarantee a link.",
        "3.3 V can drive 5 V TTL but not 5 V CMOS without shifting.",
        "Every signal is measured against ground, so the ground wire is part of the circuit, not an optional extra.",
      ],
    },
  ],
  resources: [ref.sf_logic_levels, ref.an97055, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: logic levels and ground",
    passingPercent: 67,
    questions: [
      {
        id: "cmos-vih",
        type: "numeric",
        prompt: "A 5 V CMOS input has VIH at 0.7 x its supply. What is VIH in volts?",
        unit: "V",
        answer: 3.5,
        relativeTolerance: 0,
        explanation: "0.7 x 5 V = 3.5 V.",
      },
      {
        id: "margin",
        type: "single-choice",
        prompt: "A driver guarantees VOH = 3.2 V and the receiver needs VIH = 3.5 V. What is the noise margin?",
        options: [
          { id: "a", text: "-0.3 V, so the link is not guaranteed" },
          { id: "b", text: "+0.3 V, so the link works" },
          { id: "c", text: "6.7 V, so the link works" },
        ],
        correctOptionId: "a",
        explanation: "Margin is VOH - VIH = 3.2 - 3.5 = -0.3 V; the driver does not reach the threshold.",
      },
      {
        id: "ground",
        type: "single-choice",
        prompt: "Why does a UART cable between two boards need a ground wire?",
        options: [
          { id: "a", text: "The receiver measures each signal against its own ground, so both ends need the same reference" },
          { id: "b", text: "The ground wire carries the data bits" },
          { id: "c", text: "It charges the line capacitance faster" },
        ],
        correctOptionId: "a",
        explanation: "Without a common reference the receiver cannot tell what voltage a 1 or a 0 is.",
      },
      {
        id: "symptoms",
        type: "multiple-choice",
        prompt: "Which symptoms can come from a missing or poor ground connection?",
        options: [
          { id: "a", text: "Characters arrive corrupted only when a motor runs" },
          { id: "b", text: "The link works until the cable is made longer" },
          { id: "c", text: "The baud rate setting changes by itself" },
        ],
        correctOptionIds: ["a", "b"],
        explanation: "A missing or resistive ground shifts the reference and picks up noise; it cannot change a baud rate setting.",
      },
    ],
  },
};
