import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const patternAndStateTriggers: LessonContent = {
  slug: "pattern-and-state-triggers",
  title: "Pattern, state and sequence triggers",
  summary: "How to catch a rare event instead of recording idle time, using pattern triggers, timeouts, sequences and the sample rate needed to see the event at all.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Choose a trigger type for a rare or state-dependent fault.",
    "Explain how a timeout trigger catches a bus that stops.",
    "Decide the sample rate and window needed to capture a short event.",
  ],
  prerequisites: ["logic-analyser-basics"],
  blocks: [
    { type: "heading", text: "Catch the event, not the wait" },
    {
      type: "key-terms",
      terms: [
        { term: "Pattern trigger", meaning: "A trigger that fires when a set of lines has a chosen combination of levels." },
        { term: "State trigger", meaning: "A trigger that fires when a bus enters a chosen state, such as a specific address or opcode." },
        { term: "Sequence trigger", meaning: "A trigger that fires only after a defined series of events." },
        { term: "Timeout trigger", meaning: "A trigger that fires when a condition persists too long, such as a clock that stops." },
        { term: "Holdoff", meaning: "A delay after a trigger during which new triggers are ignored." },
        { term: "Pre-trigger", meaning: "The portion of the capture kept from before the trigger." },
      ],
    },
    {
      type: "paragraph",
      text: "A fault that happens once every few minutes will not be found by recording continuously: the capture is almost all idle time and the window is too short. A trigger turns the instrument into a watchman. It waits for the condition that marks the fault and records the moment, with enough pre-trigger data to show what led up to it. The art is choosing a condition that is specific enough not to fire constantly and broad enough not to miss the event.",
    },
    {
      type: "table",
      caption: "Trigger types and the faults they catch",
      headers: ["Trigger", "Condition", "Good for"],
      rows: [
        ["Edge", "A chosen transition on one line", "A signal that should be present but is not"],
        ["Pattern", "A combination such as CS low and address lines equal to 0x50", "Bus traffic to one device"],
        ["State", "A decoded value, such as an I2C address or a UART byte", "A specific command or reply"],
        ["Sequence", "Event A then event B within a time", "A reset followed by a failure to boot"],
        ["Timeout", "A line or clock stays inactive too long", "A hang, a stalled clock or a missing heartbeat"],
        ["Pulse width", "A pulse shorter or longer than a limit", "Glitches and runt pulses"],
      ],
    },
    {
      type: "paragraph",
      text: "The sample rate still has to be high enough. A trigger can only fire on what the analyser sampled, so a 100 nanosecond glitch on a line sampled at 1 MS/s is invisible, no matter how clever the trigger. The rule from the UART capture applies here: sample at least several times faster than the shortest event you need to see, and check that the analyser's trigger logic runs at the full sample rate rather than on a slower internal clock.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Pre-trigger is where the cause lives",
      text: "A trigger records the moment the fault became visible. The reason is usually just before it: a clock edge, a reset pulse, a bus transaction that timed out. Set the pre-trigger buffer to at least half the capture, and look backwards from the trigger point before forming a theory.",
    },
    {
      type: "paragraph",
      text: "Holdoff stops a bust signal from filling the buffer with repeated triggers. If a device retries a failed transaction every millisecond, a trigger on the first address byte fires a thousand times a second. A holdoff longer than the retry interval makes the instrument record the first failure and ignore the noise that follows, so the capture shows the beginning of the problem rather than its steady state.",
    },
    {
      type: "paragraph",
      text: "Sequence triggers are the most powerful and the easiest to misconfigure. \"Reset goes low, then the boot clock does not start within 5 ms\" describes a fault precisely, but the two conditions need the right order, the right timeout and the right channels. Build the sequence in stages: first confirm the reset event triggers, then add the second condition, then add the timeout. A sequence that never fires may be correct, or it may be watching the wrong lines.",
    },
    {
      type: "reasoning",
      title: "Checking that the capture can see the event",
      points: [
        { claim: "Estimate the event's duration.", explanation: "A glitch may last tens of nanoseconds; a bus stall lasts milliseconds." },
        { claim: "Choose at least five to ten samples across it.", explanation: "Fewer samples make the event hard to distinguish from noise or to measure." },
        { claim: "Check the window covers the pre-trigger and post-trigger needs.", explanation: "Depth divided by sample rate gives the time the capture can hold." },
      ],
    },
    {
      type: "worked-example",
      title: "Catching a 20 microsecond stall",
      problem: "A firmware bug causes a 20 microsecond gap in an SPI clock. You want at least 5 samples inside the gap and a 1 second capture window. What sample rate and depth do you need?",
      steps: [
        "Five samples across 20 us means one sample every 4 us, so the minimum rate is 1 / 4 us = 250 kS/s.",
        "Choose a comfortable rate, say 5 MS/s, which gives 100 samples across the gap.",
        "For a 1 second window at 5 MS/s, the depth must be 5,000,000 samples per channel.",
        "If the analyser cannot hold that, trigger on the timeout and shorten the window rather than reducing the rate below the point where the gap disappears.",
      ],
      answer: "At least 250 kS/s for the gap, and in practice about 5 MS/s with a depth of 5 million samples for a one second window. The trigger should fire on the clock staying idle longer than the normal gap.",
    },
    {
      type: "callout",
      tone: "application",
      title: "A trigger that never fires is a result",
      text: "If a well-configured trigger does not fire during a long run, the condition did not occur, which rules out that hypothesis. Record how long the instrument watched and what it was watching, so the absence of a trigger becomes evidence rather than an unexplained failure.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Triggers turn a long watch into a short, relevant capture.",
        "Choose pattern, state, sequence or timeout triggers for rare and state-dependent faults.",
        "The sample rate must be high enough to see the event before a trigger can catch it.",
        "Set pre-trigger and holdoff so the cause is included and retries do not flood the buffer.",
      ],
    },
  ],
  resources: [ref.sigrok, ref.saleaeSupport, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: advanced triggers",
    passingPercent: 67,
    questions: [
      {
        id: "timeout",
        type: "single-choice",
        prompt: "Which trigger catches a clock that stops?",
        options: [
          { id: "a", text: "A timeout trigger on inactivity" },
          { id: "b", text: "A rising-edge trigger" },
          { id: "c", text: "A pattern trigger on all lines high" },
        ],
        correctOptionId: "a",
        explanation: "A timeout fires when a line or clock stays inactive longer than allowed.",
      },
      {
        id: "rate",
        type: "numeric",
        prompt: "You need 5 samples across a 20 microsecond event. What is the minimum sample rate in kS/s?",
        unit: "kS/s",
        answer: 250,
        relativeTolerance: 0.01,
        explanation: "One sample every 4 us is 250,000 samples per second, or 250 kS/s.",
      },
      {
        id: "pretrigger",
        type: "single-choice",
        prompt: "Why keep a large pre-trigger buffer?",
        options: [
          { id: "a", text: "The cause of the trigger usually happens just before it" },
          { id: "b", text: "It increases the sample rate" },
          { id: "c", text: "It reduces the memory needed" },
        ],
        correctOptionId: "a",
        explanation: "Pre-trigger samples show the events leading up to the fault.",
      },
      {
        id: "holdoff",
        type: "single-choice",
        prompt: "What does holdoff prevent?",
        options: [
          { id: "a", text: "Repeated retries from filling the buffer with identical triggers" },
          { id: "b", text: "The analyser from connecting to ground" },
          { id: "c", text: "The decode from showing addresses" },
        ],
        correctOptionId: "a",
        explanation: "Holdoff ignores new triggers for a set time, so the capture shows the first event rather than every retry.",
      },
    ],
  },
};
