import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const powerManagement: LessonContent = {
  slug: "power-management",
  title: "Power management and battery life",
  summary: "Sleep modes, power budgets, brown-out detection and power sequencing: how devices make a battery last.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Calculate average current for a device that sleeps most of the time.",
    "Estimate battery life from a power budget.",
    "Explain brown-out detection and power sequencing.",
  ],
  prerequisites: ["switching-regulators"],
  blocks: [
    {
      type: "paragraph",
      text: "A sensor that runs for years on a small battery does not do it by being efficient all the time. It spends almost all its time asleep and wakes briefly to do its job. Power management is the art of organising that, and it also covers what a device does when its power is unstable.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Sleep mode", meaning: "A low-power state where a chip stops most of its work and draws only a tiny current until something wakes it." },
        { term: "Power budget", meaning: "A table of how much current each part draws and for how long, used to predict battery life." },
        { term: "Average current", meaning: "The current a device would draw if its usage were spread out evenly over time." },
        { term: "Brown-out", meaning: "A dip in supply voltage that is too low for reliable operation but not a complete power cut." },
      ],
    },
    {
      type: "paragraph",
      text: "If a device draws a large current for a small fraction of the time and a tiny current the rest of the time, its average is the time-weighted mix of the two. That average is what decides battery life.",
    },
    {
      type: "equation",
      expression: "I_avg = D × I_active + (1 − D) × I_sleep",
      description: "Average current of a device that is active for a fraction D of the time.",
      variables: [
        { symbol: "I_avg", meaning: "average current", unit: "ampere (A)" },
        { symbol: "D", meaning: "fraction of time spent active, from 0 to 1", unit: "no unit" },
        { symbol: "I_active, I_sleep", meaning: "current when awake and when asleep", unit: "ampere (A)" },
      ],
      inWords: "The average current is the awake current weighted by how much of the time the device is awake, plus the sleep current weighted by how much of the time it sleeps. A device awake 1 % of the time contributes only a hundredth of its awake current to the average.",
    },
    {
      type: "reasoning",
      title: "Which current drains the battery",
      points: [
        { claim: "The duty cycle shrinks the bursts.", explanation: "Being awake 1 % of the time cuts the active current's share of the average to a hundredth." },
        { claim: "Sleep never stops.", explanation: "The sleep current flows the rest of the time, so even microamps add up." },
        { claim: "Compare the two shares before optimising.", explanation: "Whichever share is bigger is the one worth reducing. A device that wakes for 10 ms once a minute is awake under 0.02 % of the time, so a 10 mA burst averages under 2 µA and a 10 µA sleep current dominates. Wake more often and the bursts dominate instead." },
      ],
    },
    {
      type: "worked-example",
      title: "How long will the battery last?",
      problem: "A sensor draws 10 mA for 1 % of the time and 10 µA asleep. How long would a 2000 mAh battery last, ignoring self-discharge and regulator losses?",
      steps: [
        "I_avg = 0.01 × 10 mA + 0.99 × 0.010 mA",
        "I_avg = 0.1 + 0.0099 ≈ 0.11 mA",
        "Life = 2000 mAh / 0.11 mA ≈ 18 200 hours ≈ 2.1 years",
      ],
      answer: "About two years. Here the awake bursts are 0.1 mA of the 0.11 mA average, so they dominate: halving the active current would add about 1.7 years, while halving the sleep current would add only about a month.",
    },
    {
      type: "paragraph",
      text: "Unstable power is the other half of power management. When the supply dips, a chip's logic can misbehave before it stops completely: flip-flops can latch wrong values and memory writes can be corrupted. A brown-out detector is a comparator, which you will meet in the analog course, that watches the supply and holds the chip in reset whenever the voltage is below a safe threshold. Boards with several rails also need power sequencing, bringing rails up in the order the chips require, which is often handled by a dedicated power-management chip.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Brown-outs and glitching",
      text: "A voltage glitch is a deliberate, very short brown-out, timed to make one instruction fail without resetting the chip. Brown-out detectors are part of the defence, which is why attackers keep glitches shorter than the detector can react to. Measuring a device's current draw over time with a shunt resistor also shows when it wakes, computes or transmits, the starting point for power analysis.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.power, refs.malvino, topicVideos.yt_HmXfyLyN38c, topicVideos.yt__769_YIeGmI],
  assessment: {
    title: "Checkpoint: power management",
    passingPercent: 75,
    questions: [
      {
        id: "average",
        type: "numeric",
        prompt: "A device draws 20 mA for 5 % of the time and 5 µA otherwise. What is its average current, in milliamperes?",
        unit: "mA",
        answer: 1.005,
        relativeTolerance: 0.01,
        explanation: "0.05 × 20 + 0.95 × 0.005 = 1 + 0.00475 ≈ 1.005 mA.",
      },
      {
        id: "life",
        type: "numeric",
        prompt: "At that average, roughly how many hours would a 1000 mAh battery last?",
        unit: "h",
        answer: 995,
        relativeTolerance: 0.02,
        explanation: "1000 / 1.005 ≈ 995 hours, about six weeks.",
      },
      {
        id: "brownout",
        type: "single-choice",
        prompt: "What does a brown-out detector do?",
        options: [
          { id: "reset", text: "Holds the chip in reset while the supply voltage is too low" },
          { id: "boost", text: "Boosts the supply voltage when it dips" },
          { id: "charge", text: "Charges the battery" },
        ],
        correctOptionId: "reset",
        explanation: "It prevents unreliable operation by keeping the chip in reset below a safe voltage.",
      },
    ],
  },
};
