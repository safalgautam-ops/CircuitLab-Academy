import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const orderingAndAssemblingASimplePcb: LessonContent = {
  slug: "ordering-and-assembling-a-simple-pcb",
  title: "Ordering and assembling a simple PCB",
  summary: "What a fabrication house needs from you, how to check the files before paying, and how a board goes from a stencil and paste to a powered-up test.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Export and check the files a fabrication house requires.",
    "Explain the choices that affect cost and manufacturability.",
    "Describe a safe hand-assembly and first-power-up process.",
  ],
  prerequisites: ["routing-ground-planes-and-decoupling"],
  blocks: [
    { type: "heading", text: "The files that make a board" },
    {
      type: "key-terms",
      terms: [
        { term: "Gerber", meaning: "A standard file format describing one copper, mask or silkscreen layer." },
        { term: "Drill file", meaning: "A file listing every hole, its size and its position." },
        { term: "Bill of materials (BOM)", meaning: "The parts list with designators, values, packages and part numbers." },
        { term: "Pick-and-place file", meaning: "A file giving each part's position and rotation for an assembly machine." },
        { term: "Surface finish", meaning: "The coating on exposed copper, such as HASL or ENIG." },
        { term: "Stencil", meaning: "A thin sheet with apertures for depositing solder paste on pads." },
        { term: "DFM", meaning: "Design for manufacture: checking that the board can be made and assembled reliably." },
        { term: "Reflow", meaning: "Heating the board so solder paste melts and forms the joints." },
      ],
    },
    {
      type: "paragraph",
      text: "A fabrication house needs one file per layer, a drill file, and usually a board outline. Most tools export a zip containing Gerbers and drills, and most fabs accept that zip with a set of options: layer count, thickness, copper weight, surface finish, solder mask colour and quantity. The quote depends on those choices, so decide them deliberately instead of accepting defaults that may not match the design.",
    },
    {
      type: "table",
      caption: "Choices that change the board and the price",
      headers: ["Choice", "Common default", "When to change it"],
      rows: [
        ["Layers", "2", "4 layers for a ground plane and dense routing"],
        ["Thickness", "1.6 mm", "Thinner for compact cards, thicker for strength"],
        ["Copper weight", "1 oz", "2 oz for high current or heavy thermal loads"],
        ["Surface finish", "HASL", "ENIG for fine pitch and flat pads"],
        ["Solder mask colour", "Green", "Any colour, but some reduce contrast for inspection"],
        ["Minimum trace and clearance", "Fab's standard", "Check your design against the fab's actual limits"],
      ],
    },
    {
      type: "paragraph",
      text: "Always view the exported Gerbers in a separate viewer before ordering. The export can be wrong even when the design is right: a missing layer, a mirrored silkscreen, a drill file in the wrong units or a board outline that does not close. The viewer shows what the fab will make, not what your CAD tool thinks it is showing. Check the outline, the drill sizes, the mask openings and the silkscreen on both sides.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Check the units and the origin",
      text: "A drill file in inches read as millimetres produces holes in the wrong places, and an origin far from the board can push features outside the panel. Both mistakes are obvious in a Gerber viewer and invisible in a CAD preview. Look at the drill file's units and the board's position before approving the order.",
    },
    { type: "heading", text: "Assembly" },
    {
      type: "paragraph",
      text: "For a handful of boards, hand assembly is practical: apply solder paste through a stencil, place the parts, and reflow the board on a hotplate or in a small oven. The stencil aligns with the pads, the paste volume is set by the aperture size, and the parts are placed with tweezers under magnification. A reflow profile heats the board gradually, holds it at the soak temperature, spikes briefly above the solder's melting point, then cools. Cooling too fast can crack joints; heating too fast can warp the board or tombstone small parts.",
    },
    {
      type: "list",
      style: "numbered",
      items: [
        "Inspect the bare board for shorts, missing mask openings and correct silkscreen.",
        "Apply paste through the stencil with a smooth, single pass and lift the stencil vertically.",
        "Place the smallest and most delicate parts first, checking orientation as you go.",
        "Reflow with a profile suited to the paste, then let the board cool before touching it.",
        "Inspect joints under magnification, especially the fine-pitch parts and the thermal pad.",
        "Test for shorts between the rails before applying power, then bring up the supply with a current limit.",
      ],
    },
    {
      type: "paragraph",
      text: "The first power-up is a test, not a formality. Set a current limit, measure the resistance between each rail and ground, and check that no rail is shorted before connecting the supply. When power is applied, watch the current: a board that draws its expected few milliamps is probably alive, while one that pulls the limit has a short or a reversed part. Only then connect a programmer or a debug probe, and only after the rails are confirmed.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Panelisation is a packing problem",
      text: "Fabrication houses make boards on a panel, and the number of boards per panel affects cost. A 300 mm by 200 mm panel with 5 mm spacing fits a 90 mm by 70 mm board three across and two down, for six boards, because 3 x 90 + 2 x 5 = 280 mm and 2 x 70 + 5 = 145 mm both fit. Rails and tooling strips reduce that number, so confirm the panel layout with the fab rather than assuming the maximum.",
    },
    {
      type: "reasoning",
      title: "Checking a board before ordering",
      points: [
        { claim: "Compare the design rules with the fab's capabilities.", explanation: "Trace width, clearance, drill size and annular ring must all be within the process." },
        { claim: "Inspect the exported files in a viewer.", explanation: "The Gerbers and drill file are what the fab uses, not the CAD project." },
        { claim: "Confirm the assembly data matches the design.", explanation: "The BOM and pick-and-place file must use the same designators and rotations as the board." },
      ],
    },
    {
      type: "worked-example",
      title: "How many boards fit a panel?",
      problem: "A panel is 300 mm by 200 mm, and each board is 90 mm by 70 mm. Leave 5 mm between boards and no outer rail. How many boards fit, and what area is wasted?",
      steps: [
        "Across: 3 boards need 3 x 90 + 2 x 5 = 280 mm, which fits in 300 mm. Four would need 370 mm.",
        "Down: 2 boards need 2 x 70 + 5 = 145 mm, which fits in 200 mm. Three would need 220 mm.",
        "Boards per panel = 3 x 2 = 6.",
        "Board area = 6 x 90 x 70 = 37800 mm^2; panel area = 300 x 200 = 60000 mm^2, so about 63 percent is board and the rest is spacing and margin.",
      ],
      answer: "Six boards fit, using about 63 percent of the panel. Adding outer rails or tooling strips would reduce the count or the usable margin.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Your files describe your product",
      text: "Gerbers, schematics and assembly files reveal the design, the parts and sometimes the product's purpose. Share them only with the fab and assembler you trust, keep them under version control, and remember that a prototype board is still a security-relevant artefact.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A fab needs Gerbers, a drill file and an outline, plus the process options.",
        "Inspect the exported files in a viewer, including units and origin.",
        "Hand assembly uses a stencil, paste, placement and a controlled reflow profile.",
        "Bring up a new board with a current limit and a short check before power.",
      ],
    },
  ],
  resources: [ref.kicadDocs, ref.kicadDiscover, ref.adafruitSoldering],
  assessment: {
    title: "Checkpoint: ordering and assembly",
    passingPercent: 67,
    questions: [
      {
        id: "gerber",
        type: "single-choice",
        prompt: "What does a Gerber file describe?",
        options: [
          { id: "a", text: "One layer of the board, such as copper or silkscreen" },
          { id: "b", text: "The bill of materials" },
          { id: "c", text: "The firmware image" },
        ],
        correctOptionId: "a",
        explanation: "Gerbers are per-layer descriptions used by the fabrication house.",
      },
      {
        id: "panel",
        type: "numeric",
        prompt: "A 300 mm by 200 mm panel holds boards 90 mm by 70 mm with 5 mm gaps and no rails. How many boards fit?",
        unit: "boards",
        answer: 6,
        relativeTolerance: 0,
        explanation: "Three across (3 x 90 + 2 x 5 = 280 mm) and two down (2 x 70 + 5 = 145 mm) give 6 boards.",
      },
      {
        id: "check",
        type: "single-choice",
        prompt: "Why view the exported Gerbers before ordering?",
        options: [
          { id: "a", text: "They show what the fab will make, including export mistakes" },
          { id: "b", text: "They run the design rules check" },
          { id: "c", text: "They reduce the board's cost automatically" },
        ],
        correctOptionId: "a",
        explanation: "The export can differ from the CAD view, and the fab uses the files, not the project.",
      },
      {
        id: "power",
        type: "single-choice",
        prompt: "What is the first step when powering a newly assembled board?",
        options: [
          { id: "a", text: "Check for shorts and use a current-limited supply" },
          { id: "b", text: "Connect the programmer and run the firmware" },
          { id: "c", text: "Apply full current to test the regulator" },
        ],
        correctOptionId: "a",
        explanation: "A short check and a current limit prevent damage before the board is brought up.",
      },
    ],
  },
};
