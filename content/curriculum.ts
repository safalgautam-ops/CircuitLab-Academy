import type { CurriculumContent } from "../src/domain/learning/content-schema";
import { voltageCurrentResistance } from "./electronics-foundations/01-voltage-current-resistance";
import { resistanceAndResistivity } from "./electronics-foundations/02-resistance-and-resistivity";
import { ohmsLaw } from "./electronics-foundations/03-ohms-law";
import { electricalPowerAndEnergy } from "./electronics-foundations/04-electrical-power-and-energy";
import { kirchhoffsLaws } from "./electronics-foundations/05-kirchhoffs-laws";
import { seriesAndParallelResistors } from "./electronics-foundations/06-series-and-parallel-resistors";
import { voltageAndCurrentDividers } from "./electronics-foundations/07-voltage-and-current-dividers";
import { capacitorsAndRcCircuits } from "./electronics-foundations/08-capacitors-and-rc-circuits";
import { digitalSignalsAndTiming } from "./electronics-foundations/09-digital-signals-and-timing";
import { pnJunctionAndDiodes } from "./electronics-foundations/10-pn-junction-and-diodes";
import { diodesInPractice } from "./electronics-foundations/11-diodes-in-practice";
import { bjtAsASwitch } from "./electronics-foundations/12-bjt-as-a-switch";
import { howAMosfetWorks } from "./electronics-foundations/13-how-a-mosfet-works";
import { mosfetSwitchingAndLevelShifting } from "./electronics-foundations/14-mosfet-switching-and-level-shifting";
import { binaryAndHex } from "./electronics-foundations/15-binary-and-hex";
import { logicGates } from "./electronics-foundations/16-logic-gates";
import { booleanAlgebra } from "./electronics-foundations/17-boolean-algebra";
import { cmosLogicAndLogicLevels } from "./electronics-foundations/18-cmos-logic-and-logic-levels";
import { decodersAndMultiplexers } from "./electronics-foundations/19-decoders-and-multiplexers";
import { latchesAndFlipFlops } from "./electronics-foundations/20-latches-and-flip-flops";
import { registersShiftRegistersAndCounters } from "./electronics-foundations/21-registers-shift-registers-and-counters";

/**
 * Authored curriculum. Validated with `curriculumSchema` and
 * `findCurriculumProblems` before seeding (`bun run db:seed`).
 *
 * Lessons stay `reviewStatus: "draft"` until a technical review confirms
 * their accuracy. Lesson text uses plain prose and no em dashes (enforced by
 * the content tests).
 */
export const curriculum: CurriculumContent = {
  schemaVersion: 1,
  paths: [
    {
      slug: "electronics-foundations",
      title: "Electronics Foundations",
      summary: "From Ohm's law to transistors, logic levels and flip-flops: the electronics you need before working on real hardware.",
      status: "available",
      courses: [
        {
          slug: "dc-circuit-fundamentals",
          title: "DC Circuit Fundamentals",
          summary: "Understand, derive and calculate the behaviour of direct-current resistor circuits.",
          modules: [
            {
              slug: "electrical-quantities",
              title: "Electrical quantities",
              lessons: [voltageCurrentResistance, resistanceAndResistivity, ohmsLaw, electricalPowerAndEnergy],
            },
            {
              slug: "resistor-networks",
              title: "Circuit laws and networks",
              lessons: [kirchhoffsLaws, seriesAndParallelResistors, voltageAndCurrentDividers],
            },
          ],
        },
        {
          slug: "capacitors-and-signals",
          title: "Capacitors and Signals",
          summary: "Capacitors, RC timing, decoupling and the timing vocabulary for reading real signals.",
          modules: [
            { slug: "capacitors-and-timing", title: "Capacitors and timing", lessons: [capacitorsAndRcCircuits, digitalSignalsAndTiming] },
          ],
        },
        {
          slug: "semiconductors-and-diodes",
          title: "Semiconductors and Diodes",
          summary: "How semiconductors work and the diode circuits that protect and steer current on real boards.",
          modules: [
            { slug: "diodes", title: "Diodes", lessons: [pnJunctionAndDiodes, diodesInPractice] },
          ],
        },
        {
          slug: "transistors-as-switches",
          title: "Transistors as Switches",
          summary: "BJTs and MOSFETs as the switches and level shifters you find on every digital board.",
          modules: [
            { slug: "transistors", title: "Transistors", lessons: [bjtAsASwitch, howAMosfetWorks, mosfetSwitchingAndLevelShifting] },
          ],
        },
        {
          slug: "digital-logic",
          title: "Digital Logic",
          summary: "Binary and hex, gates, CMOS logic levels, and the latches, flip-flops and registers that store state.",
          modules: [
            { slug: "numbers-and-gates", title: "Numbers, gates and logic levels", lessons: [binaryAndHex, logicGates, booleanAlgebra, cmosLogicAndLogicLevels] },
            { slug: "building-blocks", title: "Combinational and sequential building blocks", lessons: [decodersAndMultiplexers, latchesAndFlipFlops, registersShiftRegistersAndCounters] },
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
