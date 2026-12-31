import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref as ec } from "../embedded-c/shared";
import { refs as ef } from "../electronics-foundations/shared";
import { ref as hd } from "../hardware-debugging/shared";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the Hardware Cybersecurity path. Reuses the CWE and
 * CERT C references from Embedded C and adds standards, disclosure guidance
 * and the primary tools discussed in the lessons. Every URL was checked.
 */
export const ref = {
  ...ec,
  ...ef,
  ...hd,
  nistFirmware: {
    title: "NIST SP 800-193: Platform Firmware Resiliency Guidelines",
    publisher: "National Institute of Standards and Technology",
    url: "https://csrc.nist.gov/pubs/sp/800/193/final",
    kind: "standard",
  } satisfies Resource,
  nistTesting: {
    title: "NIST SP 800-115: Technical Guide to Information Security Testing and Assessment",
    publisher: "National Institute of Standards and Technology",
    url: "https://csrc.nist.gov/pubs/sp/800/115/final",
    kind: "standard",
  } satisfies Resource,
  psaCertified: {
    title: "PSA Certified: security evaluation for connected devices",
    publisher: "PSA Certified",
    url: "https://www.psacertified.org/",
    kind: "standard",
  } satisfies Resource,
  w25q32: {
    title: "W25Q32JV 3V 32M-bit serial flash memory datasheet",
    publisher: "Winbond Electronics",
    url: "https://www.winbond.com/resource-files/W25Q32JV%20RevJ%2012242024%20Plus.pdf",
    kind: "datasheet",
  } satisfies Resource,
  microsoftThreatModeling: {
    title: "Threat modeling tool: the STRIDE categories",
    publisher: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats",
    kind: "reference",
  } satisfies Resource,
  nistThreatModeling: {
    title: "NIST SP 800-154 (Initial Public Draft): Guide to Data-Centric System Threat Modeling",
    publisher: "National Institute of Standards and Technology",
    url: "https://csrc.nist.gov/pubs/sp/800/154/ipd",
    kind: "standard",
  } satisfies Resource,
  andersonSecurity: {
    title: "Security Engineering, 3rd edition (Ross Anderson)",
    publisher: "Cambridge University Press, 2020",
    url: "https://www.cl.cam.ac.uk/~rja14/book.html",
    kind: "textbook",
  } satisfies Resource,
  binwalk: {
    title: "binwalk: firmware analysis tool",
    publisher: "ReFirmLabs",
    url: "https://github.com/ReFirmLabs/binwalk",
    kind: "reference",
  } satisfies Resource,
  ghidra: {
    title: "Ghidra software reverse engineering suite",
    publisher: "National Security Agency",
    url: "https://ghidra-sre.org/",
    kind: "reference",
  } satisfies Resource,
  chipwhisperer: {
    title: "ChipWhisperer: open-source side-channel and fault-injection platform",
    publisher: "NewAE Technology",
    url: "https://www.newae.com/chipwhisperer",
    kind: "reference",
  } satisfies Resource,
  ukComputerMisuseAct: {
    title: "Computer Misuse Act 1990 (UK legislation)",
    publisher: "The National Archives, legislation.gov.uk",
    url: "https://www.legislation.gov.uk/ukpga/1990/18/contents",
    kind: "standard",
  } satisfies Resource,
  cisaCvd: {
    title: "Coordinated vulnerability disclosure process",
    publisher: "Cybersecurity and Infrastructure Security Agency",
    url: "https://www.cisa.gov/coordinated-vulnerability-disclosure-process",
    kind: "standard",
  } satisfies Resource,
  effCoders: {
    title: "EFF resources for coders and security researchers",
    publisher: "Electronic Frontier Foundation",
    url: "https://www.eff.org/issues/coders",
    kind: "reference",
  } satisfies Resource,
} as const;
