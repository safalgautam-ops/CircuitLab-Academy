import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const sideChannels: LessonContent = {
  slug: "side-channels",
  title: "Side channels",
  summary: "Power traces, triggers and averaging: how a device leaks what it computes without printing anything.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Explain why a power trace depends on the data being processed.",
    "Say what averaging buys and when it stops helping.",
  ],
  prerequisites: ["side-channel-attacks-in-concept"],
  blocks: [
    { type: "heading", text: "The leak is in the effort" },
    {
      type: "key-terms",
      terms: [
        { term: "Power trace", meaning: "A recording of the current a device draws over time, sampled fast enough to see individual operations." },
        { term: "EM probe", meaning: "A small coil held near a chip that picks up the magnetic field of its switching currents." },
        { term: "Trigger", meaning: "The signal that tells the recorder when to start, usually the start of the operation under study." },
        { term: "Averaging", meaning: "Adding many traces of the same operation so random noise cancels and the repeatable signal grows." },
        { term: "Correlation power analysis", meaning: "Comparing recorded traces against predicted power for guessed key bytes to find the guess that fits." },
        { term: "Leakage model", meaning: "A prediction of how much power a particular operation should draw, used as the comparison." },
      ],
    },
    {
      type: "paragraph",
      text: "A processor draws slightly different current depending on the data it handles, because a 1 costs more switching than a 0 in many implementations. Averaging 1000 traces of the same operation reduces random noise by the square root of 1000, about a factor of 32, so a difference too small to see in one trace becomes clear in the average. Averaging only works if the secret-dependent part repeats identically each time. If it changes between runs, that part averages away too and the attack needs a different model.",
    },
    {
      type: "reasoning",
      title: "Why the trigger decides the experiment",
      points: [
        { claim: "Alignment is everything.", explanation: "Traces must be cut at the same instant, or averaging smears the signal across time." },
        { claim: "The model is the hypothesis.", explanation: "Correlation tests a guess about how the key byte affects power, so a wrong model finds nothing even when the leak exists." },
      ],
    },
    {
      type: "worked-example",
      title: "How much averaging buys",
      problem:
        "A single trace has a signal buried in noise 32 times larger. How many traces must be averaged for the signal to stand out, assuming the same operation repeats exactly?",
      steps: [
        "Averaging N traces reduces random noise by the square root of N.",
        "A factor of 32 needs N = 32 squared = 1024 traces.",
      ],
      answer:
        "About 1000 traces. If the secret changes between runs, no amount of averaging recovers it and the experiment has to be redesigned.",
    },
  ],
  resources: [ref.chipwhisperer, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: side channels",
    passingPercent: 67,
    questions: [
      {
        id: "average",
        type: "single-choice",
        prompt: "What does averaging 100 traces do to random noise?",
        options: [
          { id: "a", text: "Reduces it by a factor of about 10" },
          { id: "b", text: "Removes it completely" },
          { id: "c", text: "Increases it" },
        ],
        correctOptionId: "a",
        explanation: "Noise falls with the square root of the number of traces.",
      },
      {
        id: "repeat",
        type: "single-choice",
        prompt: "When does averaging stop helping?",
        options: [
          { id: "a", text: "When the secret-dependent part changes between runs" },
          { id: "b", text: "When the device is powered from a battery" },
          { id: "c", text: "When the trigger is too fast" },
        ],
        correctOptionId: "a",
        explanation: "A changing signal averages away along with the noise.",
      },
    ],
  },
};
