import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const fromCircuitToBoard: LessonContent = {
  slug: "from-circuit-to-board",
  title: "From circuit to board",
  summary: "Schematic, netlist, footprint and land pattern: the four handovers between an idea and copper.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain what the netlist carries that the drawing does not.",
    "Tell a footprint from a land pattern.",
  ],
  prerequisites: ["schematic-capture-in-kicad"],
  blocks: [
    { type: "heading", text: "The drawing is not the design" },
    {
      type: "key-terms",
      terms: [
        { term: "Schematic capture", meaning: "Drawing a circuit as symbols and wires in a tool that records the connections." },
        { term: "Netlist", meaning: "The tool's list of every connection as pin-to-pin links or named nets, independent of the drawing." },
        { term: "Footprint", meaning: "The pads, holes and outline shapes a package needs on the board." },
        { term: "Land pattern", meaning: "The maker's standardised pad geometry for one package, which a footprint copies." },
        { term: "Design rule", meaning: "A constraint the layout tool checks automatically, such as minimum clearance." },
        { term: "Fabrication house", meaning: "The company that turns Gerbers and a drill file into bare boards." },
      ],
    },
    {
      type: "paragraph",
      text: "A schematic is a picture that a tool turns into a netlist, and the netlist is what the layout actually imports. Moving a symbol changes the picture and nothing else; deleting a wire removes a connection. The footprint is the physical half: it belongs to the package, so a SOT-23 transistor and any other SOT-23 part share one, even though their pins do different jobs. The land pattern is the maker's recommended geometry, and your footprint should copy it rather than be drawn from the symbol.",
    },
    {
      type: "reasoning",
      title: "Two contracts, two owners",
      points: [
        { claim: "The netlist owns connectivity.", explanation: "It says what is joined, not where anything sits." },
        { claim: "The footprint owns the package.", explanation: "It says what copper the part needs, not what the part does." },
      ],
    },
    {
      type: "worked-example",
      title: "Same drawing, different package",
      problem:
        "A SOT-23 transistor and an 0603 resistor look similar on the page. Their footprints are three pads on 0.95 mm pitch and two pads 1.6 mm apart. What does that tell you about where a footprint comes from?",
      steps: [
        "The pad count, pitch and spacing follow the package, not the component's function.",
        "A footprint is chosen from the package name in the datasheet, then checked against the land pattern.",
      ],
      answer:
        "From the package. Sharing a package means sharing a footprint, whatever the part does.",
    },
  ],
  resources: [ref.kicadDocs, ref.ipc2221],
  assessment: {
    title: "Checkpoint: from circuit to board",
    passingPercent: 67,
    questions: [
      {
        id: "netlist",
        type: "single-choice",
        prompt: "What does the netlist carry that the drawing does not?",
        options: [
          { id: "a", text: "The actual pin-to-pin connections, independent of where symbols sit" },
          { id: "b", text: "The board outline" },
          { id: "c", text: "The copper thickness" },
        ],
        correctOptionId: "a",
        explanation: "Connectivity is the netlist's job; the drawing is only a view of it.",
      },
      {
        id: "land",
        type: "single-choice",
        prompt: "What is a land pattern?",
        options: [
          { id: "a", text: "The maker's recommended pad geometry for a package" },
          { id: "b", text: "The silkscreen outline" },
          { id: "c", text: "The board's layer stack" },
        ],
        correctOptionId: "a",
        explanation: "A footprint copies the land pattern for its package.",
      },
    ],
  },
};
