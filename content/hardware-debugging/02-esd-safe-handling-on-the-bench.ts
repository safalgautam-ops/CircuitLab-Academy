import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const esdSafeHandlingOnTheBench: LessonContent = {
  slug: "esd-safe-handling-on-the-bench",
  title: "ESD-safe handling on the bench",
  summary: "What electrostatic discharge does to a semiconductor, why a wrist strap has a resistor in it, and how to set up a bench where parts survive handling.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain how static charge damages or weakens a semiconductor device.",
    "Set up a grounded mat and wrist strap correctly.",
    "Describe handling practices that protect parts without slowing the work.",
  ],
  prerequisites: ["esd-protection"],
  blocks: [
    { type: "heading", text: "A spark you cannot feel" },
    {
      type: "key-terms",
      terms: [
        { term: "ESD", meaning: "Electrostatic discharge: a sudden flow of charge between two objects at different potentials." },
        { term: "Human body model (HBM)", meaning: "A standard test circuit that models a charged person as a capacitor and a series resistor." },
        { term: "Charged device model (CDM)", meaning: "A test model in which the device itself is charged and then discharged through a pin." },
        { term: "Wrist strap", meaning: "A band worn on the wrist, connected to ground through a high-value resistor." },
        { term: "Grounding mat", meaning: "A conductive work surface connected to ground, so parts and tools share a potential." },
        { term: "Latent damage", meaning: "Damage that does not destroy a part immediately but shortens its life or shifts its behaviour." },
        { term: "Ioniser", meaning: "A device that neutralises static charge on insulating materials that cannot be grounded." },
      ],
    },
    {
      type: "paragraph",
      text: "Walking across a carpet can charge a person to several thousand volts. The discharge into a chip lasts nanoseconds and can carry amps. A person may not feel a discharge below about 3 kV, yet many integrated circuits are specified to survive only 2 kV under the human body model. That gap is why a part can be destroyed by a touch that felt like nothing, and why the damage is not always immediate.",
    },
    {
      type: "paragraph",
      text: "The human body model represents a charged person as a 100 pF capacitor in series with a 1.5 kOhm resistor. Those values are standardised, and they explain the shape of the event: a very short, high-current spike. The charged device model is often worse for modern parts, because a small package can charge and discharge through a pin with even less series resistance.",
    },
    {
      type: "equation",
      expression: "E = 1/2 x C x V^2",
      description: "The energy stored in a charged capacitance.",
      inWords: "The energy in joules is half the capacitance in farads times the square of the voltage in volts.",
      variables: [
        { symbol: "E", meaning: "Stored energy", unit: "J" },
        { symbol: "C", meaning: "Capacitance", unit: "F" },
        { symbol: "V", meaning: "Voltage across it", unit: "V" },
      ],
    },
    {
      type: "paragraph",
      text: "The energy is small in absolute terms, which is exactly why it is dangerous to a chip: a few tenths of a millijoule deposited into a gate oxide a few nanometres thick is an enormous local stress. The result can be a blown bond wire, a melted gate, or a tiny change in a transistor's threshold that passes production test and fails in the field months later.",
    },
    { type: "heading", text: "A bench that does not build charge" },
    {
      type: "table",
      caption: "The four parts of an ESD-safe bench",
      headers: ["Item", "What it does", "How to check it"],
      rows: [
        ["Grounding mat", "Gives the work surface and everything on it one potential", "Measure resistance from the mat to ground; it should be in the megohm range, not zero"],
        ["Wrist strap", "Keeps you at the mat's potential through a 1 MOhm resistor", "Measure from the strap to ground through the lead; confirm the resistor is present"],
        ["Common ground point", "Connects mat, strap and tool grounds in one place", "One connection to protective earth, not several competing ones"],
        ["Ioniser or humidity control", "Neutralises charge on plastics and paper that cannot be grounded", "Use where the air is very dry or where foams and tapes are handled"],
      ],
    },
    {
      type: "paragraph",
      text: "The resistor in a wrist strap is not there for the electronics; it is there for you. If you touched a live conductor while solidly grounded, the current through your body could be dangerous. One megohm limits that current to a harmless level while still bleeding static charge away. A strap without its resistor, or a mat bonded directly to earth, removes that protection, so check the strap before trusting it.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Grounding is not the same as safety grounding",
      text: "An ESD ground is a high-resistance path for static charge, not a return path for fault current. Never use an ESD strap as a safety earth, and never work on mains-powered equipment with a wrist strap connected. These lessons stay at low voltage for exactly this reason.",
    },
    {
      type: "paragraph",
      text: "Handling practice matters as much as the hardware. Keep parts in their conductive foam, bags or tubes until the moment you use them. Touch the grounded mat before picking a part up. Hold boards by their edges and connectors, not by the pins or the chips. Do not slide a board across a bench, and do not peel tape off a board while it is powered. When a part must be moved, keep it in contact with the mat or in a bag.",
    },
    {
      type: "paragraph",
      text: "Some situations defeat a wrist strap. A dry day, a synthetic jumper and a plastic chair can charge you faster than the strap can drain you. Foam and bubble wrap can charge a board even when you are grounded. That is why boards ship in metallised bags and why a proper bench has an ioniser over the area where packaging is opened. If a part is expensive or hard to replace, treat the whole path from bag to board as part of the handling procedure.",
    },
    {
      type: "reasoning",
      title: "Estimating an ESD event",
      points: [
        { claim: "Use the model's capacitance and voltage.", explanation: "The human body model gives 100 pF and a voltage that depends on how much charge built up." },
        { claim: "Apply the energy formula.", explanation: "Half the capacitance times the square of the voltage gives the energy in joules." },
        { claim: "Divide by the series resistance for the current.", explanation: "At the instant of discharge, the peak current is roughly the voltage divided by 1.5 kOhm." },
      ],
    },
    {
      type: "worked-example",
      title: "The energy in a 2 kV discharge",
      problem: "A person is charged to 2 kV and touches a pin. Using the human body model with C = 100 pF and R = 1.5 kOhm, what are the stored energy and the peak current?",
      steps: [
        "Convert: C = 100 pF = 100 x 10^-12 F, V = 2000 V.",
        "E = 1/2 x 100 x 10^-12 x 2000^2 = 0.5 x 100 x 10^-12 x 4,000,000 = 2 x 10^-4 J.",
        "That is 0.2 mJ, concentrated into a very small volume of silicon.",
        "Peak current = V / R = 2000 / 1500 = 1.33 A.",
      ],
      answer: "About 0.2 mJ and a peak current of about 1.3 A. The energy looks tiny, but the current and the microscopic volume make it destructive.",
    },
    {
      type: "callout",
      tone: "application",
      title: "When a part fails for no reason",
      text: "A component that fails during bring-up with no obvious electrical cause may have been damaged before it was soldered. Note how it was stored and handled, and replace it rather than spending hours on a circuit that may be fighting a weakened part.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A discharge you cannot feel can exceed a chip's ESD rating.",
        "ESD can destroy a part immediately or leave damage that fails later.",
        "A wrist strap uses a 1 MOhm resistor for the wearer's safety; never bypass it.",
        "Keep parts in conductive packaging, touch the mat first, and hold boards by their edges.",
      ],
    },
  ],
  resources: [ref.esdFundamentals, ref.malvino, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: ESD handling",
    passingPercent: 67,
    questions: [
      {
        id: "resistor",
        type: "single-choice",
        prompt: "Why does a wrist strap contain a 1 MOhm resistor?",
        options: [
          { id: "a", text: "It limits current through the wearer if they touch a live conductor" },
          { id: "b", text: "It increases the static charge on the wearer" },
          { id: "c", text: "It makes the strap easier to clean" },
        ],
        correctOptionId: "a",
        explanation: "The resistor still drains static charge but keeps any fault current through the body to a safe level.",
      },
      {
        id: "energy",
        type: "numeric",
        prompt: "How much energy is stored in 100 pF charged to 1000 V? Give your answer in microjoules.",
        unit: "uJ",
        answer: 50,
        relativeTolerance: 0.02,
        explanation: "E = 0.5 x 100e-12 x 1000^2 = 5e-5 J = 50 uJ.",
      },
      {
        id: "handling",
        type: "multiple-choice",
        prompt: "Which handling practices reduce ESD risk?",
        options: [
          { id: "a", text: "Keeping parts in conductive bags until use" },
          { id: "b", text: "Touching the grounded mat before picking up a board" },
          { id: "c", text: "Sliding a board across a dry bench to move it" },
        ],
        correctOptionIds: ["a", "b"],
        explanation: "Conductive packaging and a grounded touch equalise potential; sliding generates charge.",
      },
      {
        id: "latent",
        type: "single-choice",
        prompt: "What is latent ESD damage?",
        options: [
          { id: "a", text: "Damage that leaves the part working now but less reliable later" },
          { id: "b", text: "A spark you can see" },
          { id: "c", text: "Damage caused only by soldering" },
        ],
        correctOptionId: "a",
        explanation: "A weakened part can pass a quick test and fail after time or temperature stress.",
      },
    ],
  },
};
