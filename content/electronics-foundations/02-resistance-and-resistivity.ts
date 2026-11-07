import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const resistanceAndResistivity: LessonContent = {
  slug: "resistance-and-resistivity",
  title: "Resistance and resistivity",
  summary: "Why resistance depends on material, length, thickness and temperature, and how engineers use that.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain the difference between resistivity (a material property) and resistance (a property of an object).",
    "Derive R = ρL/A from the microscopic form of Ohm's law.",
    "Calculate how resistance changes with temperature using R = R₀(1 + αΔT).",
    "Connect these ideas to wire sizes, heating elements and temperature sensors.",
  ],
  prerequisites: ["voltage-current-resistance"],
  blocks: [
    {
      type: "paragraph",
      text: "Two copper wires can have very different resistances. A long thin one resists current more than a short thick one, even though they are made of the same metal. So resistance depends on two separate things: what the object is made of, and its shape. Physics splits these apart with a quantity called resistivity.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Resistivity (ρ, “rho”)", meaning: "How strongly a material resists current, whatever shape it is made into. Measured in ohm-metres (Ω·m)." },
        { term: "Cross-sectional area (A)", meaning: "The area of the face you would see if you cut a wire straight across. Bigger area means a thicker wire." },
        { term: "Conductivity (σ, “sigma”)", meaning: "The opposite of resistivity: how easily a material conducts. σ = 1/ρ." },
        { term: "Temperature coefficient (α, “alpha”)", meaning: "How much a material's resistance changes for each degree of temperature change, as a fraction." },
      ],
    },
    { type: "heading", text: "Resistivity is about the material" },
    {
      type: "paragraph",
      text: "Resistivity, written ρ (rho), measures how strongly a material opposes current no matter what shape you make it into. Its unit is the ohm-metre (Ω·m). Good conductors have tiny resistivities and insulators have enormous ones. Its inverse is conductivity, σ = 1/ρ.",
    },
    {
      type: "paragraph",
      text: "Here are some values at 20 °C from OpenStax Table 9.1. Silver is 1.59 × 10⁻⁸ Ω·m, copper 1.68 × 10⁻⁸ Ω·m and aluminium 2.65 × 10⁻⁸ Ω·m. Nichrome, an alloy of nickel and chromium, is 1.00 × 10⁻⁶ Ω·m, about sixty times higher than copper. Insulators such as glass and rubber are higher again by many orders of magnitude.",
    },
    { type: "heading", text: "Resistance is about the object" },
    {
      type: "paragraph",
      text: "To get from the material to an actual wire, we start with the microscopic version of Ohm's law. Inside a conductor, the current density J (current per unit area) is proportional to the electric field E pushing the charges: J = σE. Everything else follows from the geometry of the wire.",
    },
    {
      type: "diagram",
      diagram: "conductor-geometry",
      alt: "A cylindrical conductor of length L and cross-sectional area A made of a material with resistivity rho, carrying current I.",
      caption: "A uniform conductor of length L, cross-section A and resistivity ρ, carrying a current I. A voltage V across its ends sets up a field E = V/L inside it.",
    },
    {
      type: "derivation",
      title: "R = ρL/A",
      steps: [
        { expression: "J = σ · E", reason: "Microscopic Ohm's law: current density is proportional to the electric field." },
        { expression: "J = I / A", reason: "The current spreads evenly over the cross-section." },
        { expression: "E = V / L", reason: "In a uniform conductor the field is the voltage divided by the length." },
        { expression: "I / A = σ · V / L", reason: "Substitute both into J = σE." },
        { expression: "V = I · L / (σ · A) = I · ρL / A", reason: "Rearrange for V and use ρ = 1/σ." },
        { expression: "R = V / I = ρL / A", reason: "The factor multiplying I is the resistance." },
      ],
      result: "R = ρ L / A",
    },
    {
      type: "paragraph",
      text: "The result makes sense if you picture it. Double the length and charge has twice as far to push through, so resistance doubles. Double the cross-sectional area and there are twice as many parallel paths, so resistance halves. Doubling a round wire's diameter quadruples its area, so the resistance drops to a quarter.",
    },
    {
      type: "reasoning",
      title: "Why R = ρL/A gives the right answer",
      points: [
        { claim: "ρ is fixed for copper.", explanation: "The material decides how hard it is for charge to get through each small piece of it." },
        { claim: "Length and area scale it.", explanation: "A longer path adds resistance in proportion, and a bigger cross-section gives more paths side by side." },
        { claim: "The units have to be SI.", explanation: "ρ is in Ω·m, so convert mm² to m² before you divide." },
      ],
    },
    {
      type: "worked-example",
      title: "Resistance of a copper wire",
      problem: "What is the resistance of 10 m of copper wire with a cross-section of 1.0 mm²?",
      steps: [
        "ρ = 1.68 × 10⁻⁸ Ω·m, L = 10 m, A = 1.0 × 10⁻⁶ m²",
        "R = ρL/A = 1.68 × 10⁻⁸ × 10 / 1.0 × 10⁻⁶",
        "R ≈ 0.168 Ω",
      ],
      answer: "About 0.17 Ω. Small, but not zero, and it matters when the current is large.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Why extension cables have a current rating",
      text: "The current in a cable flows out along one conductor and back along the other, so a 25 m extension cable has about 50 m of copper in the loop. Its resistance is small but real, and every ampere through it turns some energy into heat in the cable (the power lesson shows how much). Thicker conductors have less resistance, so they can carry more current before they get too warm. That is why cables are rated for a maximum current and why high-power appliances use thicker wire.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Heating elements use high resistivity on purpose",
      text: "A toaster or a hair dryer needs a wire that gets hot. Nichrome is a good choice because its resistivity is high, so a short coil has a useful resistance, and it resists oxidising at high temperatures. One metre of nichrome with a 0.1 mm² cross-section has a resistance of about 10 Ω, compared with well under 1 Ω for the same piece of copper.",
    },
    { type: "heading", text: "Resistance changes with temperature" },
    {
      type: "paragraph",
      text: "In metals, the ions vibrate more as they warm up, so the drifting electrons collide more often and resistivity rises. Over a moderate temperature range the change is close to linear, which gives a simple formula. The temperature coefficient α tells you the fractional change per degree. For copper it is about 0.0039 per °C, while nichrome's is only about 0.0004 per °C, which helps keep a heating element's resistance steady as it warms up.",
    },
    {
      type: "equation",
      expression: "R = R₀ (1 + α ΔT)",
      description: "Resistance at a new temperature, starting from R₀ at a reference temperature (usually 20 °C). The same form applies to resistivity.",
      inWords: "The new resistance equals the starting resistance times one plus a small fraction for every degree of warming. For copper α is about 0.0039, so each extra degree adds about 0.39 % to the resistance.",
      variables: [
        { symbol: "R₀", meaning: "resistance at the reference temperature", unit: "ohm (Ω)" },
        { symbol: "α", meaning: "temperature coefficient of resistivity", unit: "per degree Celsius (°C⁻¹)" },
        { symbol: "ΔT", meaning: "temperature change from the reference", unit: "degree Celsius (°C)" },
      ],
    },
    {
      type: "reasoning",
      title: "Why resistance rises with temperature",
      points: [
        { claim: "Hot metal ions vibrate more.", explanation: "The drifting electrons hit them more often, so the metal resists current more." },
        { claim: "The change is close to linear.", explanation: "Over moderate temperatures each degree adds about the same fraction α, so you multiply R₀ by (1 + αΔT)." },
      ],
    },
    {
      type: "worked-example",
      title: "A warm copper coil",
      problem: "A copper coil measures 10.0 Ω at 20 °C. What is its resistance at 70 °C?",
      steps: ["ΔT = 70 − 20 = 50 °C", "R = 10.0 × (1 + 0.0039 × 50) = 10.0 × 1.195", "R ≈ 11.95 Ω"],
      answer: "About 12 Ω, roughly 20 % higher than when it was cold.",
    },
    {
      type: "paragraph",
      text: "Engineers turn this effect into sensors. A platinum resistance thermometer measures temperature by measuring its own resistance, and a thermistor does the same with a semiconductor whose resistance changes much more strongly. Some semiconductors, including pure carbon, have a negative α: their resistance falls as they warm up. The divider lesson shows how a sensor like this is read by a microcontroller.",
    },
    {
      type: "callout",
      tone: "info",
      title: "What a resistor actually is",
      text: "A typical through-hole resistor is a ceramic core with a thin film of carbon, metal or metal oxide on it. The manufacturer sets the resistance by cutting a spiral groove into the film, which makes the conducting path longer and narrower. That is R = ρL/A put to work.",
    },
    {
      type: "paragraph",
      text: "The common mistake here is mixing up the two quantities. Resistivity belongs to the material and resistance belongs to a particular object, so “copper has a resistance of 1.68 × 10⁻⁸” is wrong but “copper has a resistivity of 1.68 × 10⁻⁸ Ω·m” is right. The other one is units: areas given in mm² have to be converted to m² before you use them, and 1 mm² is 1 × 10⁻⁶ m², not 10⁻³.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.resistivity, refs.conduction, refs.ohm, topicVideos.yt_gtpPsyQ7dD4, topicVideos.yt_Rcw5lmh109I],
  assessment: {
    title: "Checkpoint: resistance and resistivity",
    passingPercent: 75,
    questions: [
      {
        id: "copper-wire-resistance",
        type: "numeric",
        prompt: "What is the resistance of 100 m of copper wire with a 0.5 mm² cross-section? Use ρ = 1.68 × 10⁻⁸ Ω·m. Answer in ohms.",
        unit: "Ω",
        answer: 3.36,
        relativeTolerance: 0.01,
        explanation: "R = ρL/A = 1.68 × 10⁻⁸ × 100 / 0.5 × 10⁻⁶ = 3.36 Ω.",
      },
      {
        id: "double-diameter",
        type: "single-choice",
        prompt: "You replace a round wire with one of the same material and length but twice the diameter. What happens to its resistance?",
        options: [
          { id: "half", text: "It halves" },
          { id: "quarter", text: "It drops to a quarter" },
          { id: "double", text: "It doubles" },
          { id: "same", text: "It stays the same" },
        ],
        correctOptionId: "quarter",
        explanation: "Area goes as diameter squared, so doubling the diameter makes the area four times larger, and R = ρL/A drops to a quarter.",
      },
      {
        id: "temperature-coefficient",
        type: "numeric",
        prompt: "A copper winding is 100 Ω at 20 °C. Using α = 0.0039 per °C, what is its resistance at 50 °C, in ohms?",
        unit: "Ω",
        answer: 111.7,
        relativeTolerance: 0.01,
        explanation: "R = 100 × (1 + 0.0039 × 30) = 111.7 Ω.",
      },
      {
        id: "material-property",
        type: "single-choice",
        prompt: "Which quantity depends only on the material and its temperature, not on the object's size or shape?",
        options: [
          { id: "resistance", text: "Resistance" },
          { id: "resistivity", text: "Resistivity" },
          { id: "current", text: "Current" },
        ],
        correctOptionId: "resistivity",
        explanation: "Resistivity is a material property. Resistance also depends on length and cross-sectional area through R = ρL/A.",
      },
    ],
  },
};
