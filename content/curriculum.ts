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
import { multimetersAndMeasurement } from "./electronics-foundations/22-multimeters-and-measurement";
import { breadboardsAndPrototyping } from "./electronics-foundations/23-breadboards-and-prototyping";
import { magneticFieldsAndInduction } from "./electronics-foundations/24-magnetic-fields-and-induction";
import { inductors } from "./electronics-foundations/25-inductors";
import { rlCircuits } from "./electronics-foundations/26-rl-circuits";
import { rlcCircuitsAndResonance } from "./electronics-foundations/27-rlc-circuits-and-resonance";
import { batteriesAndPowerSources } from "./electronics-foundations/28-batteries-and-power-sources";
import { linearRegulatorsAndLdos } from "./electronics-foundations/29-linear-regulators-and-ldos";
import { switchingRegulators } from "./electronics-foundations/30-switching-regulators";
import { powerManagement } from "./electronics-foundations/31-power-management";
import { analogSignals } from "./electronics-foundations/32-analog-signals";
import { opAmps } from "./electronics-foundations/33-op-amps";
import { comparators } from "./electronics-foundations/34-comparators";
import { filters } from "./electronics-foundations/35-filters";
import { adcAndDac } from "./electronics-foundations/36-adc-and-dac";
import { benchPowerSupplies } from "./electronics-foundations/37-bench-power-supplies";
import { solderingAndDesoldering } from "./electronics-foundations/38-soldering-and-desoldering";
import { esdProtection } from "./electronics-foundations/39-esd-protection";
import { troubleshooting } from "./electronics-foundations/40-troubleshooting";
import { readingDatasheets } from "./electronics-foundations/41-reading-datasheets";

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
      summary: "From Ohm's law to transistors, logic, power, analog circuits and bench skills: the electronics you need before working on real hardware.",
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
              lessons: [
                voltageCurrentResistance,
                resistanceAndResistivity,
                ohmsLaw,
                electricalPowerAndEnergy,
                multimetersAndMeasurement,
                breadboardsAndPrototyping,
              ],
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
        {
          slug: "inductors-and-magnetic-circuits",
          title: "Inductors and Magnetic Circuits",
          summary: "Magnetic fields, induction, inductors, RL timing and RLC resonance.",
          modules: [
            { slug: "magnetism-and-inductance", title: "Magnetism and inductance", lessons: [magneticFieldsAndInduction, inductors, rlCircuits, rlcCircuitsAndResonance] },
          ],
        },
        {
          slug: "power-electronics",
          title: "Power Electronics",
          summary: "Batteries, linear and switching regulators, and how devices manage their power.",
          modules: [
            { slug: "power", title: "Power sources and regulation", lessons: [batteriesAndPowerSources, linearRegulatorsAndLdos, switchingRegulators, powerManagement] },
          ],
        },
        {
          slug: "analog-electronics",
          title: "Analog Electronics",
          summary: "Analog signals, op-amps, comparators, filters and data converters.",
          modules: [
            { slug: "analog", title: "Analog circuits", lessons: [analogSignals, opAmps, comparators, filters, adcAndDac] },
          ],
        },
        {
          slug: "practical-electronics",
          title: "Practical Electronics and Measurement",
          summary: "Bench supplies, soldering, ESD safety, troubleshooting and reading datasheets.",
          modules: [
            { slug: "bench-skills", title: "Bench skills", lessons: [benchPowerSupplies, solderingAndDesoldering, esdProtection, troubleshooting, readingDatasheets] },
          ],
        },
      ],
    },
    {
      slug: "embedded-c-programming",
      title: "Embedded C Programming",
      summary: "C for microcontrollers: memory, registers, pointers, bit manipulation, bitwise operations and peripherals.",
      status: "planned",
      courses: [],
    },
    {
      slug: "embedded-systems",
      title: "Embedded Systems",
      summary: "Microcontroller architecture, GPIO, clocks, interrupts, timers, PWM, memory architecture and bootloaders.",
      status: "planned",
      courses: [],
    },
    {
      slug: "communication-protocols",
      title: "Communication Protocols",
      summary: "UART, SPI, I2C, USB, CAN, JTAG and SWD, with practical signal capture and protocol analysis.",
      status: "planned",
      courses: [],
    },
    {
      slug: "hardware-debugging-and-instrumentation",
      title: "Hardware Debugging and Instrumentation",
      summary: "Oscilloscopes, logic analysers, USB-to-TTL adapters, JTAG/SWD debugging, signal analysis and fault diagnosis.",
      status: "planned",
      courses: [],
    },
    {
      slug: "hardware-reverse-engineering",
      title: "PCB Design and Hardware Reverse Engineering",
      summary: "PCB layers, SMD components, IC identification, datasheets, schematics, board inspection and circuit tracing.",
      status: "planned",
      courses: [],
    },
    {
      slug: "hardware-cybersecurity",
      title: "Hardware Cybersecurity",
      summary: "Attack surfaces, firmware extraction and reverse engineering, debug interface exploitation, secure boot and fault injection. Best taken after the other paths.",
      status: "planned",
      courses: [],
    },
  ],
};
