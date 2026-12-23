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
  capacitance: openstax("8.1 Capacitors and Capacitance", "8-1-capacitors-and-capacitance"),
  capacitorEnergy: openstax("8.3 Energy Stored in a Capacitor", "8-3-energy-stored-in-a-capacitor"),
  rcCircuits: openstax("10.5 RC Circuits", "10-5-rc-circuits"),
  rlCircuits: openstax("14.4 RL Circuits", "14-4-rl-circuits"),
  acSources: openstax("15.1 AC Sources", "15-1-ac-sources"),
  measuringInstruments: openstax("10.4 Electrical Measuring Instruments", "10-4-electrical-measuring-instruments"),
  magneticFields: openstax("11.2 Magnetic Fields and Lines", "11-2-magnetic-fields-and-lines"),
  faraday: openstax("13.1 Faraday's Law", "13-1-faradays-law"),
  lenz: openstax("13.2 Lenz's Law", "13-2-lenzs-law"),
  selfInductance: openstax("14.2 Self-Inductance and Inductors", "14-2-self-inductance-and-inductors"),
  magneticEnergy: openstax("14.3 Energy in a Magnetic Field", "14-3-energy-in-a-magnetic-field"),
  rlcSeries: openstax("14.6 RLC Series Circuits", "14-6-rlc-series-circuits"),
  rlcAc: openstax("15.3 RLC Series Circuits with AC", "15-3-rlc-series-circuits-with-ac"),
  resonance: openstax("15.5 Resonance in an AC Circuit", "15-5-resonance-in-an-ac-circuit"),
  transformers: openstax("15.6 Transformers", "15-6-transformers"),
  tiDataConverters: {
    title: "Understanding Data Converters (application report SLAA013)",
    publisher: "Texas Instruments, 1995",
    url: "https://www.ti.com/lit/an/slaa013/slaa013.pdf",
    kind: "reference",
  },
  hc00Datasheet: {
    title: "SNx4HC00 Quadruple 2-Input NAND Gates datasheet (SCLS181H)",
    publisher: "Texas Instruments, revised August 2021",
    url: "https://www.ti.com/lit/ds/symlink/sn74hc00.pdf",
    kind: "datasheet",
  },
  adafruitSoldering: {
    title: "Adafruit Guide to Excellent Soldering",
    publisher: "Adafruit Learning System",
    url: "https://learn.adafruit.com/adafruit-guide-excellent-soldering",
    kind: "reference",
  },
  esdFundamentals: {
    title: "EOS/ESD Fundamentals",
    publisher: "EOS/ESD Association, Inc.",
    url: "https://www.esda.org/esd-overview/esd-fundamentals/",
    kind: "reference",
  },
  doping: {
    title: "University Physics Volume 3, §9.6 Semiconductors and Doping",
    publisher: "OpenStax, Rice University",
    url: "https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping",
    kind: "textbook",
  },
  semiconductorDevices: {
    title: "University Physics Volume 3, §9.7 Semiconductor Devices",
    publisher: "OpenStax, Rice University",
    url: "https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices",
    kind: "textbook",
  },
  /** Bibliographic details from the Open Library catalogue records. */
  malvino: {
    title: "Electronic Principles, 6th edition (Albert Paul Malvino)",
    publisher: "Glencoe/McGraw-Hill, 1999, ISBN 0-02-802833-3",
    url: "https://openlibrary.org/books/OL701857M",
    kind: "textbook",
  },
  sedraSmith: {
    title: "Microelectronic Circuits (Adel S. Sedra, Kenneth C. Smith et al.)",
    publisher: "Oxford University Press, 2020, ISBN 978-0-19-085346-4",
    url: "https://openlibrary.org/books/OL28056488M",
    kind: "textbook",
  },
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

/**
 * YouTube videos for bench skills. Each one was checked through YouTube's
 * oEmbed endpoint on 2026-11-07: the video is public, and the title and
 * channel below are the ones YouTube returned (hashtags removed).
 */
