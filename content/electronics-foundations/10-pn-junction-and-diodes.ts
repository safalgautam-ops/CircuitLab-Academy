import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const pnJunctionAndDiodes: LessonContent = {
  slug: "pn-junction-and-diodes",
  title: "Semiconductors, the PN junction and diodes",
  summary: "How doping makes silicon useful, why a PN junction conducts one way, and the diode models engineers actually use.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain n-type and p-type doping and the idea of holes.",
    "Describe forward and reverse bias of a PN junction.",
    "Use the ideal, constant-drop and exponential diode models and know when each fits.",
  ],
  prerequisites: ["ohms-law"],
  blocks: [
    {
      type: "paragraph",
      text: "A diode is a part that lets electric current flow one way and blocks it the other way, like a one-way door. Almost every circuit board has diodes on it. To see how such a simple thing works, we need to look at the material it is made from, silicon, and at what happens inside it at the level of atoms. We will build it up one step at a time, and every new word gets explained before we use it.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Atom", meaning: "The tiny building block of every material. It has a centre (the nucleus) with electrons moving around it." },
        { term: "Electron", meaning: "A very small particle with a negative electric charge. Moving electrons are what electric current is made of in a wire." },
        { term: "Conductor", meaning: "A material such as copper that lets current flow easily, because some of its electrons are free to move." },
        { term: "Insulator", meaning: "A material such as plastic or glass that blocks current, because its electrons are held in place." },
        { term: "Semiconductor", meaning: "A material in between, such as silicon. On its own it conducts poorly, but we can change that a lot, which is what makes it useful." },
      ],
    },
    { type: "heading", text: "Silicon: the starting point" },
    {
      type: "paragraph",
      text: "Each silicon atom has four electrons in its outermost layer, the ones that take part in holding atoms together. In a silicon crystal, every atom sits next to four neighbours and shares one of its outer electrons with each of them. A shared pair of electrons between two atoms is called a bond, and it acts like glue holding the crystal together.",
    },
    {
      type: "diagram",
      diagram: "silicon-lattice",
      alt: "A grid of nine silicon atoms. Between every pair of neighbouring atoms there is a bond drawn as two lines with two dots, the two shared electrons.",
      caption: "A flattened picture of a silicon crystal. Each line pair with two dots is a bond made of two shared electrons. The real crystal is three-dimensional.",
    },
    {
      type: "paragraph",
      text: "Because every outer electron is busy holding a bond together, almost none of them are free to wander around. No free electrons means almost no current, which is why pure silicon is a poor conductor. To make it useful, we need to give it some charges that can move.",
    },
    { type: "heading", text: "Doping: adding a pinch of another element" },
    {
      type: "key-terms",
      terms: [
        { term: "Doping", meaning: "Mixing a tiny, carefully controlled amount of another element into silicon to change how well it conducts." },
        { term: "Free electron", meaning: "An electron that is not stuck in a bond and can move through the material, carrying current." },
        { term: "Hole", meaning: "A gap where an electron is missing from a bond. As you will see, a hole can move around and behaves like a positive charge." },
        { term: "Charge carrier", meaning: "Anything that can move and carry electric charge. In semiconductors that means free electrons and holes." },
      ],
    },
    {
      type: "paragraph",
      text: "Suppose we replace a few silicon atoms with phosphorus atoms. Phosphorus has five outer electrons instead of four. Four of them form bonds with the neighbouring silicon atoms just like before, but the fifth has no bond to join. It is only loosely held, so it wanders off as a free electron. Silicon doped this way is called n-type, n for negative, because its extra moving charges are negative electrons.",
    },
    {
      type: "diagram",
      diagram: "n-type-doping",
      alt: "The same grid of atoms, but the centre atom is phosphorus, labelled P. It forms four bonds and has one extra electron, highlighted in blue outside the bonds, free to move.",
      caption: "n-type silicon: a phosphorus atom (P) has one electron more than it needs for bonding. That extra electron, shown in blue, is free to move.",
    },
    {
      type: "paragraph",
      text: "Now suppose we use boron instead, which has only three outer electrons. It can fill three of its four bonds, so one bond is left one electron short. That gap is a hole. A neighbouring electron can jump into the hole, which fills it but leaves a new hole where that electron came from. Picture a row of seats with one empty seat: as each person shifts one seat over, the empty seat travels the other way. In the same way, the hole moves through the crystal, and since it is a place where negative charge is missing, it acts like a moving positive charge. Silicon doped this way is called p-type, p for positive.",
    },
    {
      type: "diagram",
      diagram: "p-type-doping",
      alt: "The same grid of atoms, but the centre atom is boron, labelled B. One of its bonds has a blue empty circle instead of a second electron, marking the hole.",
      caption: "p-type silicon: a boron atom (B) is one electron short, leaving a hole, the blue empty circle, in one of its bonds.",
    },
    {
      type: "paragraph",
      text: "Only a tiny amount of doping is needed, anywhere from about one added atom per few thousand silicon atoms for heavy doping to one per many millions for light doping, yet it changes the conductivity enormously. Both kinds of doped silicon are still electrically neutral overall, because every phosphorus or boron atom brings exactly as many protons as electrons. They just have different kinds of charge that are free to move.",
    },
    { type: "heading", text: "The PN junction" },
    {
      type: "key-terms",
      terms: [
        { term: "Diffusion", meaning: "The natural spreading of particles from where there are many to where there are few, like perfume spreading through a room." },
        { term: "Depletion region", meaning: "A thin layer at the boundary between p-type and n-type silicon where there are almost no free carriers left." },
        { term: "Barrier potential", meaning: "The voltage that builds up across the depletion region. It pushes back against carriers trying to cross, like a small hill they must climb." },
      ],
    },
    {
      type: "paragraph",
      text: "A diode is made by forming p-type and n-type silicon right next to each other in one piece of crystal. The boundary between them is called the PN junction. The n side is crowded with free electrons and the p side is crowded with holes, so just like perfume spreading, electrons near the boundary diffuse across into the p side. When an electron meets a hole, it drops into it and both disappear as free carriers.",
    },
    {
      type: "diagram",
      diagram: "pn-junction",
      alt: "A block of silicon with the p side on the left full of holes drawn as open circles, the n side on the right full of electrons drawn as dots, and a shaded depletion region in the middle with minus signs on its p side and plus signs on its n side.",
      caption: "A PN junction. In the shaded depletion region the free carriers have cancelled out, leaving fixed charged atoms behind.",
    },
    {
      type: "paragraph",
      text: "This leaves a thin strip near the boundary with no free carriers at all, the depletion region. The atoms there are not neutral any more. On the p side, the boron atoms have gained an electron and are now negative. On the n side, the phosphorus atoms have lost their spare electron and are now positive. These charged atoms cannot move, and together they create an electric push across the junction that stops any more electrons from crossing. That built-in voltage is the barrier potential. For silicon it is roughly 0.6 to 0.8 V at room temperature, depending on the doping, and it is where the familiar “0.7 V diode drop” comes from: to get current flowing easily you first have to supply enough voltage to get over the hill. The 0.7 V figure is a convenient approximation; the real drop depends on the current, as the graph below shows.",
    },
    { type: "heading", text: "Forward and reverse bias" },
    {
      type: "key-terms",
      terms: [
        { term: "Bias", meaning: "The voltage you apply across a diode, and which way round you apply it." },
        { term: "Anode and cathode", meaning: "The diode's two terminals. The anode is the p side and the cathode is the n side. When forward biased, current flows from anode to cathode." },
      ],
    },
    {
      type: "paragraph",
      text: "Connect a battery with its positive terminal to the p side (the anode) and negative to the n side (the cathode). The battery pushes holes and electrons towards the junction, the depletion region shrinks, and once the battery voltage is bigger than the barrier, current flows freely. This is forward bias. Turn the battery round and it pulls the carriers away from the junction instead, so the depletion region gets wider and almost no current flows. This is reverse bias, and it is why a diode acts as a one-way door.",
    },
    {
      type: "diagram",
      diagram: "diode-bias",
      alt: "Two junction pictures. In the top one, labelled forward bias, the depletion region is very thin and current flows. In the bottom one, labelled reverse bias, the depletion region is much wider and almost no current flows.",
      caption: "Forward bias squeezes the depletion region so current flows. Reverse bias widens it so current is blocked.",
    },
    {
      type: "diagram",
      diagram: "diode-symbol",
      alt: "On the left, the diode symbol: a filled triangle pointing at a bar, with the anode on the triangle side and the cathode on the bar side, and an arrow showing conventional current from anode to cathode. On the right, a real diode with a painted band at its cathode end.",
      caption: "The symbol points the way current flows. On a real diode, the painted band marks the cathode.",
    },
    { type: "heading", text: "The diode curve" },
    {
      type: "paragraph",
      text: "The best way to see how a diode behaves is a graph of current against voltage. Read it like this: the horizontal axis is the voltage across the diode, and the vertical axis is the current that flows at that voltage. A point on the line tells you “at this many volts, this much current flows”.",
    },
    {
      type: "diagram",
      diagram: "diode-iv-curve",
      alt: "A graph of diode current against voltage. The line stays almost flat at zero current from minus 0.2 volts up to about 0.55 volts, then bends upwards very steeply around 0.6 to 0.7 volts. A dashed line marks 0.7 volts.",
      caption: "Current through a typical small silicon diode, plotted from the equation below. It stays near zero, then rises steeply around 0.6 to 0.7 V. Real diodes differ slightly; this one is set to pass 1 mA at 0.6 V.",
    },
    {
      type: "paragraph",
      text: "The line is almost flat at first: at 0.5 V barely 0.02 mA flows. Then it turns sharply upwards, reaching about 7 mA at 0.65 V and about 48 mA at 0.7 V. That sudden rise is why a diode seems to switch on at around 0.6 to 0.7 V, and why below that it looks switched off. Notice the left side too. With the voltage reversed, the current stays at practically zero.",
    },
    { type: "heading", text: "The equation behind the curve" },
    {
      type: "paragraph",
      text: "Physicists describe that curve with a formula called the Shockley equation, after William Shockley, one of the inventors of the transistor. It looks intimidating the first time, so let's take it apart. Before we do, you need one idea from maths: the exponential.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "e", meaning: "A special number, about 2.718, that shows up whenever something grows in proportion to its own size, like compound interest." },
        { term: "Exponential growth", meaning: "Growth where every equal step multiplies the amount by the same factor. Each step up adds far more than the step before, so it starts slow and then shoots up." },
        { term: "e^x", meaning: "e multiplied by itself x times, for whole numbers x; the idea extends smoothly to any x. It is small when x is small and huge when x is large: e¹ ≈ 2.7, e¹⁰ ≈ 22 000, e²⁰ ≈ 485 million." },
      ],
    },
    {
      type: "equation",
      expression: "I = I_S × (e^(V / nV_T) − 1)",
      description: "The Shockley diode equation.",
      variables: [
        { symbol: "I", meaning: "current through the diode", unit: "ampere (A)" },
        { symbol: "V", meaning: "voltage across the diode, anode minus cathode", unit: "volt (V)" },
        { symbol: "I_S", meaning: "saturation current: a tiny leakage current, around 10⁻¹³ A for a small diode", unit: "ampere (A)" },
        { symbol: "n", meaning: "ideality factor: a number between 1 and 2 that depends on how the diode is made", unit: "no unit" },
        { symbol: "V_T", meaning: "thermal voltage: temperature expressed as a voltage, about 0.026 V at room temperature", unit: "volt (V)" },
      ],
      inWords: "The current equals a tiny starting current, I_S, multiplied by e raised to the power of the voltage divided by a small voltage V_T, minus one. Because V_T is only about 0.026 V, even 0.6 V makes the power about 23, and e²³ is around ten billion. That is how a current as small as 10⁻¹³ A grows into milliamps. The “− 1” simply makes the current exactly zero when the voltage is zero.",
    },
    {
      type: "paragraph",
      text: "The thermal voltage V_T = kT/q deserves one more sentence. k is Boltzmann's constant, T is the temperature in kelvin and q is the charge of one electron. You do not need to calculate it: the key point is that it is about 0.026 V at room temperature and grows as the diode warms up, which is why a diode's behaviour shifts with temperature.",
    },
    {
      type: "paragraph",
      text: "Here is a useful consequence. Because the curve is exponential, going from one current to ten times that current only takes a small extra voltage. The steps below work it out. They use the natural logarithm, written ln, which is simply the undo button for e: if e^x = y, then ln(y) = x.",
    },
    {
      type: "derivation",
      title: "About 60 mV per tenfold increase in current",
      steps: [
        { expression: "I ≈ I_S · e^(V/V_T)", reason: "Once the diode is conducting, the “− 1” is tiny compared with the huge exponential, so we can drop it (and take n = 1 to keep it simple)." },
        { expression: "I₂ / I₁ = e^((V₂ − V₁)/V_T)", reason: "Write the equation at two voltages and divide one by the other. I_S cancels out." },
        { expression: "V₂ − V₁ = V_T · ln(I₂ / I₁)", reason: "Use ln to undo the e on the right-hand side." },
        { expression: "ΔV = 0.0259 V × ln(10) ≈ 0.060 V", reason: "For ten times more current, I₂/I₁ = 10, and ln(10) ≈ 2.3." },
      ],
      result: "Ten times more current needs only about 60 mV (0.06 V) more voltage, for n ≈ 1. With n = 2 it is about 120 mV.",
    },
    { type: "heading", text: "Simple models for everyday use" },
    {
      type: "key-terms",
      terms: [
        { term: "Model", meaning: "A simplified description of a part that is accurate enough for a particular job. Engineers pick the simplest model that gives a good enough answer." },
      ],
    },
    {
      type: "paragraph",
      text: "That 60 mV result is why engineers rarely use the full equation for everyday work. Over a wide range of currents the forward voltage hardly changes, so it is usually good enough to treat a conducting silicon diode as a fixed drop of about 0.7 V. Malvino calls this the second approximation, and Sedra and Smith call it the constant-voltage-drop model.",
    },
    {
      type: "table",
      caption: "Three ways to model a silicon diode, from simplest to most accurate",
      headers: ["Model", "What it assumes", "When to use it"],
      rows: [
        ["Ideal", "a perfect switch with no voltage drop", "quick checks when the supply is much bigger than 0.7 V"],
        ["Constant drop", "a fixed 0.7 V drop when conducting", "most everyday calculations"],
        ["Exponential", "the full Shockley equation", "precise design and circuit simulators"],
      ],
    },
    {
      type: "reasoning",
      title: "Why the diode can be treated as 0.7 V",
      points: [
        { claim: "The diode's voltage barely changes with current.", explanation: "Ten times more current adds only about 60 mV, so over normal currents it stays close to 0.7 V." },
        { claim: "That makes it a fixed drop.", explanation: "Take it away from the supply and the rest sits across the resistor." },
        { claim: "Ohm's law does the rest.", explanation: "The resistor sets the current for the whole series loop." },
      ],
    },
    {
      type: "worked-example",
      title: "Current through a diode and resistor",
      problem: "A silicon diode and a 1 kΩ resistor are in series across 5 V, with the diode forward biased. Using the constant-drop model, find the current.",
      steps: ["The diode takes 0.7 V", "V_R = 5 − 0.7 = 4.3 V", "I = 4.3 V / 1000 Ω = 4.3 mA"],
      answer: "4.3 mA. The ideal model would say 5 mA, about 16 % high.",
    },
    {
      type: "paragraph",
      text: "Every diode also has a maximum reverse voltage. Beyond it the junction breaks down and conducts heavily in reverse. Ordinary diodes are damaged by this, but Zener diodes are designed to break down at a precise voltage, as the next lesson shows.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Where diodes hide on a board",
      text: "The multimeter's diode test applies a small current and shows the forward drop, roughly 0.5 to 0.7 V for silicon junctions, which is a quick way to identify diodes, find which pin is the cathode, and check whether a pin has protection diodes behind it. Most CMOS input pins have such diodes internally, though some 5 V-tolerant and open-drain pins do not, so check the datasheet rather than relying on them. That is why driving a 3.3 V pin with 5 V can push current through them into the supply and damage the chip, something you have to think about every time you connect your tools to a target.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.doping, refs.semiconductorDevices, refs.malvino, refs.sedraSmith, tutorials.sf_diodes, topicVideos.yt_60Qz051rD_w, topicVideos.yt_btOIDQeMrMg],
  assessment: {
    title: "Checkpoint: diodes",
    passingPercent: 75,
    questions: [
      {
        id: "n-type",
        type: "single-choice",
        prompt: "Silicon doped with phosphorus (five outer electrons) is…",
        options: [
          { id: "n", text: "n-type, with electrons as majority carriers" },
          { id: "p", text: "p-type, with holes as majority carriers" },
          { id: "intrinsic", text: "Unchanged intrinsic silicon" },
        ],
        correctOptionId: "n",
        explanation: "The fifth electron is free to move, so phosphorus makes n-type silicon.",
      },
      {
        id: "diode-current",
        type: "numeric",
        prompt: "A forward-biased silicon diode and a 2 kΩ resistor are in series across 9 V. Using the 0.7 V model, what current flows, in milliamperes?",
        unit: "mA",
        answer: 4.15,
        relativeTolerance: 0.01,
        explanation: "I = (9 − 0.7) / 2000 = 4.15 mA.",
      },
      {
        id: "forward-bias",
        type: "single-choice",
        prompt: "A diode is forward biased when…",
        options: [
          { id: "anode-positive", text: "The anode is more positive than the cathode" },
          { id: "cathode-positive", text: "The cathode is more positive than the anode" },
          { id: "both-zero", text: "Both terminals are at 0 V" },
        ],
        correctOptionId: "anode-positive",
        explanation: "Forward bias means the p side (anode) is more positive, which lets current flow.",
      },
      {
        id: "decade",
        type: "single-choice",
        prompt: "Increasing a diode's current by ten times raises its forward voltage by roughly…",
        options: [
          { id: "60mv", text: "60 mV" },
          { id: "point-seven-volts", text: "0.7 V" },
          { id: "ten-times", text: "Ten times" },
        ],
        correctOptionId: "60mv",
        explanation: "From the exponential model with n ≈ 1, ΔV = V_T ln(10) ≈ 60 mV per decade at room temperature.",
      },
    ],
  },
};
