import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref as ec } from "../embedded-c/shared";
import { refs as ef, tutorials } from "../electronics-foundations/shared";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the Hardware Debugging and Instrumentation path.
 * Reuses the bench, ESD and debugger sources from the earlier paths and adds
 * instrument documentation. Every URL was checked to resolve when written.
 */
export const ref = {
  ...ec,
  ...ef,
  ...tutorials,
  sigrok: {
    title: "sigrok: open-source signal analysis",
    publisher: "sigrok project",
    url: "https://sigrok.org/wiki/Main_Page",
    kind: "reference",
  } satisfies Resource,
  saleaeSupport: {
    title: "Saleae support: logic analyser guides and measurements",
    publisher: "Saleae",
    url: "https://support.saleae.com/",
    kind: "reference",
  } satisfies Resource,
  flukeDmm: {
    title: "Digital multimeter basics and best practices",
    publisher: "Fluke Corporation",
    url: "https://www.fluke.com/en-us/learn/best-practices/test-tools-basics/digital-multimeters",
    kind: "reference",
  } satisfies Resource,
  openocd: {
    title: "Open On-Chip Debugger user guide",
    publisher: "OpenOCD project",
    url: "https://openocd.org/doc/html/",
    kind: "reference",
  } satisfies Resource,
  armDebug: {
    title: "Arm debug and trace documentation",
    publisher: "Arm Ltd",
    url: "https://developer.arm.com/documentation/101636/latest/",
    kind: "reference",
  } satisfies Resource,
} as const;