export const videos = {
  multimeterSparkfun: { title: "How to Use a Multimeter", publisher: "SparkFun Electronics", url: "https://www.youtube.com/watch?v=SLkPtmnglOI", kind: "video" },
  multimeterEevblog: { title: "EEVblog 1636 - Ultimate Multimeter Beginners Guide!", publisher: "EEVblog", url: "https://www.youtube.com/watch?v=52w3xeXrMU8", kind: "video" },
  breadboardParallax: { title: "How To: The Basics of Breadboarding", publisher: "Parallax Inc.", url: "https://www.youtube.com/watch?v=q_Q5s9AhCR0", kind: "video" },
  breadboardLeftyMaker: { title: "Breadboard tutorial: How to use a breadboard (for beginners)", publisher: "LeftyMaker", url: "https://www.youtube.com/watch?v=W6mixXsn-Vc", kind: "video" },
  psuRohdeSchwarz: { title: "Understanding Constant Voltage and Constant Current", publisher: "Rohde & Schwarz", url: "https://www.youtube.com/watch?v=mkjDTCnz4s8", kind: "video" },
  psuElement14: { title: "Instrument Basics: Bench Power Supplies - Workbench Wednesdays", publisher: "element14 presents", url: "https://www.youtube.com/watch?v=FfI3GRQbV0s", kind: "video" },
  solderingPart1: { title: "EEVblog #180 - Soldering Tutorial Part 1 - Tools", publisher: "EEVblog", url: "https://www.youtube.com/watch?v=J5Sb21qbpEQ", kind: "video" },
  solderingPart2: { title: "EEVblog #183 - Soldering Tutorial Part 2", publisher: "EEVblog", url: "https://www.youtube.com/watch?v=fYz5nIHH0iY", kind: "video" },
  solderingPart3: { title: "EEVblog #186 - Soldering Tutorial Part 3 - Surface Mount", publisher: "EEVblog", url: "https://www.youtube.com/watch?v=b9FC9fAlfQE", kind: "video" },
  esdNexperia: { title: "Fundamentals of ESD protection", publisher: "Nexperia", url: "https://www.youtube.com/watch?v=Mb7V6QL_Bpk", kind: "video" },
  esdMatMyth: { title: "EEVblog #250 - Anti-Static Mat Myth", publisher: "EEVblog", url: "https://www.youtube.com/watch?v=7FFrZl9ymFw", kind: "video" },
  troubleshootAnalog: { title: "How To Troubleshoot Electronic Circuits", publisher: "Dr Sasha Nikolic", url: "https://www.youtube.com/watch?v=2nQ_pqbb1Tg", kind: "video" },
  troubleshootDigital: { title: "How To Fault Find: Digital Circuits", publisher: "Dr Sasha Nikolic", url: "https://www.youtube.com/watch?v=s1HY1pLgnlk", kind: "video" },
  troubleshootNoSchematic: { title: "In 7 steps when NO schematic is available: fault finding and troubleshooting electronics", publisher: "Accidental Science", url: "https://www.youtube.com/watch?v=yjxuMwLN7zI", kind: "video" },
  datasheetPhilsLab: { title: "How To Read A Datasheet - Phil's Lab #123", publisher: "Phil’s Lab", url: "https://www.youtube.com/watch?v=1EXXqWweTkI", kind: "video" },
  datasheetDigikey: { title: "How To Read A Datasheet - Electronics with Becky Stern", publisher: "DigiKey", url: "https://www.youtube.com/watch?v=v2d5H5k_SAc", kind: "video" },
  datasheetLogicHeads: { title: "Episode 5: How do I read a datasheet?", publisher: "LogicHeads", url: "https://www.youtube.com/watch?v=DZIFlV6wAZA", kind: "video" },
} satisfies Record<string, Resource>;

export const lowVoltageSafety: LessonBlock = {
  type: "callout",
  tone: "safety",
  title: "Stay in safe low-voltage territory",
  text: "Practise with low-voltage, current-limited sources such as a small battery or a bench supply with current limiting. Mains examples in these lessons are only there to explain ideas. Never experiment with mains electricity.",
};
