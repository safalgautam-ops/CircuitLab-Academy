import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const voltageCurrentResistance: LessonContent = {
  slug: "voltage-current-resistance",
  title: "Voltage, current and resistance",
  summary: "Charge, current and voltage from first principles, and why a light comes on instantly even though electrons crawl.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Define charge, current, voltage and resistance and name their SI units.",
    "Derive how current depends on the drift velocity of charge carriers.",
    "Explain voltage as energy per unit charge and relate it to a battery.",
    "Describe conventional current and why voltages need a reference point.",
  ],
  prerequisites: [],
  blocks: [
    {
      type: "paragraph",
      text: "Every circuit you will build, from a torch to a microcontroller board, is described with four quantities: charge, current, voltage and resistance. Every formula in this course is built from them, so it is worth getting the definitions exactly right before moving on.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Charge", meaning: "A basic property of particles. Electrons carry negative charge and protons positive charge. Measured in coulombs (C)." },
        { term: "Current", meaning: "How much charge flows past a point each second. Measured in amperes (A), often called amps." },
        { term: "Voltage", meaning: "How much energy each bit of charge gains or loses between two points. Measured in volts (V)." },
        { term: "Resistance", meaning: "How strongly something opposes current. Measured in ohms (Ω)." },
        { term: "Circuit", meaning: "A complete loop that current can flow around, for example from a battery, through a lamp and back." },
      ],
    },
    { type: "heading", text: "Charge" },
    {
      type: "paragraph",
      text: "Charge is a basic property of matter, measured in coulombs (C). An electron carries a negative charge and a proton an equal positive one. Since 2019 the SI fixes the elementary charge at exactly e = 1.602 176 634 × 10⁻¹⁹ C, and the ampere is defined from that number.",
    },
    {
      type: "paragraph",
      text: "Two properties of charge matter in every circuit. It comes in whole multiples of e, and it is conserved: it is never created or destroyed, only moved around. You will use that second fact directly when we derive Kirchhoff's current law.",
    },
    { type: "heading", text: "Current" },
    {
      type: "paragraph",
      text: "Current is how fast charge flows past a point. Its unit is the ampere (A), and one ampere is one coulomb per second. A coulomb is about 6.24 × 10¹⁸ electrons, so 1 A means roughly six billion billion electrons passing every second. Smaller currents use prefixes: 1 mA is 0.001 A and 1 µA is 0.000 001 A.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Δ (delta)", meaning: "A Greek letter that means “change in”. ΔQ is the amount of charge that went past and Δt is the time it took." },
        { term: "Prefixes", meaning: "Short letters that scale a unit: k (kilo) means a thousand, m (milli) a thousandth and µ (micro) a millionth. So 20 mA is 0.020 A and 4.7 kΩ is 4700 Ω." },
      ],
    },
    {
      type: "equation",
      expression: "I = ΔQ / Δt",
      description: "Average current is the charge passing a point divided by the time it takes. If the current changes over time, I = dQ/dt.",
      inWords: "Current equals the charge that passes a point divided by the time it took. If 6 coulombs pass in 3 seconds, that is 2 coulombs every second, so the current is 2 amperes.",
      variables: [
        { symbol: "I", meaning: "current", unit: "ampere (A)" },
        { symbol: "ΔQ", meaning: "charge passing the point", unit: "coulomb (C)" },
        { symbol: "Δt", meaning: "time interval", unit: "second (s)" },
      ],
    },
    {
      type: "paragraph",
      text: "Inside a metal, free electrons already move around randomly at high speed, bumping into the metal ions all the time. On average that motion goes nowhere. When you apply a voltage, the electrons pick up a small average drift along the wire, and that drift is the current. We can work out exactly how the two are related.",
    },
    {
      type: "diagram",
      diagram: "conductor-geometry",
      alt: "A cylindrical wire of length L and cross-sectional area A, with an arrow showing current I flowing along it.",
      caption: "A piece of wire of length L and cross-sectional area A carrying a current I. Inside it, the charge carriers drift along at an average speed v_d.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Drift velocity (v_d)", meaning: "The slow average speed at which free electrons move along a wire when a voltage is applied, even though each one also jiggles around randomly." },
        { term: "Carrier density (n)", meaning: "How many free charges there are in each cubic metre of material." },
      ],
    },
    {
      type: "derivation",
      title: "Current from drift velocity",
      steps: [
        { expression: "N = n · A · v_d · Δt", reason: "In time Δt each carrier moves v_d·Δt, so all carriers inside a cylinder of volume A·v_d·Δt pass the end. n is the number of free carriers per cubic metre." },
        { expression: "ΔQ = N · q = n · q · A · v_d · Δt", reason: "Each carrier has charge q, which is e for an electron." },
        { expression: "I = ΔQ / Δt = n · q · A · v_d", reason: "Divide by the time, which is the definition of current." },
      ],
      result: "I = n q A v_d",
    },
    {
      type: "reasoning",
      title: "Why I = nqAv_d makes sense",
      points: [
        { claim: "Current counts charge per second.", explanation: "So it has to grow with how many carriers there are (n), how much charge each one carries (q) and how fast they move (v_d)." },
        { claim: "A wider wire passes more carriers at once.", explanation: "Double the area A and twice as many carriers cross the end every second, so the current doubles at the same drift speed." },
        { claim: "That is why the drift speed comes out tiny.", explanation: "Copper has an enormous number of free electrons, so only a very slow drift is needed to carry a whole ampere." },
      ],
    },
    {
      type: "worked-example",
      title: "How fast do electrons drift?",
      problem: "A copper wire with a cross-section of 1.0 mm² carries 1.0 A. Copper has about 8.34 × 10²⁸ free electrons per cubic metre, one per atom (OpenStax Example 9.3 derives this from a copper density of 8.80 g/cm³; tables that use 8.96 g/cm³ give about 8.5 × 10²⁸, which changes the answer by about 2%). How fast do the electrons drift?",
      steps: [
        "A = 1.0 mm² = 1.0 × 10⁻⁶ m²",
        "v_d = I / (n·e·A) = 1.0 / (8.34 × 10²⁸ × 1.602 × 10⁻¹⁹ × 1.0 × 10⁻⁶)",
        "v_d ≈ 7.5 × 10⁻⁵ m/s",
      ],
      answer: "About 0.075 mm per second, slower than a snail.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Why the light comes on instantly",
      text: "If electrons drift that slowly, why does a lamp light the moment you flip the switch? The wire is already full of free electrons. Closing the switch sets up an electric field along the whole loop almost at once, so electrons everywhere start drifting together, including the ones already inside the lamp. The push travels fast even though each electron barely moves.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Conventional current",
      text: "Circuit diagrams draw current flowing out of the positive terminal, through the circuit and back into the negative terminal. That is the way positive charge would move. In a metal the moving charges are electrons, which actually drift the other way, but the maths gives the same answers either way, so everyone uses conventional current.",
    },
    { type: "heading", text: "Voltage" },
    {
      type: "paragraph",
      text: "Voltage is the energy each coulomb of charge gains or loses when it moves between two points. Its unit is the volt (V), and one volt is one joule per coulomb. Because it compares two points, a voltage on its own means nothing until you say what it is measured against. In a circuit we pick one node as the reference, call it ground or 0 V, and quote every other voltage relative to it.",
    },
    {
      type: "equation",
      expression: "V = W / q",
      description: "The potential difference between two points is the work done per unit charge moved between them.",
      inWords: "Voltage equals the energy given to some charge divided by the amount of charge. A 9 V battery gives each coulomb that passes through it 9 joules of energy.",
      variables: [
        { symbol: "V", meaning: "potential difference", unit: "volt (V)" },
        { symbol: "W", meaning: "energy transferred", unit: "joule (J)" },
        { symbol: "q", meaning: "charge moved", unit: "coulomb (C)" },
      ],
    },
    {
      type: "reasoning",
      title: "Why energy is charge times voltage",
      points: [
        { claim: "A volt is a joule per coulomb.", explanation: "So every coulomb that goes through a 9 V battery picks up 9 J." },
        { claim: "Energy adds up coulomb by coulomb.", explanation: "Move twice the charge and you deliver twice the energy, which is all W = qV says." },
      ],
    },
    {
      type: "worked-example",
      title: "Energy from a battery",
      problem: "A 9 V battery moves 2 C of charge around a circuit. How much energy does it deliver?",
      steps: ["W = q · V", "W = 2 C × 9 V = 18 J"],
      answer: "18 J. Each coulomb picks up 9 J in the battery and gives it all up in the rest of the circuit.",
    },
    {
      type: "paragraph",
      text: "A battery uses chemical energy to push charge up to a higher potential, and the charge then gives that energy to the circuit on its way back. This push is called the electromotive force, or EMF. People often compare voltage to water pressure and current to flow rate, which is a fine picture as long as you remember one thing: the charge is not used up. The same charge goes round and round. What the battery runs out of is energy.",
    },
    {
      type: "callout",
      tone: "history",
      title: "Where the units come from",
      text: "The volt is named after Alessandro Volta, whose voltaic pile of 1800 was the first battery that could supply a steady current. The ampere is named after André-Marie Ampère, who studied the forces between currents, and the ohm after Georg Simon Ohm, whose 1827 work you will meet in the Ohm's law lesson.",
    },
    { type: "heading", text: "Resistance" },
    {
      type: "paragraph",
      text: "Resistance is how strongly something opposes current. Its unit is the ohm (Ω), and one ohm is one volt per ampere. Resistors are parts made to have a specific resistance, such as 220 Ω or 4.7 kΩ. The next lesson explains where resistance comes from and why it depends on the material, the shape and the temperature.",
    },
    {
      type: "diagram",
      diagram: "simple-circuit",
      alt: "A battery connected to a single resistor in a closed loop, with an arrow showing conventional current leaving the battery's positive terminal.",
      caption: "The simplest circuit: a source drives current through a resistor and back to the source.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Two resistor symbols",
      text: "These diagrams draw a resistor as a zig-zag, the style used in North American (ANSI/IEEE) schematics. Schematics that follow IEC conventions draw it as a small rectangle. Both mean the same part.",
    },
    { type: "heading", text: "Where you meet these numbers" },
    {
      type: "paragraph",
      text: "You already see these quantities on everyday things. A battery label gives a nominal voltage such as 1.5 V or 9 V, and often a capacity in milliampere-hours, which is really an amount of charge, since 1 mAh is 3.6 C. A phone charger lists its output, for example 5 V at up to 2 A. A microcontroller board runs at a logic voltage such as 3.3 V or 5 V, and feeding 5 V into a 3.3 V input can damage it. When you use a multimeter, you measure voltage across two points and current by putting the meter in the path of the current.",
    },
    {
      type: "paragraph",
      text: "The mistakes beginners make here are mostly about definitions. Voltage does not flow; current flows and voltage is a difference between two points. Prefixes are easy to drop, so 4.7 kΩ is 4700 Ω and 20 mA is 0.02 A. Current needs a complete loop, so an open switch means no current anywhere in that loop. And a battery does not run out of charge, it runs out of energy.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.current, refs.conduction, refs.potential, refs.emf, refs.siBrochure, refs.nistSp811, tutorials.sf_voltage_current_resistance_and_ohms_law, tutorials.sf_what_is_electricity, topicVideos.yt_zqGvUbvVQXg, topicVideos.yt_08YugQce9OA],
  assessment: {
    title: "Checkpoint: electrical quantities",
    passingPercent: 75,
    questions: [
      {
        id: "si-unit-current",
        type: "single-choice",
        prompt: "What is the SI unit of electric current?",
        options: [
          { id: "volt", text: "Volt" },
          { id: "ampere", text: "Ampere" },
          { id: "ohm", text: "Ohm" },
          { id: "watt", text: "Watt" },
        ],
        correctOptionId: "ampere",
        explanation: "Current is measured in amperes (A). The volt is the unit of voltage, the ohm of resistance and the watt of power.",
      },
      {
        id: "volt-definition",
        type: "single-choice",
        prompt: "One volt is equal to…",
        options: [
          { id: "joule-per-coulomb", text: "One joule per coulomb" },
          { id: "coulomb-per-second", text: "One coulomb per second" },
          { id: "ohm-per-ampere", text: "One ohm per ampere" },
          { id: "watt-second", text: "One watt-second" },
        ],
        correctOptionId: "joule-per-coulomb",
        explanation: "Voltage is energy per unit charge, so 1 V = 1 J/C. One coulomb per second is an ampere, and one watt-second is a joule.",
      },
      {
        id: "conventional-current",
        type: "single-choice",
        prompt: "Outside the source, in which direction does conventional current flow?",
        options: [
          { id: "pos-to-neg", text: "From the positive terminal to the negative terminal" },
          { id: "neg-to-pos", text: "From the negative terminal to the positive terminal" },
          { id: "both", text: "In both directions at once" },
        ],
        correctOptionId: "pos-to-neg",
        explanation: "Conventional current leaves the positive terminal, goes round the circuit and comes back to the negative terminal. Electrons in the wire drift the other way.",
      },
      {
        id: "charge-over-time",
        type: "numeric",
        prompt: "A charge of 6 C passes a point in 3 s. What is the current, in amperes?",
        unit: "A",
        answer: 2,
        relativeTolerance: 0.01,
        explanation: "I = Q / t = 6 C / 3 s = 2 A.",
      },
    ],
  },
};
