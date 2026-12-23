import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos } from "./shared";

export const kirchhoffsLaws: LessonContent = {
  slug: "kirchhoffs-laws",
  title: "Kirchhoff's laws",
  summary: "Two conservation laws that let you analyse any circuit, derived from charge and energy conservation.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "State Kirchhoff's current law and derive it from conservation of charge.",
    "State Kirchhoff's voltage law and derive it from conservation of energy.",
    "Apply consistent sign conventions when writing loop and node equations.",
    "Solve a simple circuit by combining Kirchhoff's laws with Ohm's law.",
  ],
  prerequisites: ["ohms-law"],
  blocks: [
    {
      type: "paragraph",
      text: "Ohm's law tells you about one component. To understand a whole circuit you need rules about how components connect, and Gustav Kirchhoff gave them in 1845 while he was still a student. There are only two, and each one is a conservation law in disguise.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Node", meaning: "A point in a circuit where two or more components connect." },
        { term: "Branch", meaning: "A single path between two nodes that one current flows through." },
        { term: "Loop", meaning: "Any closed path around a circuit that ends where it started." },
        { term: "Conservation", meaning: "A rule of physics that something is never created or destroyed. Kirchhoff's laws come from conservation of charge and of energy." },
      ],
    },
    { type: "heading", text: "The current law" },
    {
      type: "paragraph",
      text: "A node is any point where two or more components join. Kirchhoff's current law (KCL) says that the total current flowing into a node equals the total current flowing out. Equivalently, if you count currents in as positive and currents out as negative, they add up to zero.",
    },
    {
      type: "diagram",
      diagram: "kcl-junction",
      alt: "Two wires carrying currents I1 and I2 meet at a node, and a third wire carries current I3 away from it.",
      caption: "Currents I1 and I2 flow into the node and I3 flows out, so I1 + I2 = I3.",
    },
    {
      type: "derivation",
      title: "KCL from conservation of charge",
      steps: [
        { expression: "dQ_node/dt = Σ I_in − Σ I_out", reason: "The charge stored at a node changes by whatever flows in minus whatever flows out." },
        { expression: "dQ_node/dt = 0", reason: "A node is just a joint in a wire. In a steady circuit it cannot keep piling up charge." },
        { expression: "Σ I_in − Σ I_out = 0", reason: "Charge is conserved, so nothing else can make up the difference." },
      ],
      result: "Σ I_in = Σ I_out",
    },
    {
      type: "reasoning",
      title: "Why the currents have to balance",
      points: [
        { claim: "A node cannot store charge.", explanation: "If more flowed in than out, charge would keep piling up there, and in a steady circuit that does not happen." },
        { claim: "So what goes in comes out.", explanation: "Add up the current flowing in, take away the outflow you know, and what is left is the missing branch." },
      ],
    },
    {
      type: "worked-example",
      title: "A missing branch current",
      problem: "3 mA flows into a node. One branch carries 1.2 mA away. The only other branch also leads away. How much current does it carry?",
      steps: ["In = out: 3 mA = 1.2 mA + I", "I = 3 − 1.2 = 1.8 mA"],
      answer: "1.8 mA, flowing away from the node.",
    },
    { type: "heading", text: "The voltage law" },
    {
      type: "paragraph",
      text: "Kirchhoff's voltage law (KVL) says that if you walk around any closed loop in a circuit and add up every voltage change along the way, the total is zero. The rises across sources are cancelled exactly by the drops across the other components.",
    },
    {
      type: "derivation",
      title: "KVL from conservation of energy",
      steps: [
        { expression: "ΔV_ab = V_b − V_a", reason: "Each node has a single, well-defined potential relative to ground." },
        { expression: "Σ ΔV around the loop = (V_b − V_a) + (V_c − V_b) + … + (V_a − V_z)", reason: "Walk from node a through every component and back to a." },
        { expression: "Σ ΔV = V_a − V_a = 0", reason: "All the intermediate terms cancel. You end where you started." },
      ],
      result: "Σ V around any closed loop = 0",
    },
    {
      type: "paragraph",
      text: "Another way to see it: a charge that goes once around the loop ends up exactly where it started, at the same potential, so it cannot have gained or lost energy overall. Every joule a source gives it must be handed over in the other components. That is energy conservation, which is why KVL holds.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Signs that stay consistent",
      text: "Pick a direction to walk around the loop and stick to it. Crossing a source from − to + counts as a rise (+V). Crossing a resistor in the same direction as the current you assumed counts as a drop (−IR). If you guessed a current's direction wrong, nothing breaks: the answer simply comes out negative.",
    },
    {
      type: "reasoning",
      title: "Why the drops add up to the supply",
      points: [
        { claim: "One path means one current.", explanation: "KCL tells you the same current flows through both resistors." },
        { claim: "Every volt the source gives gets used up.", explanation: "KVL says the drops around the loop must add up to the source voltage." },
        { claim: "Each drop follows Ohm's law.", explanation: "Writing each drop as I times R turns the loop into one equation with one unknown." },
      ],
    },
    {
      type: "worked-example",
      title: "Solving a two-resistor loop",
      problem: "A 12 V source drives a loop with 2 kΩ and 4 kΩ in series. Find the current and the voltage across each resistor.",
      steps: [
        "KCL: there is only one path, so the same current I flows through everything",
        "KVL around the loop: +12 − I·2000 − I·4000 = 0",
        "I = 12 / 6000 = 0.002 A = 2 mA",
        "V₁ = I·2000 = 4 V and V₂ = I·4000 = 8 V",
        "Check: 4 V + 8 V = 12 V, as KVL requires",
      ],
      answer: "2 mA, with 4 V across the 2 kΩ and 8 V across the 4 kΩ.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Kirchhoff's laws in practice",
      text: "Technicians use KVL to find faults: if the voltages you measure around a loop do not add up to the supply, something unexpected is dropping voltage, such as a bad connection. KCL is the basis of nodal analysis, the method circuit simulators use. They write one KCL equation per node, substitute Ohm's law for each resistor and solve the whole set at once. The Circuit Lab planned for this platform will use the same approach.",
    },
    {
      type: "paragraph",
      text: "Both laws are exact for the steady circuits in this course. They assume the wires and nodes do not store charge or energy themselves, which is very accurate at DC. Very fast signals and radio-frequency circuits need more care, but that is well beyond these lessons. The usual mistakes are mixing up sign conventions halfway through a loop and forgetting a branch when adding up the currents at a node.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.kirchhoff, refs.potential, refs.seriesParallel, topicVideos.yt_OYerdzZPSI0, topicVideos.yt_lsqIyTAGJnA, topicVideos.yt_14Rcbm5m3dQ],
  assessment: {
    title: "Checkpoint: Kirchhoff's laws",
    passingPercent: 75,
    questions: [
      {
        id: "kcl-branch",
        type: "numeric",
        prompt: "5 mA flows into a node. Two branches leave it; one carries 2 mA. How much current does the other carry, in milliamperes?",
        unit: "mA",
        answer: 3,
        relativeTolerance: 0.01,
        explanation: "By KCL, 5 mA = 2 mA + I, so I = 3 mA.",
      },
      {
        id: "kvl-drop",
        type: "numeric",
        prompt: "A 9 V battery drives a loop with two resistors. The first drops 4 V. What voltage does the second drop, in volts?",
        unit: "V",
        answer: 5,
        relativeTolerance: 0.01,
        explanation: "By KVL, 9 V = 4 V + V₂, so V₂ = 5 V.",
      },
      {
        id: "kcl-basis",
        type: "single-choice",
        prompt: "Kirchhoff's current law is a consequence of which principle?",
        options: [
          { id: "charge", text: "Conservation of charge" },
          { id: "energy", text: "Conservation of energy" },
          { id: "ohm", text: "Ohm's law" },
        ],
        correctOptionId: "charge",
        explanation: "Charge cannot pile up at a node, so what flows in must flow out. KVL is the one that comes from energy conservation.",
      },
      {
        id: "negative-current",
        type: "single-choice",
        prompt: "You solve a circuit and one branch current comes out as −2 mA. What does that mean?",
        options: [
          { id: "error", text: "You made an error and must start again" },
          { id: "direction", text: "2 mA flows opposite to the direction you assumed" },
          { id: "impossible", text: "The circuit cannot exist" },
        ],
        correctOptionId: "direction",
        explanation: "A negative result just means the real current flows the other way from your guess. The magnitude is still 2 mA.",
      },
    ],
  },
};
