import type { CurriculumContent } from "../src/domain/learning/content-schema";

/**
 * Authored curriculum. Validated with `curriculumSchema` and
 * `findCurriculumProblems` before seeding (`bun run db:seed`).
 *
 * All lessons are `reviewStatus: "draft"` until a technical review confirms
 * their accuracy.
 */

const siBrochure = {
  title: "The International System of Units (SI Brochure), 9th edition",
  publisher: "BIPM",
  url: "https://www.bipm.org/en/publications/si-brochure",
  kind: "standard",
} as const;

const nistSp811 = {
  title: "Guide for the Use of the International System of Units (NIST SP 811)",
  publisher: "NIST",
  url: "https://www.nist.gov/pml/special-publication-811",
  kind: "reference",
} as const;

const lowVoltageSafety = {
  type: "callout",
  tone: "safety",
  title: "Stay in safe low-voltage territory",
  text: "Practise with low-voltage, current-limited sources such as a small battery or a bench supply with current limiting. Never experiment with mains electricity.",
} as const;

export const curriculum: CurriculumContent = {
  schemaVersion: 1,
  paths: [
    {
      slug: "electronics-foundations",
      title: "Electronics Foundations",
      summary: "Voltage, current, resistance and the laws that connect them — the base for everything else.",
      status: "available",
      courses: [
        {
          slug: "dc-circuit-fundamentals",
          title: "DC Circuit Fundamentals",
          summary: "Understand and calculate simple direct-current resistor circuits.",
          modules: [
            {
              slug: "electrical-quantities",
              title: "Electrical quantities",
              lessons: [
                {
                  slug: "voltage-current-resistance",
                  title: "Voltage, current and resistance",
                  summary: "The three core quantities of every circuit, and their SI units.",
                  estimatedMinutes: 15,
                  reviewStatus: "draft",
                  objectives: [
                    "Define voltage, current and resistance and name their SI units.",
                    "Relate current to the rate of charge flow.",
                    "Describe the direction of conventional current in a simple circuit.",
                  ],
                  prerequisites: [],
                  blocks: [
                    {
                      type: "paragraph",
                      text: "Every electrical circuit can be described with three quantities: voltage, current and resistance. Before calculating anything, it helps to know exactly what each one means and how it is measured.",
                    },
                    { type: "heading", text: "Voltage" },
                    {
                      type: "paragraph",
                      text: "Voltage is the electric potential difference between two points. It is the energy transferred per unit of charge as charge moves between those points. Its SI unit is the volt (V); one volt is one joule per coulomb. A voltage is always measured between two points — a single point has no voltage on its own, only relative to a reference.",
                    },
                    { type: "heading", text: "Current" },
                    {
                      type: "paragraph",
                      text: "Current is the rate at which electric charge flows past a point. Its SI unit is the ampere (A); one ampere is one coulomb of charge per second. Small currents are often written in milliamperes (1 mA = 0.001 A).",
                    },
                    {
                      type: "equation",
                      expression: "I = Q / t",
                      description: "Current equals the charge passing a point divided by the time taken.",
                      variables: [
                        { symbol: "I", meaning: "current", unit: "ampere (A)" },
                        { symbol: "Q", meaning: "charge", unit: "coulomb (C)" },
                        { symbol: "t", meaning: "time", unit: "second (s)" },
                      ],
                    },
                    {
                      type: "callout",
                      tone: "info",
                      title: "Conventional current",
                      text: "By convention, current is drawn flowing out of the positive terminal of a source, through the circuit, and back into the negative terminal. In metal wires the moving charges are electrons, which drift in the opposite direction. Circuit analysis uses conventional current.",
                    },
                    { type: "heading", text: "Resistance" },
                    {
                      type: "paragraph",
                      text: "Resistance describes how strongly a component opposes current. Its SI unit is the ohm (Ω); one ohm is one volt per ampere. Resistors are components made to have a specific resistance, such as 220 Ω or 4.7 kΩ.",
                    },
                    {
                      type: "diagram",
                      diagram: "simple-circuit",
                      alt: "A battery connected to a single resistor in a closed loop, with an arrow showing conventional current leaving the battery's positive terminal.",
                      caption: "A simple circuit: a voltage source drives current through a resistor and back to the source.",
                    },
                    {
                      type: "callout",
                      tone: "info",
                      title: "Two resistor symbols",
                      text: "These diagrams draw resistors as a zig-zag line, the style common in North American (ANSI/IEEE) schematics. Schematics following IEC conventions draw a resistor as a small rectangle. Both symbols mean the same component.",
                    },
                    { type: "heading", text: "Common mistakes" },
                    {
                      type: "list",
                      style: "bullet",
                      items: [
                        "Treating voltage as something that flows. Current flows; voltage is a difference between two points.",
                        "Forgetting unit prefixes: 4.7 kΩ is 4700 Ω, and 20 mA is 0.02 A.",
                        "Assuming a circuit carries current when the loop is open. Current needs a complete path.",
                      ],
                    },
                    lowVoltageSafety,
                  ],
                  resources: [siBrochure, nistSp811],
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
                        explanation: "Voltage is energy per unit charge, so 1 V = 1 J/C. One coulomb per second is one ampere; one watt-second is one joule.",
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
                        explanation: "Conventional current leaves the positive terminal, flows through the circuit and returns to the negative terminal. Electrons in a wire drift the opposite way.",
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
                },
                {
                  slug: "ohms-law",
                  title: "Ohm's law",
                  summary: "Calculate voltage, current and resistance, and the power a resistor dissipates.",
                  estimatedMinutes: 20,
                  reviewStatus: "draft",
                  objectives: [
                    "Apply V = I × R to find any one quantity from the other two.",
                    "Calculate power dissipation with P = V × I and its equivalent forms.",
                    "Recognise components that do not follow Ohm's law.",
                  ],
                  prerequisites: ["voltage-current-resistance"],
                  blocks: [
                    {
                      type: "paragraph",
                      text: "For many conductors and for resistors at a constant temperature, the current is proportional to the voltage across them. That relationship is Ohm's law.",
                    },
                    {
                      type: "equation",
                      expression: "V = I × R",
                      description: "The voltage across a resistance equals the current through it multiplied by the resistance.",
                      variables: [
                        { symbol: "V", meaning: "voltage across the resistance", unit: "volt (V)" },
                        { symbol: "I", meaning: "current through the resistance", unit: "ampere (A)" },
                        { symbol: "R", meaning: "resistance", unit: "ohm (Ω)" },
                      ],
                    },
                    {
                      type: "paragraph",
                      text: "Rearranged, I = V / R and R = V / I. Worked example: a 9 V source connected across a 1 kΩ resistor drives I = 9 V / 1000 Ω = 0.009 A, which is 9 mA.",
                    },
                    {
                      type: "diagram",
                      diagram: "simple-circuit",
                      alt: "A battery connected across a single resistor in a closed loop, with conventional current shown leaving the positive terminal.",
                      caption: "With an ideal source and wires, the full source voltage appears across the resistor, so I = V / R.",
                    },
                    { type: "heading", text: "Power" },
                    {
                      type: "equation",
                      expression: "P = V × I = I² × R = V² / R",
                      description: "Power dissipated by a resistance, written three equivalent ways using Ohm's law.",
                      variables: [
                        { symbol: "P", meaning: "power", unit: "watt (W)" },
                        { symbol: "V", meaning: "voltage", unit: "volt (V)" },
                        { symbol: "I", meaning: "current", unit: "ampere (A)" },
                        { symbol: "R", meaning: "resistance", unit: "ohm (Ω)" },
                      ],
                    },
                    {
                      type: "paragraph",
                      text: "In the example above, P = 9 V × 0.009 A = 0.081 W (81 mW). Choose a resistor whose power rating is comfortably above the calculated dissipation rather than exactly equal to it: manufacturers specify how the permitted power falls as temperature rises (derating). Ratings and derating curves differ between parts, so check the datasheet for the specific resistor rather than assuming a value.",
                    },
                    { type: "heading", text: "Try it" },
                    { type: "interactive", widget: "ohms-law-calculator" },
                    {
                      type: "callout",
                      tone: "warning",
                      title: "Not every component is ohmic",
                      text: "Diodes and LEDs are non-linear: their current does not rise in proportion to voltage, so V = I × R with a fixed R does not describe them. Resistance can also change with temperature.",
                    },
                    { type: "heading", text: "Common mistakes" },
                    {
                      type: "list",
                      style: "bullet",
                      items: [
                        "Mixing prefixes in a calculation, such as volts with kilohms, without converting to base units first.",
                        "Using V / R to find power. V / R is current; power is V × I.",
                        "Applying Ohm's law to an LED as if it were a resistor.",
                      ],
                    },
                    lowVoltageSafety,
                  ],
                  resources: [siBrochure],
                  assessment: {
                    title: "Checkpoint: Ohm's law",
                    passingPercent: 75,
                    questions: [
                      {
                        id: "current-9v-1k",
                        type: "numeric",
                        prompt: "A 9 V source is connected across a 1 kΩ resistor. What current flows, in milliamperes?",
                        unit: "mA",
                        answer: 9,
                        relativeTolerance: 0.01,
                        explanation: "I = V / R = 9 V / 1000 Ω = 0.009 A = 9 mA.",
                      },
                      {
                        id: "voltage-20ma-220",
                        type: "numeric",
                        prompt: "A current of 20 mA flows through a 220 Ω resistor. What is the voltage across it, in volts?",
                        unit: "V",
                        answer: 4.4,
                        relativeTolerance: 0.01,
                        explanation: "V = I × R = 0.02 A × 220 Ω = 4.4 V.",
                      },
                      {
                        id: "non-ohmic",
                        type: "single-choice",
                        prompt: "Which of these is not described by Ohm's law with a fixed resistance?",
                        options: [
                          { id: "metal-film", text: "A metal-film resistor at constant temperature" },
                          { id: "led", text: "A light-emitting diode (LED)" },
                          { id: "carbon-film", text: "A carbon-film resistor at constant temperature" },
                        ],
                        correctOptionId: "led",
                        explanation: "An LED is a non-linear component: its current is not proportional to the voltage across it.",
                      },
                      {
                        id: "power-expressions",
                        type: "multiple-choice",
                        prompt: "Which expressions give the power dissipated by a resistor? Select all that apply.",
                        options: [
                          { id: "vi", text: "P = V × I" },
                          { id: "i2r", text: "P = I² × R" },
                          { id: "v2-over-r", text: "P = V² / R" },
                          { id: "v-over-r", text: "P = V / R" },
                        ],
                        correctOptionIds: ["vi", "i2r", "v2-over-r"],
                        explanation: "V × I, I² × R and V² / R are equivalent by Ohm's law. V / R gives current, not power.",
                      },
                    ],
                  },
                },
              ],
            },
            {
              slug: "resistor-networks",
              title: "Resistor networks",
              lessons: [
                {
                  slug: "series-and-parallel-resistors",
                  title: "Series and parallel resistors",
                  summary: "Combine resistors and find how voltage and current divide.",
                  estimatedMinutes: 25,
                  reviewStatus: "draft",
                  objectives: [
                    "Calculate the equivalent resistance of series and parallel resistors.",
                    "Identify which quantity is shared in series and in parallel connections.",
                    "Use the voltage divider relationship for series resistors.",
                  ],
                  prerequisites: ["ohms-law"],
                  blocks: [
                    { type: "heading", text: "Series connection" },
                    {
                      type: "paragraph",
                      text: "Resistors are in series when they are connected end to end, so the same current must pass through each one. Their resistances add.",
                    },
                    {
                      type: "diagram",
                      diagram: "series-resistors",
                      alt: "A battery connected to two resistors, R1 and R2, placed one after the other in a single loop.",
                      caption: "Series: one path, so the same current flows through R1 and R2.",
                    },
                    {
                      type: "equation",
                      expression: "R_total = R1 + R2 + … + Rn",
                      description: "Equivalent resistance of resistors in series.",
                      variables: [
                        { symbol: "R_total", meaning: "equivalent resistance", unit: "ohm (Ω)" },
                        { symbol: "R1 … Rn", meaning: "individual resistances", unit: "ohm (Ω)" },
                      ],
                    },
                    {
                      type: "paragraph",
                      text: "The source voltage divides between series resistors in proportion to their resistance. Worked example: 1 kΩ and 2 kΩ in series across 12 V give R_total = 3 kΩ and I = 12 V / 3 kΩ = 4 mA. The 1 kΩ resistor drops 4 V and the 2 kΩ resistor drops 8 V; together they add up to the 12 V source.",
                    },
                    {
                      type: "equation",
                      expression: "V_k = V × R_k / R_total",
                      description: "Voltage divider: the voltage across one series resistor.",
                      variables: [
                        { symbol: "V_k", meaning: "voltage across resistor k", unit: "volt (V)" },
                        { symbol: "V", meaning: "total voltage across the series chain", unit: "volt (V)" },
                        { symbol: "R_k", meaning: "resistance of resistor k", unit: "ohm (Ω)" },
                        { symbol: "R_total", meaning: "total series resistance", unit: "ohm (Ω)" },
                      ],
                    },
                    { type: "heading", text: "Parallel connection" },
                    {
                      type: "paragraph",
                      text: "Resistors are in parallel when both ends of each resistor connect to the same two nodes, so every resistor has the same voltage across it. The current splits between the branches, and the equivalent resistance is always smaller than the smallest individual resistor.",
                    },
                    {
                      type: "diagram",
                      diagram: "parallel-resistors",
                      alt: "A battery connected to two resistors, R1 and R2, each placed across the same pair of wires so that the current splits between them.",
                      caption: "Parallel: two paths, so R1 and R2 have the same voltage across them.",
                    },
                    {
                      type: "equation",
                      expression: "1 / R_total = 1 / R1 + 1 / R2 + … + 1 / Rn",
                      description: "Equivalent resistance of resistors in parallel. For exactly two resistors this simplifies to R_total = (R1 × R2) / (R1 + R2).",
                      variables: [
                        { symbol: "R_total", meaning: "equivalent resistance", unit: "ohm (Ω)" },
                        { symbol: "R1 … Rn", meaning: "individual resistances", unit: "ohm (Ω)" },
                      ],
                    },
                    {
                      type: "paragraph",
                      text: "Worked example: 2 kΩ in parallel with 3 kΩ gives (2000 × 3000) / (2000 + 3000) = 1200 Ω. Two equal resistors in parallel give half the value of one, so 1 kΩ in parallel with 1 kΩ is 500 Ω.",
                    },
                    { type: "heading", text: "Common mistakes" },
                    {
                      type: "list",
                      style: "bullet",
                      items: [
                        "Adding parallel resistances directly. Add the reciprocals, then take the reciprocal of the sum.",
                        "Forgetting that series resistors share the current and parallel resistors share the voltage.",
                        "Expecting a parallel combination to be larger than its parts. It is always smaller than the smallest resistor.",
                      ],
                    },
                    lowVoltageSafety,
                  ],
                  resources: [siBrochure],
                  assessment: {
                    title: "Checkpoint: series and parallel",
                    passingPercent: 75,
                    questions: [
                      {
                        id: "series-total",
                        type: "numeric",
                        prompt: "Resistors of 1 kΩ, 2.2 kΩ and 330 Ω are connected in series. What is the total resistance, in ohms?",
                        unit: "Ω",
                        answer: 3530,
                        relativeTolerance: 0.01,
                        explanation: "Series resistances add: 1000 + 2200 + 330 = 3530 Ω.",
                      },
                      {
                        id: "parallel-total",
                        type: "numeric",
                        prompt: "A 2 kΩ resistor is connected in parallel with a 3 kΩ resistor. What is the equivalent resistance, in ohms?",
                        unit: "Ω",
                        answer: 1200,
                        relativeTolerance: 0.01,
                        explanation: "(2000 × 3000) / (2000 + 3000) = 6 000 000 / 5000 = 1200 Ω.",
                      },
                      {
                        id: "divider-voltage",
                        type: "numeric",
                        prompt: "A 12 V source is connected across 1 kΩ and 2 kΩ resistors in series. What is the voltage across the 2 kΩ resistor, in volts?",
                        unit: "V",
                        answer: 8,
                        relativeTolerance: 0.01,
                        explanation: "V = 12 V × 2 kΩ / 3 kΩ = 8 V.",
                      },
                      {
                        id: "parallel-shared",
                        type: "single-choice",
                        prompt: "Which quantity is the same for every resistor in a parallel connection?",
                        options: [
                          { id: "current", text: "Current" },
                          { id: "voltage", text: "Voltage" },
                          { id: "power", text: "Power" },
                        ],
                        correctOptionId: "voltage",
                        explanation: "Parallel resistors connect between the same two nodes, so they share the same voltage. The current divides between branches.",
                      },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "embedded-c-programming",
      title: "Embedded C Programming",
      summary: "C for microcontrollers: memory, registers, bit manipulation and peripherals.",
      status: "planned",
      courses: [],
    },
    {
      slug: "communication-protocols",
      title: "Communication Protocols",
      summary: "GPIO, UART, SPI, I2C, PWM and ADC, from signals to timing diagrams.",
      status: "planned",
      courses: [],
    },
    {
      slug: "embedded-systems",
      title: "Embedded Systems",
      summary: "Designing systems around Raspberry Pi Pico and ESP32 family microcontrollers.",
      status: "planned",
      courses: [],
    },
    {
      slug: "hardware-reverse-engineering",
      title: "Hardware Reverse Engineering",
      summary: "Identifying components, tracing circuits and reading unknown boards.",
      status: "planned",
      courses: [],
    },
    {
      slug: "hardware-cybersecurity",
      title: "Hardware Cybersecurity",
      summary: "Debug interfaces, firmware and the attack surface of embedded devices.",
      status: "planned",
      courses: [],
    },
  ],
};
