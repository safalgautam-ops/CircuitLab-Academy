import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const sideChannelAttacksInConcept: LessonContent = {
  slug: "side-channel-attacks-in-concept",
  title: "Side-channel attacks in concept",
  summary: "How a device's power use, timing or radio emissions can leak what it is computing, why that matters for keys, and which defences reduce the leak.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Explain what a side channel is and give three examples.",
    "Describe how a simple power analysis can reveal a secret-dependent operation.",
    "Name the main countermeasures and what each costs.",
  ],
  prerequisites: ["jtag-swd-and-readout-protection"],
  blocks: [
    { type: "heading", text: "The device leaks while it works" },
    {
      type: "key-terms",
      terms: [
        { term: "Side channel", meaning: "Information leaked by a device's physical behaviour rather than by its intended output." },
        { term: "Power analysis", meaning: "Inferring secrets from the current a device draws while it computes." },
        { term: "Timing attack", meaning: "Inferring secrets from how long an operation takes." },
        { term: "Electromagnetic leakage", meaning: "Signals emitted by a device that correlate with its internal activity." },
        { term: "Correlation power analysis", meaning: "Comparing many power traces against a model to find the key." },
        { term: "Masking", meaning: "Splitting a secret into random shares so no single value correlates with it." },
        { term: "Constant-time code", meaning: "Code whose execution time does not depend on secret data." },
      ],
    },
    {
      type: "paragraph",
      text: "A processor draws current that changes with what it is doing. A memory access, a multiplication and a branch each have a characteristic signature, and when the operation depends on a secret, the current can reveal something about it. The same is true of timing: an early-exit comparison leaks how many bytes matched, and a table lookup whose address depends on a key leaks through cache behaviour. None of this requires reading the firmware; the device tells on itself through its physical behaviour.",
    },
    {
      type: "table",
      caption: "Common side channels and what they leak",
      headers: ["Channel", "Observed with", "Typical leak"],
      rows: [
        ["Power consumption", "A shunt resistor and an oscilloscope", "Operations, data-dependent activity, key bytes"],
        ["Timing", "A clock or a protocol response time", "How much of a comparison matched, which branch ran"],
        ["Electromagnetic emissions", "A near-field probe and a scope", "Local activity, sometimes with better spatial resolution than power"],
        ["Cache and memory access", "Timing of code that shares a cache", "Which table entries were used"],
        ["Acoustic noise", "A microphone", "Switching activity in some components"],
      ],
    },
    {
      type: "paragraph",
      text: "Simple power analysis looks at one trace and identifies visible features, such as a sequence of operations that depends on a key bit in a naive implementation. Differential and correlation power analysis use many traces and statistics: the attacker guesses a small part of the key, predicts the device's activity for each guess, and correlates the prediction with the measured traces. The guess that correlates best is likely correct, and the process repeats for each key byte. This is why a 128-bit key can fall to an attack that never tries 2^128 possibilities.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Concept, not a recipe",
      text: "This lesson explains why the leak exists and how defenders reason about it. Performing the attack requires equipment, a target you own or are authorised to test, and care with the device's power and clock. An unexplained glitch or over-voltage can destroy a board, and attacking a device you do not own is unlawful.",
    },
    { type: "heading", text: "Reducing the leak" },
    {
      type: "paragraph",
      text: "Defences fall into two families. Hiding makes the leak harder to observe: balancing the current draw, adding random delays, or using a constant-time implementation so the timing does not depend on secrets. Masking makes the leak harder to interpret: the secret is split into random shares, and every operation is done on the shares, so no single intermediate value correlates with the key. Both cost performance, memory and design effort, and both must be implemented carefully, because a single unmasked operation can undo the rest.",
    },
    {
      type: "paragraph",
      text: "Constant-time programming is the cheapest defence and the easiest to get wrong. A comparison that returns as soon as it finds a mismatch leaks the length of the matching prefix. A table lookup indexed by a secret leaks through the memory address. A branch on a secret leaks through timing. Rewriting these as fixed-time operations, such as comparing every byte and combining the results, removes the obvious leak, though it does not address power or electromagnetic analysis.",
    },
    {
      type: "paragraph",
      text: "Evaluation uses the same idea in reverse. A lab measures a device's traces and estimates how many are needed to recover a key, which is a practical measure of the defence. A device that needs millions of traces is much harder to attack than one that needs a few hundred. Standards such as the Common Criteria and PSA Certified define levels of resistance, and the right level depends on the asset and the attacker in the threat model.",
    },
    {
      type: "equation",
      expression: "guesses per key byte = 2^8 = 256",
      description: "The search space for one byte in a divide-and-conquer side-channel attack.",
      inWords: "Instead of trying every whole key, the attacker recovers one byte at a time, so each step has only 256 candidates.",
      variables: [
        { symbol: "256", meaning: "The number of possible values of one byte", unit: "none" },
        { symbol: "key bytes", meaning: "How many bytes must be recovered separately", unit: "bytes" },
      ],
    },
    {
      type: "paragraph",
      text: "For a 128-bit key, a brute-force search has 2^128 candidates, which is impossible. Recovering it one byte at a time reduces the work to 16 separate searches of 256 candidates each, which is trivial. The side channel is what makes the small search possible: it tells the attacker which of the 256 candidates is right. That is why a leak can turn an impractical attack into a practical one without weakening the algorithm itself.",
    },
    {
      type: "reasoning",
      title: "Reasoning about a side-channel risk",
      points: [
        { claim: "Ask whether the secret-dependent operation is observable.", explanation: "Power, timing and emissions are the usual channels; the equipment sets the cost." },
        { claim: "Ask how many traces an attack would need.", explanation: "A large number means the defence is working, though it is a measurement, not a proof." },
        { claim: "Compare the cost of defence with the value of the asset.", explanation: "Masking every operation is expensive; protect the operations that touch keys." },
      ],
    },
    {
      type: "worked-example",
      title: "Whole-key search against byte-by-byte search",
      problem: "A device uses a 128-bit key. How many candidates must a brute-force search try, and how many does a side-channel attack try if it recovers one byte at a time?",
      steps: [
        "Brute force: 2^128, about 3.4 x 10^38 candidates.",
        "Byte by byte: 16 bytes, each with 2^8 = 256 candidates.",
        "Total candidates for the side-channel attack = 16 x 256 = 4096.",
        "The side channel is what identifies the correct candidate at each step; without it, the 256 guesses per byte would not be distinguishable.",
      ],
      answer: "About 3.4 x 10^38 against 4096. The algorithm is unchanged; the physical leak is what makes the smaller search possible.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Defence follows the asset",
      text: "A device that stores a long-lived private key needs strong side-channel protection. A device that stores a session token with a short life needs less. The threat model, not a generic checklist, decides how much performance and cost to spend on hiding and masking.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Side channels leak through power, timing, emissions and shared resources.",
        "A leak can reduce a 2^128 search to a few thousand candidates.",
        "Hiding and masking are the main defences, and both cost performance.",
        "Constant-time code removes timing leaks but not power or electromagnetic ones.",
      ],
    },
  ],
  resources: [ref.chipwhisperer, ref.andersonSecurity, ref.psaCertified],
  assessment: {
    title: "Checkpoint: side channels",
    passingPercent: 67,
    questions: [
      {
        id: "definition",
        type: "single-choice",
        prompt: "What is a side channel?",
        options: [
          { id: "a", text: "Information leaked by a device's physical behaviour rather than its intended output" },
          { id: "b", text: "A second network connection" },
          { id: "c", text: "A backup debug port" },
        ],
        correctOptionId: "a",
        explanation: "Power, timing and emissions are side channels because they are by-products of computation.",
      },
      {
        id: "count",
        type: "numeric",
        prompt: "A side-channel attack recovers a 128-bit key one byte at a time, testing 256 candidates per byte. How many candidates in total?",
        unit: "candidates",
        answer: 4096,
        relativeTolerance: 0,
        explanation: "16 bytes x 256 = 4096.",
      },
      {
        id: "timing",
        type: "single-choice",
        prompt: "Which code leaks through timing?",
        options: [
          { id: "a", text: "A comparison that returns at the first mismatching byte" },
          { id: "b", text: "A loop that always runs the same number of iterations" },
          { id: "c", text: "A fixed delay before boot" },
        ],
        correctOptionId: "a",
        explanation: "Early exit makes the run time depend on how much of the secret matched.",
      },
      {
        id: "masking",
        type: "single-choice",
        prompt: "What does masking do?",
        options: [
          { id: "a", text: "Splits a secret into random shares so intermediates do not correlate with it" },
          { id: "b", text: "Encrypts the firmware image" },
          { id: "c", text: "Hides the debug port" },
        ],
        correctOptionId: "a",
        explanation: "Masking randomises the representation of the secret during computation.",
      },
    ],
  },
};
