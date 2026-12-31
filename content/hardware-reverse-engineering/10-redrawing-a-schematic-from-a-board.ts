import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const redrawingASchematicFromABoard: LessonContent = {
  slug: "redrawing-a-schematic-from-a-board",
  title: "Redrawing a schematic from a board",
  summary: "A repeatable process for turning a physical board into a readable schematic, from block diagram to verified nets, and the mistakes that make a redrawn schematic useless.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Plan a reverse-engineered schematic before drawing anything.",
    "Draw blocks and nets in an order that lets each step be checked.",
    "Verify a redrawn schematic against the board with measurements.",
  ],
  prerequisites: ["continuity-tracing-with-a-multimeter"],
  blocks: [
    { type: "heading", text: "A schematic is a claim about the board" },
    {
      type: "key-terms",
      terms: [
        { term: "Block diagram", meaning: "A drawing of the functional sections of a board and how they connect, before individual parts are drawn." },
        { term: "Net", meaning: "One electrical node: every pad and trace that are directly connected." },
        { term: "Net label", meaning: "A name attached to a net so it can be referenced without drawing every wire." },
        { term: "Reference designator", meaning: "The unique label of a component, such as R7 or U2." },
        { term: "Bill of materials (BOM)", meaning: "The list of parts, values and designators needed to build the board." },
        { term: "Verification", meaning: "Checking the drawing against the physical board, not just against itself." },
      ],
    },
    {
      type: "paragraph",
      text: "A redrawn schematic is a model, and like any model it can be wrong in ways that look convincing. The goal is not a beautiful drawing; it is a drawing that another person can use to understand, repair or reproduce the board. That means every net must be traceable to evidence, every part must have a designator and a value, and every uncertain point must be marked as uncertain rather than filled in by guesswork.",
    },
    {
      type: "list",
      style: "numbered",
      items: [
        "Photograph both sides and record every designator, marking and connector before touching the board.",
        "Draw a block diagram: power entry, conversion, processor, memory, interfaces, connectors, indicators.",
        "Identify the power rails and draw them first, because most other blocks connect to them.",
        "Draw the processor and its immediate neighbours: crystal, decoupling, reset, boot straps, debug header.",
        "Add each interface block, one at a time, with its connector and protection parts.",
        "Trace each net with a meter, mark it on the photograph, and give it a label in the drawing.",
        "Check every drawing step against the board, then review the whole schematic for unconnected pins.",
      ],
    },
    {
      type: "paragraph",
      text: "Draw the power section first. It is small, it is easy to verify, and it defines the rails that every other block uses. A regulator's input, output, ground and feedback divider can be traced in a few minutes, and the result gives names to the rails that the rest of the drawing will reference. Starting with the processor instead tends to produce a tangle of unnamed nets that is hard to check.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Mark uncertainty explicitly",
      text: "When a value is unreadable or a connection is hidden under a part, write a question mark and a note instead of inventing a number. A schematic with three marked uncertainties is more useful than one with three confident guesses, because the next person knows exactly what to check.",
    },
    { type: "heading", text: "Reading a section you already know" },
    {
      type: "paragraph",
      text: "Recognising a familiar circuit speeds up the redraw and gives a way to check the tracing. A resistor from a rail to a node and another from that node to ground is a divider, and its output voltage can be predicted and measured. An op-amp with a resistor from output to inverting input and another from the inverting input to ground is a non-inverting amplifier with a gain of 1 + Rf/Rg. If the measured voltage disagrees with the predicted one, either the tracing or the assumption about the circuit is wrong, and both are worth checking.",
    },
    {
      type: "equation",
      expression: "V_out = V_in x R2 / (R1 + R2)",
      description: "The output of an unloaded voltage divider.",
      inWords: "The divided voltage is the input voltage times the lower resistor divided by the sum of both resistors.",
      variables: [
        { symbol: "V_out", meaning: "Voltage across the lower resistor", unit: "V" },
        { symbol: "V_in", meaning: "Voltage across the whole divider", unit: "V" },
        { symbol: "R1", meaning: "Upper resistor, from input to the output node", unit: "ohm" },
        { symbol: "R2", meaning: "Lower resistor, from the output node to ground", unit: "ohm" },
      ],
    },
    {
      type: "paragraph",
      text: "A divider is also a reminder that a measurement loads the circuit. A multimeter's input resistance is high, typically 10 megohms, so it barely affects a divider made of kilohm resistors. A probe or a following stage with a low input impedance will change the voltage it is measuring, and that is a circuit behaviour, not a tracing error. When a calculated and measured value disagree, check the load before doubting the schematic.",
    },
    {
      type: "reasoning",
      title: "Checking a traced divider",
      points: [
        { claim: "Identify the two resistors and the node between them.", explanation: "One resistor goes to the source, the other to ground, and the measurement point is their junction." },
        { claim: "Read the values and compute the ratio.", explanation: "The output is the input times the lower resistance over the sum." },
        { claim: "Measure the node and compare.", explanation: "A large disagreement means the tracing, the resistor value or the load is not what you assumed." },
      ],
    },
    {
      type: "worked-example",
      title: "Predicting a divider's output",
      problem: "A board has 10 kOhm from a 3.3 V rail to a node, and 4.7 kOhm from that node to ground. What voltage should the node show, and what does a reading of 1.05 V tell you?",
      steps: [
        "R1 = 10 kOhm, R2 = 4.7 kOhm, so R1 + R2 = 14.7 kOhm.",
        "V_out = 3.3 V x 4.7 / 14.7 = 3.3 x 0.3197 = 1.055 V.",
        "A reading of 1.05 V agrees within a few millivolts, which is well inside resistor tolerance.",
        "A reading near 3.3 V would suggest the lower resistor is missing or the node is not where you think it is.",
      ],
      answer: "About 1.06 V. The measured 1.05 V confirms the divider and the tracing, so the schematic can record those values with confidence.",
    },
    {
      type: "callout",
      tone: "security",
      title: "A schematic is sensitive material",
      text: "A complete schematic of a product can reveal how it works, what protects it and where its weaknesses are. Keep redrawn schematics with the same care as the device, and share them only with people who are authorised to see them.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Plan the drawing as a block diagram, then fill in nets and values.",
        "Draw and verify the power section first, so every rail has a name.",
        "Trace each net with a meter and mark uncertainties instead of guessing.",
        "Use familiar circuits such as dividers to check the tracing against measured voltages.",
      ],
    },
  ],
  resources: [ref.malvino, ref.kicadDocs, ref.sparkfunMultimeter],
  assessment: {
    title: "Checkpoint: redrawing a schematic",
    passingPercent: 67,
    questions: [
      {
        id: "order",
        type: "single-choice",
        prompt: "Which section should be drawn and verified first?",
        options: [
          { id: "a", text: "The power entry and conversion" },
          { id: "b", text: "The processor's debug header" },
          { id: "c", text: "The indicator LEDs" },
        ],
        correctOptionId: "a",
        explanation: "The power section is small, verifiable and names the rails every other block uses.",
      },
      {
        id: "divider",
        type: "numeric",
        prompt: "A divider has 10 kOhm from 5 V to the output node and 10 kOhm from the node to ground. What is the output voltage in volts?",
        unit: "V",
        answer: 2.5,
        relativeTolerance: 0.01,
        explanation: "Equal resistors divide the input in half: 5 x 10 / 20 = 2.5 V.",
      },
      {
        id: "uncertainty",
        type: "single-choice",
        prompt: "A resistor's marking is unreadable. What should the schematic show?",
        options: [
          { id: "a", text: "A marked uncertainty with a note to measure it" },
          { id: "b", text: "A plausible value with no note" },
          { id: "c", text: "Nothing at all" },
        ],
        correctOptionId: "a",
        explanation: "Explicit uncertainty tells the next person what still needs checking.",
      },
      {
        id: "load",
        type: "single-choice",
        prompt: "Why can a measured divider voltage differ from the calculated one?",
        options: [
          { id: "a", text: "The measurement or the following circuit loads the node" },
          { id: "b", text: "Resistors do not obey Ohm's law" },
          { id: "c", text: "The meter adds voltage" },
        ],
        correctOptionId: "a",
        explanation: "A load draws current from the node and changes the divider's output.",
      },
    ],
  },
};
