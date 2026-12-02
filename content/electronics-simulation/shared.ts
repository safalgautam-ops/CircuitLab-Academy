import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref as re } from "../hardware-reverse-engineering/shared";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the Electronics Simulation path. Reuses the bench and
 * layout references of the earlier paths and adds the simulator documentation,
 * so every lesson cites a primary source for the tool it asks the learner to run.
 */
export const ref = {
  ...re,
  ngspice: {
    title: "ngspice, the open-source SPICE circuit simulator",
    publisher: "ngspice project",
    url: "https://ngspice.sourceforge.io/",
    kind: "reference",
  } satisfies Resource,
  ltspice: {
    title: "LTspice simulator and its documentation",
    publisher: "Analog Devices",
    url: "https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html",
    kind: "reference",
  } satisfies Resource,
  ibis: {
    title: "IBIS open forum: model specification and quality checks",
    publisher: "IBIS Open Forum",
    url: "https://ibis.org/",
    kind: "standard",
  } satisfies Resource,
  ieeeStd: {
    title: "IEEE 100: the authoritative dictionary of IEEE standards terms",
    publisher: "IEEE",
    url: "https://standards.ieee.org/ieee/100/2643/",
    kind: "standard",
  } satisfies Resource,
} as const;
