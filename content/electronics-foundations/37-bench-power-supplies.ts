import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, videos } from "./shared";

export const benchPowerSupplies: LessonContent = {
  slug: "bench-power-supplies",
  title: "Bench power supplies",
  summary: "Constant voltage, constant current and the current limit: how to power a board without destroying it.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Explain constant-voltage and constant-current modes.",
    "Set a sensible current limit before powering a circuit.",
    "Use the supply's current reading to spot problems.",
  ],
  prerequisites: ["adc-and-dac"],
  blocks: [
    {
      type: "paragraph",
      text: "A bench power supply is an adjustable source you can set to any voltage, with one feature that makes it far safer than a battery or a wall adapter: a current limit. Used properly, it greatly reduces the damage from a short circuit or a chip fitted the wrong way round, though it cannot always prevent it.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Bench power supply", meaning: "An adjustable laboratory supply with controls for voltage and for the maximum current." },
        { term: "Constant voltage (CV)", meaning: "The normal mode: the supply holds the voltage you set, and the circuit draws whatever current it needs." },
        { term: "Constant current (CC)", meaning: "If the circuit tries to draw more than the limit, the supply lowers its voltage to hold the current at the limit." },
        { term: "Current limit", meaning: "The highest current you allow the supply to deliver." },
      ],
    },
    {
      type: "paragraph",
      text: "In constant-voltage mode the supply behaves like an ideal battery at the voltage you chose. If the circuit tries to draw more than the current limit, perhaps because of a short or a wrongly placed part, the supply switches to constant-current mode and drops its voltage until only the limited current flows. Most supplies show which mode they are in, so a CC light coming on unexpectedly is an instant sign that something is wrong.",
    },
    {
      type: "reasoning",
      title: "Why you set the limit just above normal",
      points: [
        { claim: "Normal operation should never hit the limit.", explanation: "Set it a little above what the circuit should draw, so it stays in constant-voltage mode when healthy." },
        { claim: "A fault draws much more.", explanation: "A short or a damaged chip tries to pull far more current, so the supply limits it before anything overheats." },
      ],
    },
    {
      type: "worked-example",
      title: "Powering an unknown board safely",
      problem: "A board should run from 3.3 V and draw about 40 mA. How do you set up the supply, and what does it mean if the display shows 3.3 V and 41 mA, or 0.4 V and 100 mA?",
      steps: [
        "With nothing connected, set the voltage to 3.3 V and the current limit to around 100 mA, then turn the output off (some supplies only show the setting while the output is on)",
        "Connect ground first, then the supply, then switch the output on",
        "3.3 V and 41 mA: normal, the supply is in constant-voltage mode",
        "0.4 V and 100 mA: the supply has hit its limit and is in constant-current mode, so there is probably a short",
      ],
      answer: "Set 3.3 V with about a 100 mA limit. The second reading means switch off and look for a short or a reversed part.",
    },
    {
      type: "paragraph",
      text: "Always set the voltage before connecting anything, because turning the knob the wrong way with a board attached can overvolt it instantly. Watch the current reading when you first power a board: it tells you a lot about whether the circuit is healthy, and its changes over time tell you when the board is doing something.",
    },
    {
      type: "callout",
      tone: "safety",
      title: "The supply itself plugs into the mains",
      text: "Check that the mains lead is undamaged and never open the supply's case. Many bench supplies can output 30 V or more, and two channels in series can reach double that, so keep the output at the low voltage your board needs and do not connect channels in series as a beginner.",
    },
    {
      type: "callout",
      tone: "security",
      title: "The supply as a diagnostic tool",
      text: "Powering a target from a bench supply instead of its own adapter gives you a current meter on its whole power draw. You can watch it jump when the device boots, writes flash or turns on its radio, which helps time other measurements. Many hardware-security setups replace a device's battery with a bench supply for exactly this reason.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.householdSafety, refs.emf, refs.malvino, videos.psuRohdeSchwarz, videos.psuElement14],
  assessment: {
    title: "Checkpoint: bench supplies",
    passingPercent: 75,
    questions: [
      {
        id: "cc",
        type: "single-choice",
        prompt: "Your supply suddenly shows its constant-current (CC) indicator and a much lower voltage than you set. What is most likely?",
        options: [
          { id: "short", text: "The circuit is drawing more than the limit, probably a fault or short" },
          { id: "normal", text: "The circuit is working normally" },
          { id: "broken", text: "The supply is broken" },
        ],
        correctOptionId: "short",
        explanation: "CC mode means the current limit has been reached, so the supply has lowered its voltage to protect the circuit.",
      },
      {
        id: "order",
        type: "single-choice",
        prompt: "When should you set the supply's voltage?",
        options: [
          { id: "before", text: "Before connecting the circuit, with the output off" },
          { id: "after", text: "After connecting, while watching the circuit" },
          { id: "never", text: "It does not matter" },
        ],
        correctOptionId: "before",
        explanation: "Adjusting with a board attached risks overvolting it if you turn the knob the wrong way.",
      },
      {
        id: "limit",
        type: "single-choice",
        prompt: "A circuit normally draws 40 mA. Which current limit is sensible?",
        options: [
          { id: "100", text: "Around 100 mA" },
          { id: "5a", text: "5 A, the supply's maximum" },
          { id: "10", text: "10 mA" },
        ],
        correctOptionId: "100",
        explanation: "A little above normal lets the circuit run but stops a fault from drawing a dangerous current. 10 mA would stop it working.",
      },
    ],
  },
};
