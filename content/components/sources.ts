import type { z } from "zod";
import type { componentSourceSchema } from "../../src/domain/components/component-schema";

type Source = z.infer<typeof componentSourceSchema>;

const sparkfun = (id: string, title: string, path: string): Source => ({
  id,
  title,
  publisher: "SparkFun Learn",
  url: `https://learn.sparkfun.com/tutorials/${path}`,
  kind: "reference",
});

/**
 * Sources shared by catalog entries. Every datasheet value quoted in the
 * catalog was checked against the linked PDF.
 */
export const src = {
  sfResistors: sparkfun("sparkfun-resistors", "Resistors", "resistors"),
  sfCapacitors: sparkfun("sparkfun-capacitors", "Capacitors", "capacitors"),
  sfDiodes: sparkfun("sparkfun-diodes", "Diodes", "diodes"),
  sfLeds: sparkfun("sparkfun-leds", "Light-Emitting Diodes (LEDs)", "light-emitting-diodes-leds"),
  sfTransistors: sparkfun("sparkfun-transistors", "Transistors", "transistors"),
  sfIcs: sparkfun("sparkfun-ics", "Integrated Circuits", "integrated-circuits"),
  sfButtons: sparkfun("sparkfun-buttons", "Button and Switch Basics", "button-and-switch-basics"),
  sfBreadboard: sparkfun("sparkfun-breadboard", "How to Use a Breadboard", "how-to-use-a-breadboard"),
  sfPolarity: sparkfun("sparkfun-polarity", "Polarity", "polarity"),
  sfBatteries: sparkfun("sparkfun-batteries", "Battery Technologies", "battery-technologies"),
  sfConnectors: sparkfun("sparkfun-connectors", "Connector Basics", "connector-basics"),
  sfSpi: sparkfun("sparkfun-spi", "Serial Peripheral Interface (SPI)", "serial-peripheral-interface-spi"),
  sfSoldering: sparkfun("sparkfun-soldering", "How to Solder: Through-Hole Soldering", "how-to-solder-through-hole-soldering"),
  vishay1n4001: {
    id: "vishay-1n4001",
    title: "1N4001 to 1N4007 General Purpose Plastic Rectifier, datasheet",
    publisher: "Vishay General Semiconductor",
    url: "https://www.vishay.com/docs/88503/1n4001.pdf",
    kind: "datasheet",
  },
  kingbrightWp7113id: {
    id: "kingbright-wp7113id",
    title: "WP7113ID T-1 3/4 (5 mm) Solid State Lamp, datasheet",
    publisher: "Kingbright",
    url: "https://www.kingbrightusa.com/images/catalog/SPEC/WP7113ID.pdf",
    kind: "datasheet",
  },
  central2n3904: {
    id: "central-2n3904",
    title: "2N3903, 2N3904 Silicon NPN Transistors, datasheet (R3)",
    publisher: "Central Semiconductor",
    url: "https://my.centralsemi.com/datasheets/2n3903.PDF",
    kind: "datasheet",
  },
  irlz44n: {
    id: "infineon-irlz44n",
    title: "IRLZ44NPbF HEXFET Power MOSFET, datasheet",
    publisher: "Infineon Technologies (International Rectifier)",
    url: "https://www.infineon.com/dgdl/irlz44npbf.pdf?fileId=5546d462533600a40153567217c32725",
    kind: "datasheet",
  },
  tiLm340: {
    id: "ti-lm340",
    title: "LM340, LM340A and LM7805 Family Wide VIN 1.5-A Fixed Voltage Regulators, datasheet",
    publisher: "Texas Instruments",
    url: "https://www.ti.com/lit/ds/symlink/lm340.pdf",
    kind: "datasheet",
  },
  tiNe555: {
    id: "ti-ne555",
    title: "xx555 Precision Timers, datasheet",
    publisher: "Texas Instruments",
    url: "https://www.ti.com/lit/ds/symlink/ne555.pdf",
    kind: "datasheet",
  },
  winbondW25q32: {
    id: "winbond-w25q32jv",
    title: "W25Q32JV 3V 32M-bit Serial Flash Memory, datasheet (Rev. G)",
    publisher: "Winbond Electronics",
    url: "https://www.winbond.com/resource-files/w25q32jv%20revg%2003272018%20plus.pdf",
    kind: "datasheet",
  },
  omronB3f: {
    id: "omron-b3f",
    title: "B3F Tactile Switch (Through-hole), datasheet",
    publisher: "Omron",
    url: "https://omronfs.omron.com/en_US/ecb/products/pdf/en-b3f.pdf",
    kind: "datasheet",
  },
  abraconAbl: {
    id: "abracon-abl",
    title: "ABL Series HC49/US Microprocessor Crystal, datasheet",
    publisher: "Abracon",
    url: "https://abracon.com/Resonators/ABL.pdf",
    kind: "datasheet",
  },
  openstaxCapacitance: {
    id: "openstax-capacitance",
    title: "University Physics Volume 2, §8.1 Capacitors and Capacitance",
    publisher: "OpenStax, Rice University",
    url: "https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance",
    kind: "textbook",
  },
  openstaxInductance: {
    id: "openstax-inductance",
    title: "University Physics Volume 2, §14.2 Self-Inductance and Inductors",
    publisher: "OpenStax, Rice University",
    url: "https://openstax.org/books/university-physics-volume-2/pages/14-2-self-inductance-and-inductors",
    kind: "textbook",
  },
  openstaxEmf: {
    id: "openstax-emf",
    title: "University Physics Volume 2, §10.1 Electromotive Force",
    publisher: "OpenStax, Rice University",
    url: "https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force",
    kind: "textbook",
  },
  openstaxSemiconductors: {
    id: "openstax-semiconductor-devices",
    title: "University Physics Volume 3, §9.7 Semiconductor Devices",
    publisher: "OpenStax, Rice University",
    url: "https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices",
    kind: "textbook",
  },
} satisfies Record<string, Source>;
