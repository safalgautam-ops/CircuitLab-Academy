import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const oscilloscopeControlsAndTriggering: LessonContent = {
  slug: "oscilloscope-controls-and-triggering",
  title: "Oscilloscope controls and triggering",
  summary: "The three settings that decide whether a scope shows you anything useful: vertical scale, timebase and trigger, plus the bandwidth rule that says whether the scope can be trusted.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Set vertical scale, timebase and trigger for an unknown signal.",
    "Explain what auto, normal and single trigger modes do.",
    "Decide whether an oscilloscope has enough bandwidth for a measurement.",
  ],
  prerequisites: ["reading-timing-diagrams", "digital-signals-and-timing"],
  blocks: [
    { type: "heading", text: "A graph drawn in real time" },
    {
      type: "key-terms",
      terms: [
        { term: "Vertical scale", meaning: "Volts per division, which sets how tall the waveform appears." },
        { term: "Timebase", meaning: "Time per division, which sets how much time the screen shows." },
        { term: "Trigger", meaning: "The condition that starts the sweep, so the waveform appears stationary." },
        { term: "Trigger level", meaning: "The voltage the signal must cross to cause a trigger." },
        { term: "Acquisition mode", meaning: "How samples are turned into a trace: sample, peak detect, average or high resolution." },
        { term: "Bandwidth", meaning: "The frequency at which a scope's response falls to 70.7 percent, about 3 dB down." },
        { term: "Coupling", meaning: "Whether the input passes DC as well as AC, or blocks DC with a capacitor." },
      ],
    },
    {
      type: "paragraph",
      text: "An oscilloscope samples an input many times per second and draws those samples against time. Three controls decide whether the result is readable. The vertical scale sets volts per division, the timebase sets time per division, and the trigger decides which moment is drawn at the same place on every sweep. Without a trigger, a repetitive signal slides across the screen; with one, it stands still.",
    },
    {
      type: "table",
      caption: "The trigger modes",
      headers: ["Mode", "Behaviour", "When to use it"],
      rows: [
        ["Auto", "Sweeps even when no trigger occurs", "Finding an unknown signal; produces a moving trace if there is nothing to trigger on"],
        ["Normal", "Waits indefinitely for a trigger", "Looking for a rare event on a known signal"],
        ["Single", "Captures one sweep and stops", "One-off events such as a boot pulse or a glitch"],
        ["Roll", "Draws continuously like a chart recorder", "Very slow signals such as a battery discharging"],
      ],
    },
    {
      type: "paragraph",
      text: "The trigger level should sit in the middle of the signal's swing, not at its top or bottom, so noise does not cause repeated false triggers. Triggering on a rising edge is the usual choice for a clock or a data line; triggering on a pulse width or a runt pulse is how a scope catches a glitch that a normal edge trigger would miss. Holdoff, the time the scope waits after a trigger before accepting another, is what keeps a complex frame from being redrawn at several different points.",
    },
    { type: "heading", text: "Bandwidth is a promise about amplitude" },
    {
      type: "paragraph",
      text: "Every scope has a bandwidth, and every probe has one too. A 100 MHz scope does not show a 100 MHz signal at full height; by definition, that frequency is already 3 dB down, about 30 percent low. Worse, a signal's sharp edges contain frequencies far above its repetition rate, so a 1 MHz square wave with a 2 ns edge needs a scope with tens of megahertz of bandwidth to show that edge honestly. The common planning rule is to choose a scope with at least three to five times the bandwidth of the fastest feature you need to see.",
    },
    {
      type: "equation",
      expression: "t_r = 0.35 / BW",
      description: "The rise time a scope can display is inversely proportional to its bandwidth.",
      inWords: "The fastest rise time an instrument can show is about 0.35 divided by its bandwidth in hertz.",
      variables: [
        { symbol: "t_r", meaning: "Displayed rise time, 10 to 90 percent", unit: "s" },
        { symbol: "BW", meaning: "Instrument bandwidth", unit: "Hz" },
      ],
    },
    {
      type: "paragraph",
      text: "The scope's own rise time combines with the signal's rise time, and neither can be subtracted away. If the scope's rise time is close to the signal's, the displayed edge is dominated by the instrument. That is why the rule of three to five times bandwidth exists: it keeps the instrument's contribution small enough that the shape you see is mostly the signal.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Peak detect is for finding glitches, not for measuring them",
      text: "In sample mode the scope stores one sample per time slot, so a narrow spike can fall between samples and vanish. Peak detect stores the highest and lowest value in each slot, which makes a glitch visible. The trade is that the trace looks thicker and amplitudes of fast events are not calibrated, so switch back to sample mode before measuring.",
    },
    {
      type: "reasoning",
      title: "Choosing a bandwidth",
      points: [
        { claim: "Find the fastest edge you must see.", explanation: "A datasheet usually gives a rise time or a maximum frequency for the signal." },
        { claim: "Apply the rise-time relation.", explanation: "The bandwidth needed for that edge alone is about 0.35 divided by its rise time." },
        { claim: "Multiply by three to five for margin.", explanation: "The margin keeps the instrument's own rise time from dominating the measurement." },
      ],
    },
    {
      type: "worked-example",
      title: "Is a 100 MHz scope enough for a 10 ns edge?",
      problem: "A signal has a 10 ns rise time. What bandwidth is needed to show it, and is a 100 MHz scope with a 100 MHz probe adequate?",
      steps: [
        "Bandwidth for the edge alone = 0.35 / 10 ns = 0.35 / (10 x 10^-9 s) = 35 MHz.",
        "With the three-to-five-times rule, choose 3 x 35 = 105 MHz to 5 x 35 = 175 MHz.",
        "A 100 MHz scope is just below the lower end of that range, and its probe may have a lower bandwidth still.",
        "The scope will show the edge, but its own rise time of about 3.5 ns will add visibly to the 10 ns edge.",
      ],
      answer: "At least 35 MHz by the bare formula, and about 105 to 175 MHz for an honest measurement. The 100 MHz scope is borderline, so treat the measured edge as an upper bound on the true rise time.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Start with auto, then take control",
      text: "Press auto-setup to find an unknown signal, then immediately set the vertical scale, timebase and trigger by hand. Auto-setup is a starting point; a measurement you cannot reproduce is not evidence.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Vertical scale, timebase and trigger decide whether a trace is readable.",
        "Auto trigger finds signals; normal and single capture rare or one-off events.",
        "Set the trigger level in the middle of the swing to avoid false triggers.",
        "Bandwidth limits the fastest edge the scope can show; allow three to five times the signal's bandwidth.",
      ],
    },
  ],
  resources: [ref.sigrok, ref.saleaeSupport, ref.harrisDigital],
  assessment: {
    title: "Checkpoint: scope controls",
    passingPercent: 67,
    questions: [
      {
        id: "trigger",
        type: "single-choice",
        prompt: "What does the trigger do?",
        options: [
          { id: "a", text: "Starts the sweep at a chosen point so a repeating signal appears stationary" },
          { id: "b", text: "Amplifies the signal" },
          { id: "c", text: "Sets the sample rate" },
        ],
        correctOptionId: "a",
        explanation: "The trigger decides which moment is drawn at the same screen position on each sweep.",
      },
      {
        id: "single",
        type: "single-choice",
        prompt: "Which trigger mode captures one event and then stops?",
        options: [
          { id: "a", text: "Single" },
          { id: "b", text: "Auto" },
          { id: "c", text: "Roll" },
        ],
        correctOptionId: "a",
        explanation: "Single mode arms once, captures one sweep and holds it for inspection.",
      },
      {
        id: "bandwidth",
        type: "numeric",
        prompt: "A signal has a 5 ns rise time. Using t_r = 0.35 / BW, what bandwidth is needed for that edge alone? Give your answer in MHz.",
        unit: "MHz",
        answer: 70,
        relativeTolerance: 0.01,
        explanation: "0.35 / 5e-9 = 7e7 Hz = 70 MHz.",
      },
      {
        id: "peak-detect",
        type: "single-choice",
        prompt: "Why use peak detect mode?",
        options: [
          { id: "a", text: "To make narrow glitches visible between normal samples" },
          { id: "b", text: "To measure amplitude more accurately" },
          { id: "c", text: "To increase the bandwidth of the scope" },
        ],
        correctOptionId: "a",
        explanation: "Peak detect keeps the highest and lowest sample in each interval, so a short spike is not lost.",
      },
    ],
  },
};
