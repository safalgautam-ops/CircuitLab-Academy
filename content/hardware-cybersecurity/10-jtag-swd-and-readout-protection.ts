import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const jtagSwdAndReadoutProtection: LessonContent = {
  slug: "jtag-swd-and-readout-protection",
  title: "JTAG, SWD and read-out protection",
  summary: "How debug access is locked in production, what unlocking costs, and why the difference between an open port and a protected one is a design decision.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Describe the common read-out protection states and what a probe sees in each.",
    "Explain why unlocking a protected device may erase it.",
    "Explain how glitching and encryption change the economics of an attack.",
  ],
  prerequisites: ["swd-on-arm-cortex-m", "reading-firmware-over-debug"],
  blocks: [
    { type: "heading", text: "The most direct door into a chip" },
    {
      type: "key-terms",
      terms: [
        { term: "Read-out protection", meaning: "A device setting that blocks debug access to firmware and keys." },
        { term: "Mass erase", meaning: "Erasing the whole device, often triggered when protection is removed." },
        { term: "Debug authentication", meaning: "A challenge-response step before a debug port grants access." },
        { term: "One-time programmable (OTP)", meaning: "Memory that can be written once and not changed, often used for security settings." },
        { term: "Glitch", meaning: "A deliberate disturbance to power, clock or voltage that can make a chip skip a check." },
        { term: "Secure boot", meaning: "A boot process that verifies each stage's signature before running it." },
      ],
    },
    {
      type: "paragraph",
      text: "JTAG and SWD give a debugger the ability to halt the core, read memory and change the boot flow. That is exactly what a developer needs and exactly what an attacker wants. Production devices therefore have to choose a protection level: no protection, protection that blocks memory access, protection that erases the device when debug is enabled, or authenticated debug that requires a signed challenge. The choice shows up in the datasheet's security chapter and in the device's provisioning step, and it is one of the first things to record when evaluating a product.",
    },
    {
      type: "table",
      caption: "Protection states and what a probe sees",
      headers: ["State", "Probe connects", "Memory reads", "Consequence"],
      rows: [
        ["Open", "Yes", "Allowed", "Full debug and dump"],
        ["Read-out protected", "Yes", "Blocked or zeros", "Firmware and keys hidden"],
        ["Protected with mass erase", "Reload protection", "Erases the device", "Unlock destroys the firmware"],
        ["Authenticated debug", "Yes, after challenge", "Allowed to authorised users", "Support and failure analysis keep access"],
        ["Debug fused off", "No", "None", "Recovery needs another path"],
      ],
    },
    {
      type: "paragraph",
      text: "Read-out protection is not encryption. In many implementations the flash is still physically readable through other means, and the protection is enforced by the debug logic. That is usually enough against a casual attacker and can be defeated by a determined one with laboratory equipment. Encrypting the firmware, storing keys in a protected subsystem and enabling secure boot changes the economics: even a successful dump yields ciphertext, and a modified image will not boot.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Unlocking may erase the device",
      text: "On many parts, disabling read-out protection triggers a mass erase. That is a safety feature: it prevents an attacker from unlocking a device and reading its secrets. It also means an attempt to unlock can destroy the only copy of the firmware. Know the side effect before you try, and work on a device you can afford to lose.",
    },
    { type: "heading", text: "Bypasses and their limits" },
    {
      type: "paragraph",
      text: "Protection is enforced by code running on the chip, and code can be disturbed. Voltage or clock glitches can cause a comparison to be skipped, a branch to be taken incorrectly or a protection check to be bypassed. These are real attacks, but they need timing, equipment and patience, and they are usually demonstrated on development boards in a lab. The defensive response is not to assume the check is perfect but to add layers: redundant checks, a secure boot chain, protected key storage and detectors for abnormal operating conditions.",
    },
    {
      type: "paragraph",
      text: "The economics matter. A protection that costs an attacker thousands of pounds and days of work is effective against a hobbyist and irrelevant against a well-funded adversary. The threat model says which one matters. A consumer gadget protecting a firmware licence is different from a payment terminal protecting keys, and the protection should match the asset rather than the cheapest option that passes a checklist.",
    },
    {
      type: "reasoning",
      title: "Choosing a protection level",
      points: [
        { claim: "Identify what the debug port can reach.", explanation: "Firmware, keys, user data and control are different assets with different values." },
        { claim: "Estimate the attacker's access and budget.", explanation: "Remote, brief physical and persistent physical access imply different protections." },
        { claim: "Compare the cost of protection with the loss it prevents.", explanation: "Include support and failure-analysis needs, because a locked device is harder to repair." },
      ],
    },
    {
      type: "worked-example",
      title: "Dumping 1 MB over a protected versus open port",
      problem: "A 1 MB flash region takes about 92 SWD clocks per word to read. At 1 MHz, how long would an open port take, and what changes if read-out protection returns zeros for every word?",
      steps: [
        "1 MB = 1048576 bytes = 262144 words.",
        "262144 x 92 = 24117248 clocks.",
        "At 1 MHz, that is 24.1 seconds for an open port.",
        "With read-out protection, the same read returns zeros, so the time is similar but the result contains no firmware.",
      ],
      answer: "About 24 seconds for a real dump, and about the same time for a useless one. The protection does not slow the attack; it removes the information, which is why it is effective.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Protection is a lifecycle decision",
      text: "A development board needs an open port; a shipped product usually does not. The provisioning step that locks the device must be tested, logged and reversible only through an authorised recovery path. A lock that is applied inconsistently across a production run leaves a subset of devices exposed.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Debug ports give control, so production devices must choose a protection level.",
        "Read-out protection blocks access but is not the same as encryption.",
        "Unlocking may erase the device, so know the side effect before trying.",
        "Glitch bypasses are real, which is why protections should be layered.",
      ],
    },
  ],
  resources: [ref.rp2350Datasheet, ref.armDebug, ref.psaCertified],
  assessment: {
    title: "Checkpoint: debug protection",
    passingPercent: 67,
    questions: [
      {
        id: "state",
        type: "single-choice",
        prompt: "A probe connects and identifies the core, but memory reads return zeros. What is the likely state?",
        options: [
          { id: "a", text: "Read-out protection is enabled" },
          { id: "b", text: "The debug port is fused off" },
          { id: "c", text: "The device has no firmware" },
        ],
        correctOptionId: "a",
        explanation: "A visible target with blocked memory reads is the signature of read-out protection.",
      },
      {
        id: "time",
        type: "numeric",
        prompt: "A 512 kB region is read at 92 clocks per word and 1 MHz. How many seconds does it take?",
        unit: "s",
        answer: 12.06,
        relativeTolerance: 0.03,
        explanation: "131072 words x 92 = 12058624 clocks at 1 MHz, about 12.1 s.",
      },
      {
        id: "erase",
        type: "single-choice",
        prompt: "Why do some devices erase when read-out protection is removed?",
        options: [
          { id: "a", text: "To stop an attacker unlocking the device and reading its secrets" },
          { id: "b", text: "To make the chip run faster" },
          { id: "c", text: "To update the firmware automatically" },
        ],
        correctOptionId: "a",
        explanation: "The erase is a safety feature that makes the unlock useless for extracting secrets.",
      },
      {
        id: "defence",
        type: "single-choice",
        prompt: "Why is encryption of firmware stronger than read-out protection alone?",
        options: [
          { id: "a", text: "Even a successful physical read yields ciphertext" },
          { id: "b", text: "It makes the debug port faster" },
          { id: "c", text: "It removes the need for a bootloader" },
        ],
        correctOptionId: "a",
        explanation: "Encryption protects the data itself, independent of the debug logic.",
      },
    ],
  },
};
