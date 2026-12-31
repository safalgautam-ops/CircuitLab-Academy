import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const photographingAndDocumentingABoard: LessonContent = {
  slug: "photographing-and-documenting-a-board",
  title: "Photographing and documenting a board",
  summary: "How to capture both sides of a board so that labels, traces and part numbers stay readable, and how to organise the images so they can be used as evidence.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Photograph a board with even light and a known scale.",
    "Choose a resolution that keeps small markings readable.",
    "Organise photographs and notes so another person can follow the analysis.",
  ],
  prerequisites: ["silkscreen-reference-designators-and-test-points", "keeping-a-lab-notebook"],
  blocks: [
    { type: "heading", text: "Why photographs come first" },
    {
      type: "key-terms",
      terms: [
        { term: "Macro photography", meaning: "Photography at close range, where the image is close to life size or larger." },
        { term: "Diffuse light", meaning: "Soft light from a large source, which reduces glare and harsh shadows." },
        { term: "Cross-polarisation", meaning: "Using polarising filters on the light and the lens to remove reflections from shiny surfaces." },
        { term: "Scale reference", meaning: "A ruler or a coin in the frame that gives the image a known size." },
        { term: "Focus stacking", meaning: "Combining several images at different focus distances into one sharp image." },
        { term: "Tile", meaning: "One section of a large subject, photographed separately and joined to the others." },
      ],
    },
    {
      type: "paragraph",
      text: "Before a probe touches anything, photograph the board. A photograph records the parts, their orientation, the connector positions and the state of every jumper, and it costs nothing to take. Later, when a connector has been moved or a part has been desoldered, the photograph answers questions that no amount of memory can. For reverse engineering it is the primary evidence, and for repair it is the reference that shows what changed.",
    },
    {
      type: "table",
      caption: "A simple capture checklist",
      headers: ["Item", "Why it matters", "Practical choice"],
      rows: [
        ["Both sides", "Parts may be on either side, and traces run through", "Photograph top and bottom before removing anything"],
        ["Even lighting", "Shadows hide markings and fake scratches", "Two diffused lamps at about 45 degrees, or a diffuser over a ring light"],
        ["Scale", "Sizes and pitches must be measurable later", "Place a steel ruler or a coin in the frame"],
        ["Focus", "Small top marks must be legible", "Use a tripod, manual focus and a small aperture, or focus stacking"],
        ["Orientation", "Images must be alignable", "Keep the board in the same orientation and note which side is up"],
        ["File names", "Images must be findable", "Board name, side, date, magnification"],
      ],
    },
    {
      type: "paragraph",
      text: "Glare is the enemy of close-up board photography. Solder mask, solder joints and metal shields reflect light, and a direct flash produces a white patch where a part number should be. Move the light to the side, put a sheet of white paper or a commercial diffuser between the light and the board, or use cross-polarisation for shiny metal. A phone camera with a diffused desk lamp often beats a good camera with a harsh flash.",
    },
    {
      type: "paragraph",
      text: "Resolution is a budget. To read a marking 0.5 mm wide, you want at least 20 pixels across it, which means about 40 pixels per millimetre. A 100 mm wide board then needs about 4000 pixels across, so a 12 megapixel camera can cover it in one frame if the lens is good and the lighting is even. If you need more detail, photograph the board in overlapping tiles and join them, keeping the same distance and light for every tile.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Document the state, not just the parts",
      text: "Photograph jumper positions, unpopulated pads, connector orientation, switch settings and any labels or stickers. Those details are exactly what gets lost when a board is disassembled, and they are often the difference between a working device and a dead one.",
    },
    {
      type: "reasoning",
      title: "Working out the resolution you need",
      points: [
        { claim: "Decide the smallest feature you must read.", explanation: "A part marking, a trace width or a pad edge, measured in millimetres." },
        { claim: "Choose pixels per millimetre.", explanation: "About 40 pixels per millimetre keeps a 0.5 mm marking legible at 20 pixels." },
        { claim: "Multiply by the board width to get the sensor width.", explanation: "That gives the horizontal resolution the camera must provide, before cropping." },
      ],
    },
    {
      type: "worked-example",
      title: "Can one frame capture the board?",
      problem: "A board is 120 mm wide. You want 40 pixels per millimetre so that small markings stay readable. How many pixels wide must the image be, and is a 4000-pixel-wide camera enough?",
      steps: [
        "Pixels needed = 120 mm x 40 pixels/mm = 4800 pixels.",
        "A 4000-pixel-wide camera gives 4000 / 120 = 33 pixels per millimetre, below the target.",
        "Options: use a higher-resolution camera, photograph the board in two overlapping halves, or accept less detail on the full-board shot and take close-ups of the parts that matter.",
        "For the close-ups, keep the same lighting and include a scale in each frame.",
      ],
      answer: "4800 pixels are needed for the target, so a 4000-pixel camera is not quite enough in one frame. Two overlapping tiles, or a higher-resolution camera, keep the markings readable.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Photographs can contain secrets",
      text: "A board photograph may show a serial number, a key label, a customer logo or a tamper seal. Treat images as sensitive, store them with your notes, and redact identifiers before sharing them outside the team.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Photograph both sides and the board's state before touching anything.",
        "Diffused side lighting and a scale reference make small markings readable.",
        "About 40 pixels per millimetre keeps 0.5 mm markings legible.",
        "Name and organise images so they can be matched to notes and to the device.",
      ],
    },
  ],
  resources: [ref.kicadDocs, ref.oshwa, ref.adafruitSoldering],
  assessment: {
    title: "Checkpoint: board photography",
    passingPercent: 67,
    questions: [
      {
        id: "lighting",
        type: "single-choice",
        prompt: "Why is diffuse light better than a direct flash for board photography?",
        options: [
          { id: "a", text: "It reduces glare that hides markings" },
          { id: "b", text: "It increases the camera's resolution" },
          { id: "c", text: "It makes the board look larger" },
        ],
        correctOptionId: "a",
        explanation: "Soft light from a large source avoids the bright reflections that obscure part numbers.",
      },
      {
        id: "resolution",
        type: "numeric",
        prompt: "A board is 80 mm wide and you want 40 pixels per millimetre. How many pixels wide must the image be?",
        unit: "pixels",
        answer: 3200,
        relativeTolerance: 0,
        explanation: "80 x 40 = 3200 pixels.",
      },
      {
        id: "scale",
        type: "single-choice",
        prompt: "Why include a ruler or coin in the frame?",
        options: [
          { id: "a", text: "It gives the image a known scale for later measurements" },
          { id: "b", text: "It improves the lighting" },
          { id: "c", text: "It marks pin one" },
        ],
        correctOptionId: "a",
        explanation: "A scale reference lets anyone measure features from the photograph.",
      },
      {
        id: "state",
        type: "multiple-choice",
        prompt: "Which details should be photographed before disassembly?",
        options: [
          { id: "a", text: "Jumper and switch positions" },
          { id: "b", text: "Connector orientation" },
          { id: "c", text: "The board's purchase price" },
        ],
        correctOptionIds: ["a", "b"],
        explanation: "Physical configuration is lost when the board is taken apart; price is not a physical state.",
      },
    ],
  },
};
