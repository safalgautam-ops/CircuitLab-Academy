import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const probingSafely: LessonContent = {
  slug: "probing-safely",
  title: "Probing safely and avoiding shorts",
  summary: "How to place a probe without shorting neighbouring pins, why the probe's ground lead matters as much as its tip, and how to read a measurement's accuracy.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Connect a probe and its ground without creating a short or a ground loop.",
    "Choose a meter range and interpret the accuracy of a reading.",
    "Describe practices that keep a powered board and the person probing it safe.",
  ],
  prerequisites: ["multimeters-and-measurement", "bench-supplies-and-current-limits"],
  blocks: [
    { type: "heading", text: "The probe is part of the circuit" },
    {
      type: "key-terms",
      terms: [
        { term: "Probe tip", meaning: "The sharp point that contacts the node being measured." },
        { term: "Ground clip", meaning: "The reference connection for a probe, which must go to the circuit's ground." },
        { term: "10x probe", meaning: "An oscilloscope probe that divides the signal by ten and presents a higher, predictable load." },
        { term: "Probe compensation", meaning: "Adjusting a 10x probe so its response matches the oscilloscope's input." },
        { term: "Accuracy", meaning: "The datasheet's limit on how far a reading can be from the true value, often quoted as a percentage plus digits." },
        { term: "Resolution", meaning: "The smallest change a display can show, set by the selected range." },
        { term: "Short circuit", meaning: "An unintended low-resistance path between two nodes." },
      ],
    },
    {
      type: "paragraph",
      text: "A probe is not a passive observer. Its tip adds capacitance, its lead adds inductance, and its ground clip completes a circuit. On a fine-pitch board, a slip of the tip can bridge two pins and short a supply to ground, which is why the meter's continuity beep is often followed by a dead board. Safe probing is mostly about reducing the chance of that slip and about knowing what the probe itself does to the signal.",
    },
    {
      type: "table",
      caption: "What each probe connection does",
      headers: ["Connection", "Effect", "Practice"],
      rows: [
        ["Tip on a node", "Adds a few picofarads with a 10x probe, more with a 1x probe", "Use 10x for anything fast; accept the lower signal"],
        ["Ground clip on circuit ground", "Provides the reference and a return path for the probe", "Connect it before the tip and remove it after"],
        ["Ground clip on the wrong node", "Shorts that node to ground through the probe", "Check the clip's node before powering up"],
        ["Long ground lead", "Adds inductance, causing ringing and false readings", "Use the shortest ground path available"],
        ["Two probes with separate clips", "Can create a ground loop and pick up noise", "Clip both to the same ground point"],
      ],
    },
    {
      type: "paragraph",
      text: "The ground clip is where most accidents happen. Clip it to a known ground before touching the tip to anything, and never let it dangle where it can touch a supply rail. On a board with several ground points, use the one nearest the signal so the loop between probe and board is small. If the board is floating, the probe's ground clip defines its reference, which can be surprising: an isolated supply and an earthed oscilloscope create a path through the probe that did not exist before.",
    },
    {
      type: "callout",
      tone: "safety",
      title: "One hand, low voltage, power off first",
      text: "Keep one hand in your pocket or away from the board when probing a live circuit, so current cannot pass across your chest. Connect and move probes with the power off where possible, and keep every experiment at low voltage. A bench supply with a current limit is not a substitute for careful probing.",
    },
    { type: "heading", text: "Reading a number honestly" },
    {
      type: "paragraph",
      text: "A multimeter display has more digits than it has accuracy. On a 3.5 digit meter, the 20 V range shows 0.01 V steps, but the accuracy might be plus or minus 0.5 percent of the reading plus 2 digits. At 3.30 V that is plus or minus (0.0165 + 0.02) V, about 37 mV. Reporting 3.30 V as if it were exact hides the fact that the true value could be 3.26 V or 3.34 V, which matters when a chip's minimum supply is 3.14 V or its maximum is 3.46 V.",
    },
    {
      type: "paragraph",
      text: "Range selection is a trade between resolution and safety. A 20 V range reads a 3.3 V rail with 10 mV steps; a 200 V range reads it with 100 mV steps. Autoranging meters handle this for you but take a moment to settle, which can hide a brief event. For a slowly changing supply, a fixed range above the expected value is often the clearest choice. For anything fast, a multimeter is the wrong instrument: its reading is an average, and a 1 microsecond glitch is invisible.",
    },
    {
      type: "paragraph",
      text: "Current measurement is different from voltage measurement and deserves its own care. The meter must be in series with the circuit, so the current flows through it, and its internal shunt adds a small resistance. Leaving the meter in current mode and then connecting it across a supply creates a near short through the shunt and blows the meter's fuse. Check the leads' sockets and the mode before every measurement, and put the leads back to voltage mode when you are done.",
    },
    {
      type: "reasoning",
      title: "Turning a display into a real value",
      points: [
        { claim: "Note the range and the resolution.", explanation: "A 20 V range on a 3.5 digit meter resolves 0.01 V per count." },
        { claim: "Apply the accuracy specification.", explanation: "Add the percentage of reading to the digit count to get the worst-case error." },
        { claim: "Compare the interval with the circuit's limits.", explanation: "If the whole interval is inside the allowed range, the measurement proves the rail is acceptable." },
      ],
    },
    {
      type: "worked-example",
      title: "How much can a 3.30 V reading be off?",
      problem: "A meter on the 20 V range reads 3.30 V. Its accuracy is plus or minus 0.5 percent of reading plus 2 digits, and the range resolves 0.01 V. What is the worst-case true voltage?",
      steps: [
        "Percentage term: 0.5 percent of 3.30 V = 0.0165 V.",
        "Digit term: 2 digits x 0.01 V = 0.02 V.",
        "Total error: 0.0165 + 0.02 = 0.0365 V, about 37 mV.",
        "The true value lies between 3.30 - 0.037 = 3.263 V and 3.30 + 0.037 = 3.337 V.",
      ],
      answer: "Between about 3.26 V and 3.34 V. The reading is consistent with a 3.3 V rail, and also with a rail that is a little low.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Probe points designed for you",
      text: "Boards often provide test points, labelled vias and a dedicated ground pin near the signals. Use them. A test point is a larger, stronger target than a 0.5 mm pin, and it exists precisely so that a probe does not have to risk the chip's pins.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "The probe and its ground lead are part of the circuit; keep the ground path short and correct.",
        "Connect ground before the tip, and work with the power off where possible.",
        "A display's digits exceed its accuracy: apply the percentage plus digits specification.",
        "Current measurement needs the meter in series, and a mistake can blow its fuse.",
      ],
    },
  ],
  resources: [ref.flukeDmm, ref.sf_how_to_power_a_project, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: probing safely",
    passingPercent: 67,
    questions: [
      {
        id: "ground-clip",
        type: "single-choice",
        prompt: "Where should an oscilloscope probe's ground clip go?",
        options: [
          { id: "a", text: "To circuit ground, as close to the signal as practical" },
          { id: "b", text: "To the supply rail being measured" },
          { id: "c", text: "Nowhere; it can be left disconnected" },
        ],
        correctOptionId: "a",
        explanation: "The clip provides the reference and return path; a short connection to ground keeps the loop small.",
      },
      {
        id: "error",
        type: "numeric",
        prompt: "A meter reads 5.00 V with an accuracy of plus or minus 1 percent of reading plus 2 digits, and a resolution of 0.01 V. What is the total error in volts?",
        unit: "V",
        answer: 0.07,
        relativeTolerance: 0.02,
        explanation: "1 percent of 5.00 V is 0.05 V, plus 2 digits at 0.01 V is 0.02 V, giving 0.07 V.",
      },
      {
        id: "current-mode",
        type: "single-choice",
        prompt: "What happens if a meter left in current mode is connected across a supply?",
        options: [
          { id: "a", text: "Its low-resistance shunt creates a near short and can blow the fuse" },
          { id: "b", text: "It measures the voltage correctly" },
          { id: "c", text: "Nothing; current mode is protected" },
        ],
        correctOptionId: "a",
        explanation: "In current mode the meter is a small shunt, so across a supply it draws a large current.",
      },
      {
        id: "10x",
        type: "single-choice",
        prompt: "Why is a 10x probe preferred for fast signals?",
        options: [
          { id: "a", text: "It presents much less capacitance and a predictable load" },
          { id: "b", text: "It makes the signal ten times larger" },
          { id: "c", text: "It removes the need for a ground clip" },
        ],
        correctOptionId: "a",
        explanation: "The 10x divider lowers loading, so it disturbs a fast node far less than a 1x probe.",
      },
    ],
  },
};
