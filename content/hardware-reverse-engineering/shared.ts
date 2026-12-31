import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref as ec } from "../embedded-c/shared";
import { refs as ef, tutorials } from "../electronics-foundations/shared";
import { ref as hd } from "../hardware-debugging/shared";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the PCB Design and Hardware Reverse Engineering path.
 * Reuses the Electronics Foundations bench references and adds KiCad, the open
 * hardware definition and component-reading guides. Every URL was checked.
 */
export const ref = {
  ...ec,
  ...ef,
  ...hd,
  ...tutorials,
  kicadDocs: {
    title: "KiCad documentation",
    publisher: "KiCad",
    url: "https://docs.kicad.org/",
    kind: "reference",
  } satisfies Resource,
  kicadDiscover: {
    title: "KiCad: discover the tools",
    publisher: "KiCad",
    url: "https://www.kicad.org/discover/",
    kind: "reference",
  } satisfies Resource,
  oshwa: {
    title: "Open Source Hardware Association: open hardware definition and certification",
    publisher: "Open Source Hardware Association",
    url: "https://www.oshwa.org/",
    kind: "standard",
  } satisfies Resource,
  sparkfunResistors: {
    title: "Resistors",
    publisher: "SparkFun Learn",
    url: "https://learn.sparkfun.com/tutorials/resistors",
    kind: "reference",
  } satisfies Resource,
  sparkfunCapacitors: {
    title: "Capacitors",
    publisher: "SparkFun Learn",
    url: "https://learn.sparkfun.com/tutorials/capacitors",
    kind: "reference",
  } satisfies Resource,
  sparkfunMultimeter: {
    title: "How to Use a Multimeter",
    publisher: "SparkFun Learn",
    url: "https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter",
    kind: "reference",
  } satisfies Resource,
} as const;
