import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const footprintsAndDesignRules: LessonContent = {
  slug: "footprints-and-design-rules",
  title: "Footprints and design rules",
  summary: "How a footprint is built from a datasheet land pattern, what the design rules check, and why annular rings, courtyards and clearances decide whether a board can be made.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Build or choose a footprint that matches a part's land pattern.",
    "Explain annular ring, courtyard and clearance.",
    "Run a design rules check and understand its common failures.",
  ],
  prerequisites: ["schematic-capture-in-kicad"],
  blocks: [
    { type: "heading", text: "The footprint is a mechanical contract" },
    {
      type: "key-terms",
      terms: [
        { term: "Footprint", meaning: "The copper pads, solder mask openings and silkscreen outline for one component." },
        { term: "Land pattern", meaning: "The manufacturer's recommended pad geometry for a package." },
        { term: "Pad", meaning: "A copper area that a component lead or ball is soldered to." },
        { term: "Annular ring", meaning: "The copper width between a drilled hole and the edge of its pad." },
        { term: "Courtyard", meaning: "A keep-out area around a footprint that reserves space for the part and its tolerance." },
        { term: "Clearance", meaning: "The minimum gap between copper features on different nets." },
        { term: "Creepage", meaning: "The shortest path along an insulating surface between two conductors." },
        { term: "DRC", meaning: "Design rules check: software that tests spacing, width and connections against the fab's limits." },
      ],
    },
    {
      type: "paragraph",
      text: "A footprint has to satisfy three masters: the part must fit on the pads, the solder must form a reliable joint, and the fabrication house must be able to make the copper. The datasheet's land pattern is the starting point because the manufacturer has already balanced those needs. Hand-drawn pads that are too small cause tombstoning and weak joints; pads that are too large can bridge to neighbours. When a part has no recommended pattern, copy the geometry from a known-good board or use the package's standard land pattern.",
    },
    {
      type: "table",
      caption: "The parts of a footprint and what they control",
      headers: ["Element", "Controls", "Common mistake"],
      rows: [
        ["Pads", "Solder joint shape and strength", "Pads too small for the lead or ball"],
        ["Solder mask opening", "How much copper is exposed", "Mask opening smaller than the pad"],
        ["Paste layer", "Stencil apertures for reflow", "Paste area too large, causing bridges"],
        ["Courtyard", "Space around the part", "Neighbouring parts overlap the courtyard"],
        ["Silkscreen outline", "Assembly orientation", "Outline drawn over pads"],
        ["Pin one mark", "Rotation", "Mark missing or on the wrong corner"],
      ],
    },
    {
      type: "paragraph",
      text: "The annular ring is the copper collar around a drilled hole. If the drill is off-centre or too large, the ring becomes thin on one side and can crack during thermal cycling. A common rule is to keep the ring at least 0.15 mm on a plated through-hole, and more on a via that carries current or is used in a harsh environment. The pad diameter is therefore the drill diameter plus twice the annular ring, plus a little margin for drill tolerance.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Design rules are the fab's limits, not suggestions",
      text: "Every fabrication house publishes a minimum trace width, clearance, drill size and annular ring. A board that violates them may be rejected, or made with reduced yield and hidden defects. Set the design rules to the fab's numbers before routing, not after, so the check finds problems while they are still cheap to fix.",
    },
    {
      type: "equation",
      expression: "annular ring = (pad diameter - drill diameter) / 2",
      description: "The copper width around a drilled hole.",
      inWords: "The annular ring is half the difference between the pad diameter and the drill diameter.",
      variables: [
        { symbol: "pad diameter", meaning: "The outer diameter of the copper pad", unit: "mm" },
        { symbol: "drill diameter", meaning: "The finished hole diameter", unit: "mm" },
      ],
    },
    {
      type: "paragraph",
      text: "The courtyard is the space a part needs, including its package tolerance and the clearance for the assembly nozzle. Two courtyards may not overlap, even if the copper pads do not touch, because a part that is slightly larger than nominal would collide with its neighbour. Dense boards often ignore courtyards to save space, and the result is a design that assembles in the prototype but fails when a different supplier's part is used.",
    },
    {
      type: "reasoning",
      title: "Checking a via's annular ring",
      points: [
        { claim: "Find the finished drill and the pad diameter.", explanation: "Both are in the footprint's properties or the fab's drill table." },
        { claim: "Subtract the drill from the pad and halve it.", explanation: "That gives the copper width on each side of the hole." },
        { claim: "Compare with the fab's minimum.", explanation: "If the ring is below the minimum, enlarge the pad or reduce the drill." },
      ],
    },
    {
      type: "worked-example",
      title: "Is this via within the rules?",
      problem: "A via has a 0.6 mm pad and a 0.3 mm finished drill. The fab requires at least 0.15 mm of annular ring. Is it acceptable?",
      steps: [
        "Annular ring = (0.6 - 0.3) / 2 = 0.15 mm.",
        "That equals the fab's minimum but has no margin for drill wander or plating.",
        "A 0.65 mm pad would give 0.175 mm, and a 0.7 mm pad would give 0.2 mm.",
        "For a via that carries current or sits in a thermal cycle, choose the larger pad.",
      ],
      answer: "It meets the minimum exactly, so it is acceptable only if the fab's process is well controlled. A 0.7 mm pad gives 0.2 mm of ring and is the safer choice.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Run the DRC before routing",
      text: "Start with the design rules set to the fab's capabilities, run the check on the bare footprints, and fix courtyard and clearance problems before drawing traces. After routing, run it again and read every warning, because a board with a single clearance violation may still be manufactured, but it will not be reliable.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A footprint must fit the part, solder reliably and be manufacturable.",
        "Annular ring is half the difference between pad and drill diameters.",
        "Courtyards reserve assembly space and should not overlap.",
        "Design rules must match the fabrication house and be checked before routing.",
      ],
    },
  ],
  resources: [ref.kicadDocs, ref.kicadDiscover, ref.harrisDigital],
  assessment: {
    title: "Checkpoint: footprints and rules",
    passingPercent: 67,
    questions: [
      {
        id: "ring",
        type: "numeric",
        prompt: "A pad is 0.8 mm and the drill is 0.4 mm. What is the annular ring in millimetres?",
        unit: "mm",
        answer: 0.2,
        relativeTolerance: 0,
        explanation: "(0.8 - 0.4) / 2 = 0.2 mm.",
      },
      {
        id: "courtyard",
        type: "single-choice",
        prompt: "What is a courtyard for?",
        options: [
          { id: "a", text: "Reserving space around a part for the package and assembly" },
          { id: "b", text: "Carrying high current" },
          { id: "c", text: "Marking pin one" },
        ],
        correctOptionId: "a",
        explanation: "The courtyard keeps neighbouring parts from colliding with the component body.",
      },
      {
        id: "land",
        type: "single-choice",
        prompt: "Why start from the datasheet's land pattern?",
        options: [
          { id: "a", text: "It balances solder joint reliability with manufacturability" },
          { id: "b", text: "It is the only legal option" },
          { id: "c", text: "It sets the board's colour" },
        ],
        correctOptionId: "a",
        explanation: "The manufacturer has already chosen pad sizes that solder well for that package.",
      },
      {
        id: "drc",
        type: "single-choice",
        prompt: "What does a clearance rule control?",
        options: [
          { id: "a", text: "The minimum gap between copper on different nets" },
          { id: "b", text: "The board's thickness" },
          { id: "c", text: "The number of layers" },
        ],
        correctOptionId: "a",
        explanation: "Clearance is the minimum copper-to-copper spacing the fab can reliably produce.",
      },
    ],
  },
};
