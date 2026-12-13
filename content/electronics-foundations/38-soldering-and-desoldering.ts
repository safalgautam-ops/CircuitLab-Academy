import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, videos } from "./shared";

export const solderingAndDesoldering: LessonContent = {
  slug: "soldering-and-desoldering",
  title: "Soldering and desoldering",
  summary: "Make reliable joints, remove parts cleanly, and attach wires to small pads, safely.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain what solder and flux do and what a good joint looks like.",
    "Solder through-hole parts and wires to pads.",
    "Remove parts with braid, a pump or hot air, and work safely.",
  ],
  prerequisites: ["bench-power-supplies"],
  blocks: [
    {
      type: "paragraph",
      text: "Soldering joins electronic parts permanently by melting a metal alloy, solder, around them. It is the skill that takes you from breadboard experiments to real devices, and in hardware security it is how you attach wires to a target's debug pads or remove a flash chip to read it.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Solder", meaning: "A metal alloy with a low melting point that flows around parts and sets to form an electrical joint. Leaded and lead-free types exist." },
        { term: "Flux", meaning: "A chemical that cleans metal surfaces as they heat, so solder flows and sticks. Most solder wire has flux inside." },
        { term: "Through-hole (THT)", meaning: "Parts with legs that go through holes in the board." },
        { term: "Surface-mount (SMD)", meaning: "Parts that sit on pads on the surface of the board, usually much smaller." },
        { term: "Desoldering braid", meaning: "Fine copper mesh that soaks up melted solder when heated, for cleaning pads and removing parts." },
      ],
    },
    { type: "heading", text: "Making a good joint" },
    {
      type: "paragraph",
      text: "The key idea is to heat the parts, not the solder. Hold the iron's tip so it touches both the pad and the component leg, wait a moment for them to warm up, then feed solder into the joint where the leg meets the pad, not onto the iron. The solder should melt on the hot metal and flow around it. Remove the solder, then the iron, and keep everything still while it sets. A good joint is smooth and shiny (leaded) or smooth and slightly satin (lead-free), shaped like a small volcano hugging the leg.",
    },
    {
      type: "reasoning",
      title: "Why you heat the joint and not the solder",
      points: [
        { claim: "Solder only bonds to metal that is hot enough.", explanation: "If the pad and leg are cold, solder sits on top as a dull blob, a cold joint, that may not conduct reliably." },
        { claim: "Flux needs heat to work.", explanation: "Melting solder on the iron first burns off its flux before it reaches the joint, so it no longer flows properly." },
      ],
    },
    {
      type: "worked-example",
      title: "Attaching a wire to a test pad",
      problem: "You want to connect a jumper wire to a small UART pad on a target board. In what order do you work?",
      steps: [
        "Unplug the board and remove any battery",
        "Strip a few millimetres of wire and coat the bare end with a little solder (tinning)",
        "Add a small amount of fresh solder to the pad",
        "Hold the tinned wire on the pad and touch the iron to both for a second, until the solder on each melts together",
        "Let it cool without moving, then tug gently and check with a multimeter that the wire connects to the pad and not its neighbours",
      ],
      answer: "Tin both, join them with brief heat, then test continuity. Tape or glue the wire down so it cannot rip the pad off later.",
    },
    { type: "heading", text: "Removing parts" },
    {
      type: "paragraph",
      text: "To remove solder, press desoldering braid onto the joint with the iron and the solder wicks into the copper. A spring-loaded solder pump sucks melted solder out of through-holes. For surface-mount chips with many pins, a hot-air station heats all the pins at once so the chip can be lifted off. Adding fresh flux, and even a little fresh solder, makes old joints much easier to remove.",
    },
    {
      type: "callout",
      tone: "safety",
      title: "Soldering safely",
      text: "The iron's tip is hot enough to burn instantly, so always return it to its stand and never touch it to check. Work with ventilation or fume extraction, because flux smoke irritates the lungs. Wear safety glasses, because solder can spit and clipped leads fly. Wash your hands after handling leaded solder, and never solder on a powered circuit or near charged batteries. A hot-air nozzle stays hot after use, melts nearby plastic parts and can blow small parts away; never point it at a battery or anything containing a lithium cell.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Soldering on targets",
      text: "Debug pads on devices are often tiny and close together, so practise on scrap boards first. Fine wire, plenty of flux and a fine tip make it far easier. Removing an SPI flash chip with hot air so it can be read in a programmer, and putting it back afterwards, is a core skill for the firmware extraction labs later in the platform.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.adafruitSoldering, refs.esdFundamentals, videos.solderingPart1, videos.solderingPart2, videos.solderingPart3],
  assessment: {
    title: "Checkpoint: soldering",
    passingPercent: 75,
    questions: [
      {
        id: "heat",
        type: "single-choice",
        prompt: "When soldering a joint, where should you feed the solder?",
        options: [
          { id: "joint", text: "Onto the heated pad and leg, where they meet" },
          { id: "iron", text: "Onto the iron tip, then carry it to the joint" },
          { id: "cold", text: "Onto the joint before heating it" },
        ],
        correctOptionId: "joint",
        explanation: "Heat the parts and let them melt the solder, so it bonds properly and the flux is still active.",
      },
      {
        id: "flux",
        type: "single-choice",
        prompt: "What does flux do?",
        options: [
          { id: "clean", text: "Cleans the metal surfaces so solder flows and bonds" },
          { id: "cool", text: "Cools the joint faster" },
          { id: "insulate", text: "Insulates the joint" },
        ],
        correctOptionId: "clean",
        explanation: "Flux removes oxide from hot metal so the solder can wet it.",
      },
      {
        id: "braid",
        type: "single-choice",
        prompt: "What is desoldering braid used for?",
        options: [
          { id: "remove", text: "Soaking up melted solder to clean pads or remove parts" },
          { id: "join", text: "Joining two wires" },
          { id: "shield", text: "Shielding signals" },
        ],
        correctOptionId: "remove",
        explanation: "Heated braid wicks the solder away from the joint.",
      },
    ],
  },
};
