import type { CurriculumContent } from "../src/domain/learning/content-schema";
import { voltageCurrentResistance } from "./electronics-foundations/01-voltage-current-resistance";
import { resistanceAndResistivity } from "./electronics-foundations/02-resistance-and-resistivity";
import { ohmsLaw } from "./electronics-foundations/03-ohms-law";
import { electricalPowerAndEnergy } from "./electronics-foundations/04-electrical-power-and-energy";
import { kirchhoffsLaws } from "./electronics-foundations/05-kirchhoffs-laws";
import { seriesAndParallelResistors } from "./electronics-foundations/06-series-and-parallel-resistors";
import { voltageAndCurrentDividers } from "./electronics-foundations/07-voltage-and-current-dividers";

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
      summary: "Charge, current, voltage, resistance, power and the circuit laws that connect them. The base for everything else.",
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
