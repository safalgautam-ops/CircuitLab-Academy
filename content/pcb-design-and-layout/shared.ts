import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref as re } from "../hardware-reverse-engineering/shared";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the PCB Design and Layout path. Reuses the KiCad and
 * open-hardware references and adds the fabrication capability pages and the
 * IPC design standard that the lessons measure their numbers against.
 */
export const ref = {
  ...re,
  ipc2221: {
    title: "IPC-2221: Generic Standard on Printed Board Design",
    publisher: "IPC, 2012",
    url: "https://www.ipc.org/TOC/IPC-2221B.pdf",
    kind: "standard",
  } satisfies Resource,
  jlcCapabilities: {
    title: "PCB fabrication capabilities",
    publisher: "JLCPCB",
    url: "https://jlcpcb.com/capabilities/pcb-capabilities",
    kind: "reference",
  } satisfies Resource,
  oshPark: {
    title: "OSH Park: shared PCB fabrication service",
    publisher: "OSH Park",
    url: "https://oshpark.com/",
    kind: "reference",
  } satisfies Resource,
  saturnToolkit: {
    title: "Saturn PCB Design Toolkit",
    publisher: "Saturn PCB Design, Inc.",
    url: "https://www.saturnpcb.com/pcb_toolkit/",
    kind: "reference",
  } satisfies Resource,
} as const;
