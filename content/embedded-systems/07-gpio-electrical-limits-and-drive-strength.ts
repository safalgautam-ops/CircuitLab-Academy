import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const gpioElectricalLimits: LessonContent = {
  slug: "gpio-electrical-limits-and-drive-strength",
  title: "GPIO electrical limits and drive strength",
  summary: "A GPIO pin is a small switch, not a power supply. Learn what the pin actually connects to inside the chip, how much current it can source and sink, what drive strength means, and how to choose a resistor for an LED without exceeding any limit.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Describe the output stage of a GPIO pin and the difference between sourcing and sinking current.",
    "Use the datasheet limits for one pin and for the whole chip when planning a load.",
    "Choose an LED series resistor and check that the pin stays inside its limits.",
  ],
  prerequisites: ["inside-a-microcontroller", "rp2350-gpio-registers"],
  blocks: [
    { type: "heading", text: "A pin is a small switch" },
    { type: "paragraph", text: "It is easy to think of a GPIO pin as a tiny power output, but inside the chip it is a pair of transistors: one connects the pin to the supply (IOVDD) and one connects it to ground. The firmware chooses which one is on, or turns both off and lets the pin float. That structure sets the rules: the pin can only pass a limited current, it can only produce a voltage close to the supply or close to ground, and it cannot make a voltage that is not already available on the chip." },
    { type: "key-terms", terms: [
      { term: "Sourcing current", meaning: "Current flowing out of the pin into the load, while the pin is high. The top transistor is on." },
      { term: "Sinking current", meaning: "Current flowing from the load into the pin, while the pin is low. The bottom transistor is on." },
      { term: "Drive strength", meaning: "The current the output stage is set to deliver, usually 2, 4, 8 or 12 mA on the RP2350. It is a setting, not a fuse." },
      { term: "IOVDD", meaning: "The supply that sets the pin's high level, 3.3 V on the Pico 2 W. It is separate from the core supply." },
      { term: "High impedance", meaning: "The state of an input pin, which draws almost no current and does not force a voltage." },
      { term: "Pull-up and pull-down", meaning: "Weak internal resistors (tens of kilohms) that hold an unconnected input at a known level." },
      { term: "Electrical limit", meaning: "A maximum current or voltage from the datasheet. Staying inside it is required for the chip to work and survive." },
    ] },
    { type: "heading", text: "The four useful pin states" },
    { type: "table", caption: "What the output stage is doing in each state", headers: ["State", "Inside the pin", "Typical use"], rows: [
      ["Output high", "Top transistor on, pin pulled to IOVDD", "Light an LED, drive a logic input high"],
      ["Output low", "Bottom transistor on, pin pulled to ground", "Light an LED to ground, drive a logic input low"],
      ["Input, high impedance", "Both transistors off, pin only sensed", "Read a button or a sensor output"],
      ["Input with pull-up or pull-down", "Both off, weak resistor enabled", "Keep an unconnected button from floating"],
    ] },
    { type: "paragraph", text: "An output high is not a perfect connection to 3.3 V. As current rises, the voltage at the pin falls, because the transistor has resistance. The datasheet therefore gives output voltage limits at a stated current, such as VOH of at least 2.62 V while sourcing 4 mA. Drawing more current than the chosen drive strength is designed for pulls the voltage further down and can stop the receiving chip from seeing a valid high." },
    { type: "callout", tone: "warning", title: "Never tie two outputs together", text: "If one pin drives high while another drives low, they form a short through both output transistors. The current is limited only by the transistors themselves, which can damage the chip. Use a resistor, a buffer or firmware that guarantees only one driver at a time." },
    { type: "heading", text: "Choosing an LED resistor" },
    { type: "paragraph", text: "An LED needs a resistor in series to set its current. The resistor drops the difference between the supply and the LED's forward voltage, and Ohm's law gives its value. The same current flows out of the pin, through the resistor and LED, and back to ground, so the pin's current limit applies to the whole path." },
    { type: "equation", expression: "R = (V_pin - V_f) / I", description: "Series resistor for an LED driven from a GPIO pin.", inWords: "Subtract the LED's forward voltage from the pin voltage, then divide by the current you want.", variables: [
      { symbol: "V_pin", meaning: "the GPIO output voltage, about 3.3 V", unit: "volts (V)" },
      { symbol: "V_f", meaning: "the LED forward voltage from its datasheet, about 2.0 V for a red LED", unit: "volts (V)" },
      { symbol: "I", meaning: "the LED current you choose, for example 5 mA", unit: "amperes (A)" },
      { symbol: "R", meaning: "the series resistor", unit: "ohms (Ω)" },
    ] },
    { type: "reasoning", title: "How to size the resistor", points: [
      { claim: "Start from the current you want, not the biggest the pin allows.", explanation: "A modern LED is bright at 2 to 5 mA. Using the full 12 mA wastes power and heat for little gain." },
      { claim: "Use the LED's forward voltage at that current.", explanation: "V_f rises slightly with current; the datasheet curve or a typical value is close enough for a first design." },
      { claim: "Round up to the next standard resistor value.", explanation: "Rounding up gives a little less current, which is the safe direction." },
    ] },
    { type: "worked-example", title: "A red LED at 5 mA", problem: "A red LED has V_f = 2.0 V. The pin is at 3.3 V and you want 5 mA. What resistor should you fit, and how much power does it waste?", steps: [
      "Voltage across the resistor = 3.3 - 2.0 = 1.3 V.",
      "R = 1.3 V / 0.005 A = 260 Ω.",
      "The next standard value up is 270 Ω, which gives 1.3 / 270 = 4.8 mA.",
      "Resistor power = I² x R = 0.0048² x 270 = 0.0062 W, so an ordinary 0.25 W resistor is far more than enough.",
      "The pin sources 4.8 mA, inside its default 4 mA setting only if you raise the drive strength or accept a slightly lower pin voltage. Setting 8 mA gives margin.",
    ], answer: "Use 270 Ω. The pin supplies about 4.8 mA and the resistor dissipates about 6 mW." },
    { type: "heading", text: "One pin versus the whole chip" },
    { type: "paragraph", text: "Every pin has a limit, and the chip has a second, shared limit for the total current of all GPIOs together. Twelve LEDs at 5 mA each is 60 mA, which may fit per pin but can exceed the chip's total. The datasheet's electrical chapter gives both figures for your exact part, and the board's regulator has its own limit as well. Add up every output in your design, not just the one you are working on." },
    { type: "paragraph", text: "Drive strength also affects speed. A stronger driver charges and discharges the capacitance of a wire and an input faster, which makes sharper edges. Sharper edges can ring, radiate more radio interference and cause crosstalk on neighbouring tracks. That is why the default is a modest 4 mA and why a small series resistor (22 to 100 Ω) is often added to a fast output that leaves the board." },
    { type: "callout", tone: "safety", title: "Keep loads inside the pin's world", text: "Never connect a motor, relay coil, heater or speaker directly to a GPIO. These need more current than a pin can give and can produce voltage spikes when switched off. The next lessons show the transistor and diode circuits that drive them safely." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A GPIO output is a transistor pair that pulls the pin to IOVDD or ground, not a power supply.",
      "Drive strength is selectable (2 to 12 mA on the RP2350); the voltage at the pin falls as current rises.",
      "A series resistor sets an LED's current: R = (V_pin - V_f) / I.",
      "Check both the per-pin limit and the chip's total GPIO current limit.",
      "Use a transistor or driver for anything that needs more than a few milliamps.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, ref.knr],
  assessment: {
    title: "Checkpoint: GPIO limits",
    passingPercent: 67,
    questions: [
      { id: "resistor", type: "numeric", prompt: "A green LED has V_f = 2.2 V and you want 4 mA from a 3.3 V pin. What series resistor do you need, in ohms?", unit: "Ω", answer: 275, relativeTolerance: 0.02, explanation: "(3.3 - 2.2) / 0.004 = 275 Ω. A standard 270 Ω gives slightly more current, so use 330 Ω if you want to stay below 4 mA." },
      { id: "sink", type: "single-choice", prompt: "An LED is connected from 3.3 V through a resistor to a GPIO pin, and the pin is driven low. What is the pin doing?", options: [
        { id: "a", text: "Sinking current to ground" },
        { id: "b", text: "Sourcing current from the pin" },
        { id: "c", text: "Measuring the LED voltage" },
      ], correctOptionId: "a", explanation: "The current flows from the supply, through the LED and resistor, into the pin and down to ground." },
      { id: "total", type: "single-choice", prompt: "Why can ten LEDs each drawing 5 mA still be a bad design even if 5 mA is allowed per pin?", options: [
        { id: "a", text: "The chip has a total GPIO current limit, and the board regulator has its own limit" },
        { id: "b", text: "LEDs only work one at a time" },
        { id: "c", text: "Each LED needs a different voltage" },
      ], correctOptionId: "a", explanation: "Per-pin limits and whole-chip limits are separate, and the 3.3 V regulator must also supply the total." },
      { id: "drive", type: "single-choice", prompt: "What does raising a pin's drive strength from 4 mA to 12 mA do?", options: [
        { id: "a", text: "It lets the pin hold its voltage at a higher current, at the cost of sharper edges and more power" },
        { id: "b", text: "It raises the pin's high voltage above 3.3 V" },
        { id: "c", text: "It removes the need for a series resistor" },
      ], correctOptionId: "a", explanation: "Drive strength changes the output transistor's behaviour, not the supply voltage." },
    ],
  },
};
