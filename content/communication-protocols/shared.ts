import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref as ec } from "../embedded-c/shared";
import { refs as ef, tutorials } from "../electronics-foundations/shared";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the Communication Protocols path. Reuses the Embedded C
 * and Electronics Foundations references, and adds the primary specifications
 * and vendor documentation for the buses covered here. Every URL was checked
 * to resolve when written.
 */
export const ref = {
  ...ec,
  ...ef,
  ...tutorials,
  sparkfunSerial: {
    title: "Serial Communication",
    publisher: "SparkFun Learn",
    url: "https://learn.sparkfun.com/tutorials/serial-communication",
    kind: "reference",
  } satisfies Resource,
  sparkfunSpi: {
    title: "Serial Peripheral Interface (SPI)",
    publisher: "SparkFun Learn",
    url: "https://learn.sparkfun.com/tutorials/serial-peripheral-interface-spi",
    kind: "reference",
  } satisfies Resource,
  sparkfunI2c: {
    title: "I2C",
    publisher: "SparkFun Learn",
    url: "https://learn.sparkfun.com/tutorials/i2c",
    kind: "reference",
  } satisfies Resource,
  i2cSpec: {
    title: "UM10204: I2C-bus specification and user manual",
    publisher: "NXP Semiconductors",
    url: "https://www.nxp.com/docs/en/user-guide/UM10204.pdf",
    kind: "standard",
  } satisfies Resource,
  kernelSerial: {
    title: "Linux kernel documentation: Serial drivers",
    publisher: "The Linux Kernel documentation",
    url: "https://www.kernel.org/doc/html/latest/driver-api/serial/index.html",
    kind: "reference",
  } satisfies Resource,
  kernelSpi: {
    title: "Linux kernel documentation: SPI",
    publisher: "The Linux Kernel documentation",
    url: "https://docs.kernel.org/driver-api/spi.html",
    kind: "reference",
  } satisfies Resource,
  kernelI2c: {
    title: "Linux kernel documentation: I2C and SMBus",
    publisher: "The Linux Kernel documentation",
    url: "https://docs.kernel.org/i2c/index.html",
    kind: "reference",
  } satisfies Resource,
  canKnowledge: {
    title: "CAN knowledge: CAN, CAN FD and the physical layer",
    publisher: "CAN in Automation (CiA)",
    url: "https://www.can-cia.org/can-knowledge/",
    kind: "reference",
  } satisfies Resource,
  usbDocuments: {
    title: "USB specifications and documents",
    publisher: "USB Implementers Forum",
    url: "https://www.usb.org/documents",
    kind: "standard",
  } satisfies Resource,
  openocd: {
    title: "Open On-Chip Debugger user guide",
    publisher: "OpenOCD project",
    url: "https://openocd.org/doc/html/",
    kind: "reference",
  } satisfies Resource,
  jtagOverview: {
    title: "JTAG boundary scan and the test access port",
    publisher: "JTAG Technologies",
    url: "https://www.jtag.com/",
    kind: "reference",
  } satisfies Resource,
  w25q32: {
    title: "W25Q32JV 3V 32M-bit serial flash memory datasheet",
    publisher: "Winbond Electronics",
    url: "https://www.winbond.com/resource-files/W25Q32JV%20RevJ%2012242024%20Plus.pdf",
    kind: "datasheet",
  } satisfies Resource,
  canController: {
    title: "MCP2515 stand-alone CAN controller with SPI interface",
    publisher: "Microchip Technology",
    url: "https://ww1.microchip.com/downloads/en/DeviceDoc/MCP2515-Stand-Alone-CAN-Controller-with-SPI-20001801J.pdf",
    kind: "datasheet",
  } satisfies Resource,
} as const;
