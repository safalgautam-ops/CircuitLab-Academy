import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const comparators: LessonContent = {
  slug: "comparators",
  title: "Comparators",
  summary: "Turning an analog voltage into a yes-or-no answer, and why hysteresis stops the output chattering.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Explain what a comparator does and set a threshold with a divider.",
    "Explain why comparators often have open-drain outputs.",
    "Explain hysteresis and why a Schmitt trigger is used with noisy signals.",
  ],
  prerequisites: ["op-amps"],
  blocks: [
    {
      type: "paragraph",
      text: "Sometimes you do not need to know exactly what a voltage is, only whether it is above or below a limit. Is the battery low? Has the temperature passed a threshold? A comparator answers exactly that question and gives a digital output that a microcontroller can read.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Comparator", meaning: "A circuit that compares two voltages and outputs high if one is bigger and low if it is smaller." },
        { term: "Threshold", meaning: "The voltage a signal is compared against, the point where the output switches." },
        { term: "Reference voltage", meaning: "A fixed, known voltage used as the threshold." },
        { term: "Hysteresis", meaning: "Using two slightly different thresholds, one for switching on and one for switching off, so noise cannot make the output flicker." },
      ],
    },
    {
      type: "paragraph",
      text: "A comparator has the same + and − inputs as an op-amp but no feedback. If the + input is higher than the − input, the output goes high; otherwise it goes low. With its huge gain and no feedback to tame it, the output slams to one extreme or the other, which is just what you want for a yes-or-no answer. (Hysteresis, below, is the exception: it adds a little positive feedback, a resistor from the output back to the + input, or comes built into the chip.) A threshold is usually set with a voltage divider on one input: two 10 kΩ resistors across 5 V give a 2.5 V reference.",
    },
    {
      type: "paragraph",
      text: "You can use a spare op-amp as a comparator, but dedicated comparator chips switch faster and many have open-drain outputs, like the ones in the CMOS lesson. With a pull-up resistor, an open-drain output can produce whatever logic level the microcontroller needs, and several comparators can share one alarm line.",
    },
    {
      type: "reasoning",
      title: "Why a noisy signal needs hysteresis",
      points: [
        { claim: "Real signals wobble.", explanation: "A slowly changing voltage always carries a little noise riding on top of it." },
        { claim: "Near the threshold, that wobble crosses it again and again.", explanation: "Without hysteresis the output would flip on and off many times as the signal passes the threshold." },
        { claim: "Two thresholds fix it.", explanation: "Once the output switches, the threshold moves a little the other way, so small wobbles can no longer flip it back." },
      ],
    },
    {
      type: "worked-example",
      title: "A battery-low alarm with hysteresis",
      problem: "A comparator watches a battery. You want the alarm to come on when the battery falls below 3.0 V, but not to switch off again until the battery rises above 3.2 V. Which threshold applies in each state?",
      steps: [
        "While the alarm is off, the threshold is 3.0 V: the alarm turns on when the battery drops below it",
        "Once the alarm is on, the threshold moves to 3.2 V",
        "A battery wobbling between 2.95 V and 3.05 V now keeps the alarm steadily on",
      ],
      answer: "3.0 V to turn on, 3.2 V to turn off. The 0.2 V gap is the hysteresis, and it stops the alarm chattering.",
    },
    {
      type: "paragraph",
      text: "A comparator with hysteresis is called a Schmitt trigger. Many logic gates and microcontroller inputs have Schmitt-trigger inputs built in, so that slow or noisy edges, like a button press or a long cable, still produce one clean transition.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Comparators that guard chips",
      text: "Brown-out detectors, voltage monitors and tamper sensors are all comparators watching a voltage against a reference. Understanding them explains why a glitch must be short enough to slip past a monitor's reaction time, and why some secure chips react to a supply that strays even slightly outside its expected range.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.malvino, refs.sedraSmith, topicVideos.yt_UANX0KbMZfg, topicVideos.yt__ac_Z4hhGk8],
  assessment: {
    title: "Checkpoint: comparators",
    passingPercent: 75,
    questions: [
      {
        id: "output",
        type: "single-choice",
        prompt: "A comparator has 2.6 V on its + input and 2.5 V on its − input. What is its output?",
        options: [
          { id: "high", text: "High" },
          { id: "low", text: "Low" },
          { id: "between", text: "About halfway between" },
        ],
        correctOptionId: "high",
        explanation: "The + input is higher, so the output goes high.",
      },
      {
        id: "threshold",
        type: "numeric",
        prompt: "Two 10 kΩ resistors divide 5 V to set a comparator's threshold. What is the threshold, in volts?",
        unit: "V",
        answer: 2.5,
        relativeTolerance: 0.01,
        explanation: "Equal resistors give half the supply: 2.5 V.",
      },
      {
        id: "hysteresis",
        type: "single-choice",
        prompt: "What problem does hysteresis solve?",
        options: [
          { id: "chatter", text: "The output flickering as a noisy signal hovers near the threshold" },
          { id: "power", text: "High power consumption" },
          { id: "speed", text: "The comparator being too slow" },
        ],
        correctOptionId: "chatter",
        explanation: "Two thresholds mean small wobbles cannot flip the output back and forth.",
      },
    ],
  },
};
