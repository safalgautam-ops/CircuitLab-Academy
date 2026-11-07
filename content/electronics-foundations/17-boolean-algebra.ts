import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs, topicVideos, tutorials } from "./shared";

export const booleanAlgebra: LessonContent = {
  slug: "boolean-algebra",
  title: "Boolean algebra and De Morgan's laws",
  summary: "The algebra of 0 and 1: the laws that let you simplify logic and turn ANDs into ORs.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Apply the basic Boolean identities to simplify expressions.",
    "Prove De Morgan's laws with a truth table and use them.",
    "Write a logic function from a truth table as a sum of products.",
  ],
  prerequisites: ["logic-gates"],
  blocks: [
    {
      type: "paragraph",
      text: "Boolean algebra is ordinary algebra with only two values. It lets you take the expression for a circuit, simplify it, and end up with fewer gates or a clearer condition in code. A handful of identities do most of the work.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Boolean algebra", meaning: "A set of rules for simplifying expressions made of AND, OR and NOT, using only 0 and 1." },
        { term: "A′ (A prime)", meaning: "Means NOT A, the opposite of A. Some books draw a bar over the letter instead." },
        { term: "Active-low", meaning: "A signal that does its job when the wire is low (0 V), marked with a bar over the name, a leading slash (/CS), a trailing # or *, or an n prefix (nRESET), such as RESET#." },
      ],
    },
    {
      type: "table",
      caption: "Useful Boolean identities",
      headers: ["Name", "AND form", "OR form"],
      rows: [
        ["Identity", "A · 1 = A", "A + 0 = A"],
        ["Null", "A · 0 = 0", "A + 1 = 1"],
        ["Idempotent", "A · A = A", "A + A = A"],
        ["Complement", "A · A′ = 0", "A + A′ = 1"],
        ["Absorption", "A · (A + B) = A", "A + A · B = A"],
        ["Distributive", "A · (B + C) = A·B + A·C", "A + B·C = (A + B)(A + C)"],
      ],
    },
    { type: "heading", text: "De Morgan's laws" },
    {
      type: "paragraph",
      text: "The two most useful rules say how NOT passes through AND and OR. NOT of an AND is the OR of the NOTs, and NOT of an OR is the AND of the NOTs. In words, “not both” is the same as “at least one is not”, and “neither” is the same as “not this and not that”.",
    },
    {
      type: "equation",
      expression: "(A · B)′ = A′ + B′     (A + B)′ = A′ · B′",
      description: "De Morgan's laws: break the bar and change the operator.",
      inWords: "NOT (A AND B) is the same as (NOT A) OR (NOT B), and NOT (A OR B) is the same as (NOT A) AND (NOT B). To push a NOT inside the brackets, flip each input and swap AND for OR, or OR for AND.",
      variables: [
        { symbol: "A, B", meaning: "logic inputs", unit: "0 or 1" },
        { symbol: "′", meaning: "NOT", unit: "none" },
      ],
    },
    {
      type: "table",
      caption: "Proof of the first law by truth table: the last two columns match in every row",
      headers: ["A", "B", "A · B", "(A · B)′", "A′ + B′"],
      rows: [
        ["0", "0", "0", "1", "1"],
        ["0", "1", "0", "1", "1"],
        ["1", "0", "0", "1", "1"],
        ["1", "1", "1", "0", "0"],
      ],
    },
    { type: "heading", text: "From a truth table to a circuit" },
    {
      type: "paragraph",
      text: "Any truth table can be turned into logic by writing a sum of products: for every row where the output is 1, AND together the inputs (inverting the ones that are 0 in that row), then OR all those terms. For XOR, the output is 1 in rows 01 and 10, giving A′·B + A·B′. The result is correct but often not the simplest, so you then simplify it with the identities, or with a Karnaugh map, a grid that makes the groupings easy to see for up to four variables.",
    },
    {
      type: "reasoning",
      title: "Why A·B + A·B′ collapses",
      points: [
        { claim: "Both terms need A.", explanation: "Factor it out to see what is left over." },
        { claim: "B + B′ is always 1.", explanation: "B is either 1 or 0, so one of the two is always true." },
        { claim: "A · 1 is just A.", explanation: "So the output only depends on A." },
      ],
    },
    {
      type: "worked-example",
      title: "Simplifying an expression",
      problem: "Simplify A·B + A·B′.",
      steps: ["Factor out A: A·(B + B′)", "Complement law: B + B′ = 1", "Identity law: A · 1 = A"],
      answer: "A. The output does not depend on B at all.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Active-low signals",
      text: "Datasheets and schematics are full of active-low signals, written with a bar over the name, a leading slash, a trailing #, or an n prefix, such as RESET#, /CS or nOE. They are true when the wire is low. De Morgan's laws are how you reason about them: a chip select that is “active when CS1 is low or CS2 is low” is the same as a NAND of the two signals. Getting this wrong is a common reason a chip will not respond when you try to talk to it off-board.",
    },
  ],
  resources: [refs.harrisDigital, tutorials.sf_digital_logic, topicVideos.yt_W4KICOSIQGs],
  assessment: {
    title: "Checkpoint: Boolean algebra",
    passingPercent: 75,
    questions: [
      {
        id: "demorgan",
        type: "single-choice",
        prompt: "Which expression equals (A + B)′?",
        options: [
          { id: "and-nots", text: "A′ · B′" },
          { id: "or-nots", text: "A′ + B′" },
          { id: "and", text: "A · B" },
        ],
        correctOptionId: "and-nots",
        explanation: "De Morgan: the NOT of an OR is the AND of the NOTs.",
      },
      {
        id: "simplify",
        type: "single-choice",
        prompt: "What does A + A·B simplify to?",
        options: [
          { id: "a", text: "A" },
          { id: "ab", text: "A · B" },
          { id: "b", text: "B" },
        ],
        correctOptionId: "a",
        explanation: "Absorption: A + A·B = A·(1 + B) = A.",
      },
      {
        id: "complement",
        type: "single-choice",
        prompt: "What is A · A′?",
        options: [
          { id: "zero", text: "0" },
          { id: "one", text: "1" },
          { id: "a", text: "A" },
        ],
        correctOptionId: "zero",
        explanation: "A signal and its inverse can never both be 1.",
      },
      {
        id: "active-low",
        type: "single-choice",
        prompt: "A signal named RESET# is…",
        options: [
          { id: "low", text: "Active when the wire is low" },
          { id: "high", text: "Active when the wire is high" },
          { id: "analog", text: "An analogue signal" },
        ],
        correctOptionId: "low",
        explanation: "The # (or a bar over the name) marks an active-low signal.",
      },
    ],
  },
};
