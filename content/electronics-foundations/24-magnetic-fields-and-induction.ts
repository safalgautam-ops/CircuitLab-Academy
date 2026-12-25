import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const magneticFieldsAndInduction: LessonContent = {
  slug: "magnetic-fields-and-induction",
  title: "Magnetic fields and induction",
  summary: "Currents make magnetic fields, and changing magnetic fields make voltages. The idea behind inductors, transformers and motors.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Describe the magnetic field around a wire and inside a coil.",
    "Explain Faraday's law: a changing magnetic field induces a voltage.",
    "Use Lenz's law to predict which way an induced voltage pushes.",
  ],
  prerequisites: ["registers-shift-registers-and-counters"],
  blocks: [
    {
      type: "paragraph",
      text: "Electricity and magnetism are two sides of the same thing. A current flowing in a wire creates a magnetic field around it, and a magnetic field that changes creates a voltage in any nearby wire. Those two facts explain how inductors, transformers, motors, wireless chargers and even some hardware attacks work.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Magnetic field", meaning: "The invisible region around a magnet or a current where magnetic forces act. Drawn as field lines." },
        { term: "Field lines", meaning: "Lines showing the direction of the field. Where they are close together, the field is stronger." },
        { term: "Magnetic flux (Φ, “phi”)", meaning: "How much magnetic field passes through a loop or coil. Measured in webers (Wb)." },
        { term: "Induction", meaning: "Creating a voltage in a wire by changing the magnetic field through it." },
      ],
    },
    { type: "heading", text: "Currents make magnetic fields" },
    {
      type: "paragraph",
      text: "Every current is surrounded by a magnetic field that circles the wire. One wire makes only a weak field, but wind the wire into a coil and the fields of all the turns add up inside it, producing a strong, fairly even field through the middle, like a bar magnet with a north and a south end. Putting an iron core inside the coil makes the field much stronger again, which is how electromagnets and relays work.",
    },
    {
      type: "diagram",
      diagram: "inductor-field",
      alt: "A coil of wire drawn as a row of loops, with current flowing in from the left. Dashed field lines run straight through the middle of the coil and loop back around the outside from the north end on the right to the south end on the left.",
      caption: "The magnetic field of a coil. Inside, the fields of every turn add together; outside, the field lines loop back round, just like a bar magnet.",
    },
    { type: "heading", text: "Changing fields make voltages" },
    {
      type: "paragraph",
      text: "In 1831 Michael Faraday found that moving a magnet near a coil makes a voltage appear across the coil, but only while the magnet is moving. A steady field does nothing; it is the change that matters. The faster the field through the coil changes, and the more turns the coil has, the bigger the voltage.",
    },
    {
      type: "equation",
      expression: "ε = −N × ΔΦ / Δt",
      description: "Faraday's law of induction (the minus sign is Lenz's law).",
      variables: [
        { symbol: "ε (epsilon)", meaning: "induced voltage", unit: "volt (V)" },
        { symbol: "N", meaning: "number of turns in the coil", unit: "no unit" },
        { symbol: "ΔΦ", meaning: "change in magnetic flux through each turn of the coil", unit: "weber (Wb)" },
        { symbol: "Δt", meaning: "time the change takes", unit: "second (s)" },
      ],
      inWords: "The voltage induced in a coil equals the number of turns times how fast the magnetic flux through it is changing. Change the field twice as fast and you get twice the voltage. The minus sign says the voltage pushes against the change that caused it.",
    },
    {
      type: "paragraph",
      text: "That minus sign is Lenz's law, and it is worth understanding. The induced voltage always drives a current whose own magnetic field opposes the change. Push a magnet into a coil and the coil pushes back; pull it out and the coil pulls. Nature resists changes in magnetic flux, and this is the reason an inductor resists changes in its current, which is the subject of the next lesson.",
    },
    {
      type: "reasoning",
      title: "Why the voltage depends on speed and turns",
      points: [
        { claim: "Only change counts.", explanation: "A steady field through a coil induces nothing, so the voltage depends on the rate of change, ΔΦ/Δt." },
        { claim: "Each turn is its own little loop.", explanation: "Every turn gets the same induced voltage, and the turns are in series, so their voltages add: N turns give N times as much." },
      ],
    },
    {
      type: "worked-example",
      title: "Voltage from a changing field",
      problem: "The flux through a 100-turn coil changes by 2 mWb in 10 ms. What voltage is induced?",
      steps: ["ΔΦ/Δt = 0.002 Wb / 0.010 s = 0.2 Wb/s", "ε = N × ΔΦ/Δt = 100 × 0.2", "ε = 20 V (in magnitude)"],
      answer: "20 V. The same change spread over 100 ms would give only 2 V.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Induction everywhere",
      text: "A transformer puts two coils on one iron core: an alternating current in the first makes a changing field, which induces a voltage in the second, with the voltage scaled by the ratio of their turns. Wireless phone chargers do the same across a small air gap. Motors use the force between fields and currents, and generators run the process backwards to make electricity from motion.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Fields leak information",
      text: "Every switching current on a chip makes a tiny changing magnetic field, and a small coil held close to the chip picks it up by induction. Security researchers use such near-field probes to watch a chip's activity from the outside, a form of electromagnetic side-channel analysis, and to inject faults with strong magnetic pulses. Both start from exactly the law in this lesson. Fault-injection probes are driven by capacitors charged to hundreds of volts, so they are specialist equipment and well outside beginner bench work.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.magneticFields, refs.faraday, refs.lenz, refs.transformers, topicVideos.yt_xxZenoBs2Pg, topicVideos.yt_MHRBjGCgb4U],
  assessment: {
    title: "Checkpoint: magnetism and induction",
    passingPercent: 75,
    questions: [
      {
        id: "steady",
        type: "single-choice",
        prompt: "A strong magnet sits perfectly still inside a coil. What voltage is induced?",
        options: [
          { id: "none", text: "None, because the field is not changing" },
          { id: "large", text: "A large voltage, because the field is strong" },
          { id: "small", text: "A small steady voltage" },
        ],
        correctOptionId: "none",
        explanation: "Induction needs a changing flux. A steady field induces nothing, however strong it is.",
      },
      {
        id: "emf",
        type: "numeric",
        prompt: "The flux through a 50-turn coil changes by 4 mWb in 20 ms. What is the induced voltage, in volts?",
        unit: "V",
        answer: 10,
        relativeTolerance: 0.01,
        explanation: "ε = 50 × 0.004 / 0.020 = 10 V.",
      },
      {
        id: "lenz",
        type: "single-choice",
        prompt: "According to Lenz's law, the induced current…",
        options: [
          { id: "oppose", text: "Creates a field that opposes the change that caused it" },
          { id: "help", text: "Creates a field that helps the change" },
          { id: "none", text: "Has no magnetic field of its own" },
        ],
        correctOptionId: "oppose",
        explanation: "The induced current always opposes the change in flux, which is what the minus sign in Faraday's law means.",
      },
      {
        id: "coil",
        type: "single-choice",
        prompt: "Why is wire wound into a coil to make a strong magnetic field?",
        options: [
          { id: "add", text: "The fields of all the turns add up inside the coil" },
          { id: "resistance", text: "Coiling reduces the wire's resistance" },
          { id: "voltage", text: "Coiling raises the supply voltage" },
        ],
        correctOptionId: "add",
        explanation: "Inside a coil the field from each turn points the same way, so they add together.",
      },
    ],
  },
};
