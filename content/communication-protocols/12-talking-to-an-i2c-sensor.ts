import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const talkingToAnI2cSensor: LessonContent = {
  slug: "talking-to-an-i2c-sensor",
  title: "Talking to an I2C sensor",
  summary: "Register reads and writes, repeated starts, burst transfers and the timing you need to know when a sensor must be polled continuously.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Write a register value and read it back with the correct I2C transaction.",
    "Explain the purpose of a repeated start and when it is required.",
    "Estimate how much bus time a polling loop consumes.",
  ],
  prerequisites: ["i2c-addressing-and-pull-ups"],
  blocks: [
    { type: "heading", text: "Registers are the interface" },
    {
      type: "key-terms",
      terms: [
        { term: "Register", meaning: "A numbered byte inside a device that controls a setting or holds a measurement." },
        { term: "Register pointer", meaning: "The device's internal address that the next read or write uses." },
        { term: "Burst read", meaning: "Reading several consecutive registers in one transaction, with the address auto-incrementing." },
        { term: "Repeated start", meaning: "A start condition issued without a preceding stop, used to change direction while keeping control of the bus." },
        { term: "Polling", meaning: "Reading a device repeatedly at a fixed interval to get fresh measurements." },
        { term: "Conversion time", meaning: "How long a sensor needs to produce a new measurement after being asked." },
      ],
    },
    {
      type: "paragraph",
      text: "Most I2C sensors do not stream data on their own. They expose a table of registers: one holds the device identity, several hold configuration, and a group holds the latest measurement. Reading a measurement is a two-step conversation. The controller first writes the register address it wants, then reads one or more bytes from that address. Many devices auto-increment the address after each byte, so a burst read returns a block of consecutive registers.",
    },
    {
      type: "table",
      caption: "A read of three bytes starting at register 0x3B",
      headers: ["Step", "On the bus", "Purpose"],
      rows: [
        ["1", "START, address+W", "Select the device for writing"],
        ["2", "0x3B, ACK", "Set the register pointer"],
        ["3", "Repeated START, address+R", "Change direction without losing the bus"],
        ["4", "data, ACK", "First register"],
        ["5", "data, ACK", "Second register, address auto-incremented"],
        ["6", "data, NACK", "Last register; the controller ends with a NACK"],
        ["7", "STOP", "Release the bus"],
      ],
    },
    {
      type: "paragraph",
      text: "The repeated start matters. If the controller sends a stop between setting the register and reading, another controller on the bus could take over in between and the register pointer could change. A repeated start keeps the bus owned for the whole operation. Some simple devices tolerate a stop and restart, but the specification's intended pattern is a repeated start, and it is what a logic analyser will show for a well-behaved driver.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Address confusion is common",
      text: "A device's datasheet may give a 7-bit address such as 0x68, while an example in a tutorial shows 0xD0. The second is the same address shifted left with the write bit added. Pick one convention for your code and convert at the boundary, so a single mistake does not spread through the driver.",
    },
    { type: "heading", text: "How much bus time does polling use?" },
    {
      type: "paragraph",
      text: "Each byte on the bus takes nine clock periods: eight data bits plus the acknowledge. Start and stop conditions add a little. At 400 kHz, one clock period is 2.5 microseconds, so one byte costs about 22.5 microseconds. A register read of six bytes costs roughly 200 microseconds including the address phases. That is small, but a loop that polls ten sensors a hundred times a second adds up, and a display refresh can monopolise the bus if its driver writes a full frame in one go.",
    },
    {
      type: "paragraph",
      text: "Sensor conversion time is often the real limit. A temperature sensor may need tens of milliseconds to produce a new sample; reading its register faster only returns the same value and wastes bus time. Read the datasheet's conversion time, then set the polling interval from it. Some sensors offer a data-ready interrupt pin, which removes polling altogether and lets the controller sleep until a measurement is ready.",
    },
    {
      type: "reasoning",
      title: "Budgeting a polling loop",
      points: [
        { claim: "Count the bytes in one transaction.", explanation: "Include the address byte, the register byte if there is one, every data byte and the repeated start." },
        { claim: "Convert bytes to time at the bus speed.", explanation: "Nine clocks per byte at 400 kHz gives about 22.5 us per byte." },
        { claim: "Multiply by the number of devices and the polling rate.", explanation: "The total must leave room for other traffic and stay below the bus utilisation you are willing to accept." },
      ],
    },
    {
      type: "worked-example",
      title: "Ten sensors, ten times a second",
      problem: "Ten identical sensors are read ten times per second. Each read fetches six data bytes and needs an address write, a register byte and an address read, so count 10 bytes per transaction including overhead. The bus runs at 400 kHz. What fraction of the bus does the polling use?",
      steps: [
        "One transaction is 10 bytes, and each byte costs 9 clock periods, so 90 clock periods.",
        "At 400 kHz, one clock period is 2.5 us, so one transaction costs 90 x 2.5 us = 225 us.",
        "Transactions per second = 10 sensors x 10 reads = 100, so total bus time is 100 x 225 us = 22500 us = 22.5 ms per second.",
        "Bus utilisation = 22.5 ms / 1000 ms = 2.25 percent.",
      ],
      answer: "About 2.3 percent of the bus. That leaves plenty of capacity, but a display that writes 1024 bytes per frame would use much more, so budget all the devices together.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Reading a sensor after power-up",
      text: "Many sensors need time after power-up before they answer, and some need a configuration write before their registers contain sensible values. Reading immediately can return a NACK or a block of zeros. Check the datasheet's start-up time and initialisation sequence, and look at the raw register values before trusting a converted measurement.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Most I2C devices are read by setting a register pointer and then reading with a repeated start.",
        "Auto-increment makes burst reads possible; the controller ends with a NACK.",
        "A byte costs nine clocks, so bus time is easy to estimate.",
        "Polling should follow the sensor's conversion time, not the loop speed.",
      ],
    },
  ],
  resources: [ref.i2cSpec, ref.sparkfunI2c, ref.kernelI2c],
  assessment: {
    title: "Checkpoint: I2C sensor reads",
    passingPercent: 67,
    questions: [
      {
        id: "repeated-start",
        type: "single-choice",
        prompt: "Why is a repeated start used between setting a register and reading it?",
        options: [
          { id: "a", text: "It keeps control of the bus so another controller cannot intervene" },
          { id: "b", text: "It resets the device address" },
          { id: "c", text: "It doubles the bus speed" },
        ],
        correctOptionId: "a",
        explanation: "A repeated start changes direction without releasing the bus, so the register pointer stays valid.",
      },
      {
        id: "byte-time",
        type: "numeric",
        prompt: "At 400 kHz, how long does one byte (nine clock periods) take in microseconds?",
        unit: "us",
        answer: 22.5,
        relativeTolerance: 0.01,
        explanation: "One clock period is 2.5 us, and 9 x 2.5 = 22.5 us.",
      },
      {
        id: "last-byte",
        type: "single-choice",
        prompt: "What does the controller send after the last byte it wants to read?",
        options: [
          { id: "a", text: "A NACK, then a stop" },
          { id: "b", text: "An ACK, then another start" },
          { id: "c", text: "Nothing; the target stops by itself" },
        ],
        correctOptionId: "a",
        explanation: "The NACK tells the target that the controller does not want another byte.",
      },
      {
        id: "utilisation",
        type: "numeric",
        prompt: "A transaction takes 225 microseconds and runs 100 times per second. What percentage of the bus does it use?",
        unit: "%",
        answer: 2.25,
        relativeTolerance: 0.02,
        explanation: "100 x 225 us = 22.5 ms per second, which is 2.25 percent of 1000 ms.",
      },
    ],
  },
};
