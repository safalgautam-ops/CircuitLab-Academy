import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref as re } from "../hardware-reverse-engineering/shared";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the Hardware Hacking Lab path. Reuses the board-reading
 * references and adds the debugger, glitching and standards documentation a
 * learner needs when the work moves from reading a board to testing one.
 */
export const ref = {
  ...re,
  openocd: {
    title: "Open On-Chip Debugger user guide",
    publisher: "OpenOCD project",
    url: "https://openocd.org/doc/html/index.html",
    kind: "reference",
  } satisfies Resource,
  chipwhisperer: {
    title: "ChipWhisperer documentation",
    publisher: "NewAE Technology",
    url: "https://docs.newae.com/",
    kind: "reference",
  } satisfies Resource,
  jedec: {
    title: "JEDEC standards and documents",
    publisher: "JEDEC Solid State Technology Association",
    url: "https://www.jedec.org/standards-documents",
    kind: "standard",
  } satisfies Resource,
  hardwareHackingBook: {
    title: "The Hardware Hacking Handbook (Jasper van Woudenberg, Colin O'Flynn)",
    publisher: "No Starch Press, 2021, ISBN 978-1-59327-874-8",
    url: "https://nostarch.com/hardwarehacking",
    kind: "textbook",
  } satisfies Resource,
} as const;
