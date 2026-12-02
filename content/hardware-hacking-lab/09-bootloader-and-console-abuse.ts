import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const bootloaderAndConsoleAbuse: LessonContent = {
  slug: "bootloader-and-console-abuse",
  title: "Bootloader and console abuse",
  summary: "Recovery modes, console shells and the checks a device skips when it is trying to be helpful.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Explain why a recovery path is often weaker than the application.",
    "Recognise the checks a console or bootloader must still make.",
  ],
  prerequisites: ["bootloader-weaknesses"],
  blocks: [
    { type: "heading", text: "The path built to say yes" },
    {
      type: "key-terms",
      terms: [
        { term: "Bootloader", meaning: "The small program that runs first and decides what application to start or accept." },
        { term: "Recovery mode", meaning: "A boot path that accepts a new image when the normal one will not run." },
        { term: "Console shell", meaning: "A command interface on a serial port that can read or change device settings." },
        { term: "Password hash", meaning: "A stored digest of a password, which should never be the password itself." },
        { term: "Secure boot", meaning: "A chain in which each stage verifies the signature of the next before running it." },
        { term: "eFuse", meaning: "A one-time programmable bit inside the chip, often used to lock a boot mode or a key." },
      ],
    },
    {
      type: "paragraph",
      text: "A recovery mode exists to make a device fixable, and that purpose pushes it toward accepting an image with fewer questions. The application may require a signature while the recovery path accepts anything with the right header. A console may offer a shell with debug commands left enabled from development. The test is not whether the interface exists but which checks it still makes: signature, version, authentication and transport. A bootloader that checks a signature but not a version still allows a downgrade to a known-vulnerable image.",
    },
    {
      type: "reasoning",
      title: "The fixable-versus-safe trade",
      points: [
        { claim: "Recovery widens the attack surface by design.", explanation: "It must accept input when the device is otherwise unusable." },
        { claim: "A missing version check is a missing defence.", explanation: "An old signed image is still signed, so anti-rollback needs its own rule and storage." },
      ],
    },
    {
      type: "worked-example",
      title: "The signed but old image",
      problem:
        "A bootloader rejects an unsigned image but accepts a signed image with version 1.0 while the device runs 2.4. What can an attacker do, and what control is missing?",
      steps: [
        "The signature proves the image came from the vendor, not that it is current.",
        "Without an anti-rollback counter in one-time storage, version 1.0 is accepted and its known flaws return.",
      ],
      answer:
        "The attacker can install the old signed image. The missing control is an anti-rollback counter checked before the image runs.",
    },
  ],
  resources: [ref.hardwareHackingBook, ref.openocd],
  assessment: {
    title: "Checkpoint: bootloader and console",
    passingPercent: 67,
    questions: [
      {
        id: "recovery",
        type: "single-choice",
        prompt: "Why is a recovery mode often weaker than the application?",
        options: [
          { id: "a", text: "It exists to accept an image when the device is otherwise unusable, so it checks less" },
          { id: "b", text: "It runs from RAM and has no code" },
          { id: "c", text: "It cannot access flash" },
        ],
        correctOptionId: "a",
        explanation: "Its purpose is recoverability, which pulls against strict checks.",
      },
      {
        id: "rollback",
        type: "single-choice",
        prompt: "Why does a signature not stop a downgrade?",
        options: [
          { id: "a", text: "The old image is still validly signed, so only a version check can refuse it" },
          { id: "b", text: "Signatures expire after a year" },
          { id: "c", text: "Downgrades are not attacks" },
        ],
        correctOptionId: "a",
        explanation: "Signature proves origin; anti-rollback proves freshness.",
      },
    ],
  },
};
