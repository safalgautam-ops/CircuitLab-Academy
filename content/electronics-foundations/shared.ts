import type { LessonBlock, LessonContent } from "../../src/domain/learning/content-schema";

type Resource = LessonContent["resources"][number];

const openstax = (section: string, slug: string): Resource => ({
  title: `University Physics Volume 2, §${section}`,
  publisher: "OpenStax, Rice University",
  url: `https://openstax.org/books/university-physics-volume-2/pages/${slug}`,
  kind: "textbook",
});

/** Every reference URL below was link-checked; section titles match the source. */
export const refs = {
  potential: openstax("7.2 Electric Potential and Potential Difference", "7-2-electric-potential-and-potential-difference"),
  current: openstax("9.1 Electrical Current", "9-1-electrical-current"),
  conduction: openstax("9.2 Model of Conduction in Metals", "9-2-model-of-conduction-in-metals"),
  resistivity: openstax("9.3 Resistivity and Resistance", "9-3-resistivity-and-resistance"),
  ohm: openstax("9.4 Ohm's Law", "9-4-ohms-law"),
  power: openstax("9.5 Electrical Energy and Power", "9-5-electrical-energy-and-power"),
  emf: openstax("10.1 Electromotive Force", "10-1-electromotive-force"),
  seriesParallel: openstax("10.2 Resistors in Series and Parallel", "10-2-resistors-in-series-and-parallel"),
  kirchhoff: openstax("10.3 Kirchhoff's Rules", "10-3-kirchhoffs-rules"),
  householdSafety: openstax("10.6 Household Wiring and Electrical Safety", "10-6-household-wiring-and-electrical-safety"),
  siBrochure: {
    title: "The International System of Units (SI Brochure), 9th edition",
    publisher: "BIPM",
    url: "https://www.bipm.org/en/publications/si-brochure",
    kind: "standard",
  },
  nistSp811: {
    title: "Guide for the Use of the International System of Units (NIST SP 811)",
    publisher: "NIST",
    url: "https://www.nist.gov/pml/special-publication-811",
    kind: "reference",
  },
} satisfies Record<string, Resource>;

export const lowVoltageSafety: LessonBlock = {
  type: "callout",
  tone: "safety",
  title: "Stay in safe low-voltage territory",
  text: "Practise with low-voltage, current-limited sources such as a small battery or a bench supply with current limiting. Mains examples in these lessons are only there to explain ideas. Never experiment with mains electricity.",
};
