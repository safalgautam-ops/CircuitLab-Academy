import type { LessonContent } from "../../src/domain/learning/content-schema";
import { lowVoltageSafety, refs, topicVideos, tutorials } from "./shared";

export const electricalPowerAndEnergy: LessonContent = {
  slug: "electrical-power-and-energy",
  title: "Electrical power and energy",
  summary: "Derive P = VI, see where the heat in a resistor comes from, and read the numbers on bills, batteries and power lines.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Derive P = VI from the definitions of voltage and current.",
    "Use P = I²R and P = V²/R and know when each is convenient.",
    "Convert between watts, joules, watt-hours and kilowatt-hours.",
    "Explain power ratings, battery capacity and why power lines use high voltage.",
  ],
  prerequisites: ["ohms-law"],
  blocks: [
    {
      type: "paragraph",
      text: "Voltage tells you how much energy each coulomb carries, and current tells you how many coulombs pass each second. Multiply them and you get energy per second, which is power. Power is measured in watts (W), and one watt is one joule per second.",
    },
    {
      type: "key-terms",
      terms: [
        { term: "Energy", meaning: "The ability to do work, such as heating, lighting or moving something. Measured in joules (J)." },
        { term: "Power", meaning: "How fast energy is used or delivered. Measured in watts (W): one watt is one joule per second." },
        { term: "Kilowatt-hour (kWh)", meaning: "The energy used by something drawing 1000 W for one hour. It is the unit on electricity bills." },
        { term: "Rate of change (d/dt)", meaning: "Written like dW/dt, it means how fast something is changing each second. dW/dt is energy per second, which is power." },
      ],
    },
    {
      type: "derivation",
      title: "P = VI",
      steps: [
        { expression: "P = dW / dt", reason: "Power is the rate at which energy is transferred." },
        { expression: "dW = V · dq", reason: "Moving a charge dq through a potential difference V transfers V·dq of energy (V = W/q)." },
        { expression: "P = V · dq/dt", reason: "Divide by dt. This holds at every instant, even if V changes." },
        { expression: "P = V · I", reason: "dq/dt is the current." },
      ],
      result: "P = V I",
    },
    {
      type: "paragraph",
      text: "P = VI works for any component: a resistor, a motor, an LED or a whole phone. For a resistor we can also use Ohm's law to swap out one of the two quantities, which gives two more forms. They are not new laws, just P = VI written in terms of whatever you happen to know.",
    },
    {
      type: "derivation",
      title: "The resistor forms",
      steps: [
        { expression: "P = V · I and V = I · R", reason: "Start from P = VI and Ohm's law." },
        { expression: "P = (I · R) · I = I² R", reason: "Replace V. Handy when you know the current, for example in a series circuit." },
        { expression: "P = V · (V / R) = V² / R", reason: "Replace I with V/R instead. Handy when you know the voltage across the resistor." },
      ],
      result: "P = V I = I² R = V² / R",
    },
    {
      type: "equation",
      expression: "P = V × I = I² × R = V² / R",
      description: "Power dissipated by a resistance, written three equivalent ways.",
      inWords: "Power equals voltage times current. For a resistor you can swap in I × R for the voltage, or V/R for the current, which gives the other two versions. All three give the same answer, so use the one that matches the numbers you know.",
      variables: [
        { symbol: "P", meaning: "power", unit: "watt (W)" },
        { symbol: "V", meaning: "voltage across the component", unit: "volt (V)" },
        { symbol: "I", meaning: "current through it", unit: "ampere (A)" },
        { symbol: "R", meaning: "resistance", unit: "ohm (Ω)" },
      ],
    },
    { type: "heading", text: "Where the energy goes in a resistor" },
    {
      type: "paragraph",
      text: "As electrons drift through a resistor they keep colliding with the metal ions and handing over the energy they picked up from the field. That energy ends up as heat, which is called Joule heating. It is exactly what you want in a kettle or a toaster and exactly what you do not want in a cable or a chip.",
    },
    {
      type: "reasoning",
      title: "Why P = VI tells you the heat",
      points: [
        { claim: "Voltage is joules per coulomb and current is coulombs per second.", explanation: "Multiply them and you get joules per second, which is watts." },
        { claim: "In a resistor all of it becomes heat.", explanation: "Nothing is stored or turned into light or motion, so the power is exactly the heating rate." },
      ],
    },
    {
      type: "worked-example",
      title: "How hot is that resistor working?",
      problem: "The 9 V source across a 1 kΩ resistor from the Ohm's law lesson drives 9 mA. How much power does the resistor dissipate?",
      steps: ["P = V · I = 9 V × 0.009 A", "P = 0.081 W"],
      answer: "81 mW.",
    },
    {
      type: "paragraph",
      text: "Every resistor has a power rating, the most heat it can get rid of without being damaged. Choose one whose rating is comfortably above what you calculate rather than exactly equal to it, because manufacturers also specify how the allowed power drops as the surrounding temperature rises. That is called derating, and the curve is in the datasheet. Ratings vary between parts, so read the datasheet for the resistor you actually use instead of assuming a value.",
    },
    { type: "heading", text: "Energy, watt-hours and your electricity bill" },
    {
      type: "paragraph",
      text: "Energy is power multiplied by time, E = Pt. In joules that gives very large numbers for anything that runs for a while, so electricity companies bill in kilowatt-hours. One kilowatt-hour is 1000 W for 3600 s, which is 3.6 million joules.",
    },
    {
      type: "reasoning",
      title: "Why energy is power times time",
      points: [
        { claim: "Power is a rate.", explanation: "A 2 kW kettle uses 2 kJ for every second it runs." },
        { claim: "A kilowatt-hour is just a bigger unit.", explanation: "Kilowatts times hours gives numbers that are easy to read on a bill. Multiply by 3.6 × 10⁶ to get back to joules." },
      ],
    },
    {
      type: "worked-example",
      title: "Boiling a kettle",
      problem: "A 2 kW kettle runs for 3 minutes. How much energy does it use?",
      steps: ["t = 3 min = 0.05 h", "E = P · t = 2 kW × 0.05 h = 0.1 kWh", "In joules: 0.1 × 3.6 × 10⁶ J = 3.6 × 10⁵ J"],
      answer: "0.1 kWh, or 360 kJ.",
    },
    {
      type: "paragraph",
      text: "Battery capacity works the same way. A phone battery labelled 2000 mAh at 3.7 V stores about 2.0 Ah × 3.7 V = 7.4 Wh, or roughly 27 kJ. The mAh number alone is a charge, not an energy, so comparing batteries with different voltages by mAh is misleading. Watt-hours let you compare them fairly, which is why airlines limit batteries by Wh.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Why power lines use very high voltages",
      text: "A power station wants to send a fixed power P down a line with resistance R. The current needed is I = P/V, and the line wastes I²R = P²R/V² as heat. The loss falls with the square of the voltage. Sending 10 MW over a 5 Ω line at 10 kV needs 1000 A and wastes 5 MW, half the power. At 100 kV the current is 100 A and the loss is only 50 kW. That is why grids step voltage up with transformers for long distances and back down near your home.",
    },
    {
      type: "paragraph",
      text: "Fuses rely on the same heating. A fuse is a short, thin conductor chosen so that too much current heats it until it melts and breaks the circuit before the wiring overheats. The common mistakes in this lesson are using V/R when you meant power (that is a current), mixing up mAh with Wh, and forgetting that a kilowatt-hour is an amount of energy while a kilowatt is a rate.",
    },
    lowVoltageSafety,
  ],
  resources: [refs.power, refs.householdSafety, refs.siBrochure, tutorials.sf_electric_power, topicVideos.yt_MkENLF6hRRk, topicVideos.yt_fxPf9Im0XWE],
  assessment: {
    title: "Checkpoint: power and energy",
    passingPercent: 75,
    questions: [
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
      {
        id: "power-12v-24",
        type: "numeric",
        prompt: "12 V is applied across a 24 Ω resistor. How much power does it dissipate, in watts?",
        unit: "W",
        answer: 6,
        relativeTolerance: 0.01,
        explanation: "P = V² / R = 144 / 24 = 6 W.",
      },
      {
        id: "lamp-kwh",
        type: "numeric",
        prompt: "A 60 W lamp is on for 5 hours. How much energy does it use, in kilowatt-hours?",
        unit: "kWh",
        answer: 0.3,
        relativeTolerance: 0.01,
        explanation: "E = P · t = 0.060 kW × 5 h = 0.3 kWh.",
      },
      {
        id: "line-loss",
        type: "single-choice",
        prompt: "A power line delivers the same power at ten times the voltage. What happens to the I²R loss in the line?",
        options: [
          { id: "tenth", text: "It falls to one tenth" },
          { id: "hundredth", text: "It falls to one hundredth" },
          { id: "same", text: "It stays the same" },
          { id: "ten-times", text: "It rises ten times" },
        ],
        correctOptionId: "hundredth",
        explanation: "For fixed power, I = P/V, so the current falls to one tenth and the loss I²R falls to one hundredth.",
      },
    ],
  },
};
