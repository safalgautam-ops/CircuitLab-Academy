import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const i2cAddressingAndPullUps: LessonContent = {
  slug: "i2c-addressing-and-pull-ups",
  title: "I2C: open-drain lines, addresses and pull-ups",
  summary: "Why I2C needs only two wires, how addresses and acknowledgements work, and how to size the pull-up resistors that make the bus reliable.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain open-drain signalling and why I2C needs pull-up resistors.",
    "Build and interpret an I2C address byte, including the read/write bit.",
    "Calculate a suitable pull-up resistor from bus capacitance and rise time.",
  ],
  prerequisites: ["logic-levels-and-shared-ground"],
  blocks: [
    { type: "heading", text: "Two wires for many devices" },
    {
      type: "key-terms",
      terms: [
        { term: "Open drain", meaning: "An output that can pull a line low but cannot drive it high, so it needs an external pull-up." },
        { term: "SDA", meaning: "Serial data line, bidirectional and open drain." },
        { term: "SCL", meaning: "Serial clock line, driven by the controller and open drain." },
        { term: "7-bit address", meaning: "The usual device address, sent as the top seven bits of the first byte." },
        { term: "ACK", meaning: "Acknowledge: the receiver pulls SDA low for the ninth clock pulse to say it received the byte." },
        { term: "Repeated start", meaning: "A new start condition without releasing the bus first, used to switch from writing to reading." },
        { term: "Clock stretching", meaning: "A target holding SCL low to make the controller wait while it prepares data." },
      ],
    },
    {
      type: "paragraph",
      text: "I2C lets many devices share two wires. Every device's output stage can only pull its line low; it cannot drive it high. That sounds like a limitation, but it is the trick that makes the bus work. Each line has one pull-up resistor to the supply. When no device pulls low, the resistor brings the line high. When any device pulls low, the line goes low. Two devices that transmit at the same moment do not destroy each other, because pulling low twice is the same as pulling low once, and a device that sees a level different from the one it is driving knows it lost arbitration and stops.",
    },
    {
      type: "paragraph",
      text: "The same structure allows a target to slow the controller down. If a device needs more time, it holds SCL low after the controller releases it; the controller sees the line stay low and waits. This is clock stretching. Not every controller supports it well, and some do not support it at all, which is why a sensor that stretches heavily may work with one microcontroller and fail with another.",
    },
    {
      type: "table",
      caption: "I2C bus speeds and their names",
      headers: ["Mode", "Maximum clock", "Typical use"],
      rows: [
        ["Standard mode", "100 kHz", "Slow sensors and EEPROMs"],
        ["Fast mode", "400 kHz", "Most sensors and small displays"],
        ["Fast mode plus", "1 MHz", "Faster sensors, short buses"],
        ["High-speed mode", "3.4 MHz", "Specialised parts, careful layout"],
      ],
    },
    { type: "heading", text: "One byte carries the address" },
    {
      type: "paragraph",
      text: "After a start condition, the controller sends one byte. The top seven bits are the device address and the lowest bit is 0 for a write or 1 for a read. So a device whose 7-bit address is 0x3C appears as 0x78 when written to and 0x79 when read from. This is the source of endless confusion: some datasheets quote the 7-bit address and some quote the 8-bit write byte. Check which convention a datasheet uses before typing the address into code.",
    },
    {
      type: "table",
      caption: "A write to the 7-bit address 0x3C, then one data byte",
      headers: ["Field", "Bits", "Meaning"],
      rows: [
        ["Address", "0111100", "The seven address bits, most significant first"],
        ["Read/write", "0", "0 means the controller will write"],
        ["ACK", "0 from target", "Target pulls SDA low to acknowledge"],
        ["Data", "8 bits", "One byte written to the target"],
        ["ACK", "0 from target", "Target acknowledges the data byte"],
        ["Stop", "SDA rises while SCL is high", "Ends the transaction"],
      ],
    },
    {
      type: "paragraph",
      text: "Every byte is followed by an acknowledge slot. The transmitter releases SDA for the ninth clock pulse and the receiver pulls it low to say the byte arrived. A missing acknowledge (NACK) means no device at that address, or a device that refused the data. A controller reading from a target sends a NACK after the last byte it wants and then a stop, which tells the target to stop driving data. A bus scan that writes the address byte to every address from 0x08 to 0x77 and records which ones acknowledge is the quickest way to discover what is connected.",
    },
    {
      type: "paragraph",
      text: "The scan starts at 0x08 because the lower addresses are reserved. Address 0x00 is the general call, 0x01 to 0x07 are reserved for bus formats such as CBUS, and 0x78 to 0x7F are the ten-bit addressing prefix and reserved values. A device that answers at a reserved address is either misconfigured or not speaking the protocol you think it is. Scanning the reserved range is harmless but produces confusing results, so leave it out of a first scan.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Start and stop are defined by transitions",
      text: "A start condition is SDA falling while SCL is high. A stop condition is SDA rising while SCL is high. During data transfer SDA may only change while SCL is low, which is why a glitch that moves SDA at the wrong time can look like a start or stop and upset the whole bus.",
    },
    { type: "heading", text: "Choosing the pull-ups" },
    {
      type: "paragraph",
      text: "The pull-up value is a compromise. Too large and the line rises slowly through the bus capacitance, so the rise time exceeds the specification and edges become unreliable. Too small and a device pulling low must sink more current than its output allows, which can damage it and raises the low level. The I2C specification gives a rise-time formula: the maximum pull-up is the allowed rise time divided by 0.8473 times the bus capacitance. A typical small bus has 100 to 400 pF of capacitance including the wires, connectors and every device pin.",
    },
    {
      type: "equation",
      expression: "R_p(max) = t_r / (0.8473 x C_bus)",
      description: "The largest pull-up that still meets the required rise time for a given bus capacitance.",
      inWords: "The maximum pull-up resistance equals the allowed rise time divided by 0.8473 times the total bus capacitance.",
      variables: [
        { symbol: "R_p", meaning: "Pull-up resistance", unit: "ohm" },
        { symbol: "t_r", meaning: "Maximum allowed rise time", unit: "s" },
        { symbol: "C_bus", meaning: "Total capacitance of the bus", unit: "F" },
      ],
    },
    {
      type: "paragraph",
      text: "Most modules already carry pull-ups, and two modules on the same bus put their resistors in parallel, which lowers the effective value. Four modules with 10 kOhm pull-ups each give 2.5 kOhm, which may be too low for a device's sink current. If a bus works with one module and fails with three, check the total pull-up before suspecting the protocol.",
    },
    {
      type: "reasoning",
      title: "Sizing a pull-up from the specification",
      points: [
        { claim: "Find the allowed rise time for the bus mode.", explanation: "Fast mode at 400 kHz allows 300 ns; standard mode at 100 kHz allows 1000 ns." },
        { claim: "Estimate the total bus capacitance.", explanation: "Add the device pins, the traces and the cable, and remember that the specification limits the bus to 400 pF." },
        { claim: "Apply the formula, then check the low-level current.", explanation: "The result is a maximum; the minimum comes from the driver's sink current at its maximum VOL." },
      ],
    },
    {
      type: "worked-example",
      title: "Pull-up for a 400 kHz bus",
      problem: "A fast-mode bus runs at 400 kHz, where the maximum rise time is 300 ns. The total capacitance is 200 pF. What is the largest pull-up that meets the rise-time requirement?",
      steps: [
        "Convert: t_r = 300 ns = 300 x 10^-9 s, and C_bus = 200 pF = 200 x 10^-12 F.",
        "Compute the denominator: 0.8473 x 200 x 10^-12 = 1.6946 x 10^-10.",
        "R_p(max) = 300 x 10^-9 / 1.6946 x 10^-10 = 1770 ohm.",
        "Choose a standard value below the limit, such as 1.5 kOhm, then check that every device can sink the resulting current at its low level.",
      ],
      answer: "About 1.77 kOhm, so a 1.5 kOhm pull-up is a reasonable choice. With 200 pF and a 3.3 V bus, a device pulling low must sink about 2.2 mA.",
    },
    {
      type: "callout",
      tone: "application",
      title: "A stuck bus",
      text: "If SDA is held low and no transaction completes, a target may have been interrupted mid-byte and be waiting for clocks. A common recovery is to clock SCL manually for nine pulses while SDA is released, then send a stop. This is a bus clear, and many controllers implement it as a recovery mode.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "I2C uses two open-drain wires with pull-ups, which allows many devices to share them safely.",
        "The first byte holds a 7-bit address plus a read/write bit, so 7-bit 0x3C becomes 0x78 and 0x79.",
        "Every byte is acknowledged on the ninth clock; a missing ACK means nobody answered.",
        "Pull-ups are sized from rise time and bus capacitance, and parallel modules change the value.",
      ],
    },
  ],
  resources: [ref.i2cSpec, ref.sparkfunI2c, ref.kernelI2c, ref.harrisDigital],
  assessment: {
    title: "Checkpoint: I2C addresses and pull-ups",
    passingPercent: 67,
    questions: [
      {
        id: "open-drain",
        type: "single-choice",
        prompt: "Why does I2C need pull-up resistors?",
        options: [
          { id: "a", text: "Devices can only pull the lines low, so a resistor must bring them high" },
          { id: "b", text: "The resistors increase the bus capacitance" },
          { id: "c", text: "They convert 5 V logic to 3.3 V" },
        ],
        correctOptionId: "a",
        explanation: "Open-drain outputs cannot drive high, so the pull-up provides the high level.",
      },
      {
        id: "address",
        type: "numeric",
        prompt: "A device has 7-bit address 0x3C. The write byte is 0x78. What is that byte as a decimal number?",
        unit: "decimal",
        answer: 120,
        relativeTolerance: 0,
        explanation: "0x3C shifted left by one bit is 0x78, which is 120 in decimal, so the write byte is 0x78.",
      },
      {
        id: "ack",
        type: "single-choice",
        prompt: "What does a NACK after an address byte usually mean?",
        options: [
          { id: "a", text: "No device acknowledged that address" },
          { id: "b", text: "The data byte was received correctly" },
          { id: "c", text: "The bus is running too slowly" },
        ],
        correctOptionId: "a",
        explanation: "The addressed device pulls SDA low to acknowledge; no acknowledge means no device answered.",
      },
      {
        id: "pullup",
        type: "numeric",
        prompt: "A bus has 100 pF capacitance and must meet a 300 ns rise time. Using R = t / (0.8473 x C), what is the maximum pull-up in ohms? Give your answer to the nearest ohm.",
        unit: "ohm",
        answer: 3541,
        relativeTolerance: 0.02,
        explanation: "300e-9 / (0.8473 x 100e-12) = 3541 ohm.",
      },
    ],
  },
};
