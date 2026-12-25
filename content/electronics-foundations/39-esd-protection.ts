import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, videos } from "./shared";

export const esdProtection: LessonContent = {
  slug: "esd-protection",
  title: "ESD protection",
  summary: "Static electricity can kill chips without you feeling a thing. How it happens and how to work safely.",
  estimatedMinutes: 15,
  reviewStatus: "draft",
  objectives: [
    "Explain what electrostatic discharge is and why it damages chips.",
    "Use a wrist strap, mat and shielding bags correctly.",
    "Handle boards and chips without damaging them.",
  ],
  prerequisites: ["soldering-and-desoldering"],
  blocks: [
    {
      type: "paragraph",
      text: "Walk across a carpet and touch a door handle and you might feel a small shock. That spark is electrostatic discharge, ESD, and it can be thousands of volts. Chips can be damaged by discharges far too small for you to feel, so handling electronics safely means controlling static before it reaches them.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Static electricity", meaning: "Charge built up on an object or a person, usually by rubbing materials together, that has nowhere to flow." },
        { term: "ESD", meaning: "Electrostatic discharge: the sudden flow of that charge when a charged object touches or gets close to another." },
        { term: "Wrist strap", meaning: "A band worn on the wrist and connected to ground through a high-value resistor, which drains your charge slowly and safely." },
        { term: "Static-shielding bag", meaning: "A metallised bag, usually grey and slightly see-through, that protects the parts inside from static discharges. Pink antistatic bags only stop charge building up on the bag itself and do not shield what is inside." },
      ],
    },
    {
      type: "paragraph",
      text: "Your body can build up a large static voltage just by moving around. When you touch a pin, that charge flows through the chip in a tiny fraction of a second. The current is brief but intense, and inside a chip the structures are so small that it can punch through the thin oxide of a MOSFET gate, which you met in the MOSFET lesson, or melt a microscopic connection. Sometimes the chip dies at once; sometimes it is weakened and fails later, which is harder to track down.",
    },
    {
      type: "reasoning",
      title: "Why grounding yourself works",
      points: [
        { claim: "Damage happens when charge rushes into a chip.", explanation: "It is the sudden discharge through the delicate parts that does the harm." },
        { claim: "A wrist strap drains charge before you touch anything.", explanation: "Your charge flows away slowly through its resistor, so there is nothing left to discharge through the chip." },
        { claim: "The resistor protects you too.", explanation: "It limits current to a safe trickle, so the strap does not make you a direct path to ground." },
      ],
    },
    {
      type: "worked-example",
      title: "Setting up an ESD-safe bench",
      problem: "You are about to open a battery or USB-powered device, already unplugged, and work on its circuit board. What do you put in place first?",
      steps: [
        "Lay down an antistatic mat connected to ground",
        "Put on a wrist strap and connect it to the same ground point",
        "Keep plastic bags, foam and clothing that builds up static away from the board",
        "Take boards and chips out of their shielding bags only on the mat, and hold boards by their edges",
      ],
      answer: "A grounded mat and wrist strap, static-generating materials kept away, and careful handling by the edges.",
    },
    {
      type: "paragraph",
      text: "Many chips have their own ESD protection diodes on every pin, which you met in the diodes lessons. They help, but they are designed to survive handling during manufacture, not repeated careless touching. Exposed connectors on finished products often add TVS diodes for extra protection.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Protecting the target",
      text: "Many devices you will study cost money, are hard to replace, or are the only sample you have. Killing one with a static spark before you have read its firmware is an expensive way to learn. Wear a wrist strap when probing pins, desoldering chips or connecting your tools, and store loose chips in static-shielding bags or conductive foam. Connect a mat and strap only through their own ground cords to a proper ESD ground point, and never wear a grounded wrist strap while working on anything connected to the mains.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.esdFundamentals, refs.semiconductorDevices, videos.esdNexperia, videos.esdMatMyth],
  assessment: {
    title: "Checkpoint: ESD",
    passingPercent: 75,
    questions: [
      {
        id: "feel",
        type: "single-choice",
        prompt: "Can a static discharge too small to feel damage a chip?",
        options: [
          { id: "yes", text: "Yes, chips can be damaged by discharges far below what you can feel" },
          { id: "no", text: "No, only discharges you can feel are dangerous" },
        ],
        correctOptionId: "yes",
        explanation: "The structures inside chips are tiny, so much smaller discharges than you can feel can harm them.",
      },
      {
        id: "strap",
        type: "single-choice",
        prompt: "Why does an ESD wrist strap include a high-value resistor?",
        options: [
          { id: "slow", text: "To drain charge slowly and limit current for safety" },
          { id: "measure", text: "To measure your body's resistance" },
          { id: "boost", text: "To make the grounding faster" },
        ],
        correctOptionId: "slow",
        explanation: "It drains static gradually and keeps any current through you to a safe trickle.",
      },
      {
        id: "latent",
        type: "single-choice",
        prompt: "Why is ESD damage sometimes hard to find?",
        options: [
          { id: "latent", text: "A chip can be weakened and fail later instead of failing at once" },
          { id: "visible", text: "It always leaves a visible burn mark" },
          { id: "reverse", text: "It reverses the chip's pins" },
        ],
        correctOptionId: "latent",
        explanation: "Partial damage can leave a chip working for a while before it fails.",
      },
    ],
  },
};
