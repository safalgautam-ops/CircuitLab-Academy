import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const patchingAndReflashing: LessonContent = {
  slug: "patching-and-reflashing",
  title: "Patching and reflashing",
  summary: "Editing an image, writing it back, and keeping a way home if the device stops booting.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Prepare a recovery path before the first write.",
    "Explain what a signature check does to a patched image.",
  ],
  prerequisites: ["finding-secrets-in-firmware"],
  blocks: [
    { type: "heading", text: "Know the way back" },
    {
      type: "key-terms",
      terms: [
        { term: "Patch", meaning: "A deliberate change to an image, such as skipping a check or changing a string." },
        { term: "Reflash", meaning: "Writing an image back into the device's flash." },
        { term: "Signature check", meaning: "Verification that an image was signed by the trusted builder, which a patch will fail." },
        { term: "Brick", meaning: "A device left unable to boot, often by a failed or interrupted write." },
        { term: "Recovery image", meaning: "The known-good image and the procedure that restores the device." },
        { term: "Version pin", meaning: "Holding a device on one known firmware version so a test stays comparable." },
      ],
    },
    {
      type: "paragraph",
      text: "Before writing anything, download or build the recovery image and confirm you can load it. A device with no recovery path ends the test and possibly the device. A patch usually invalidates a signature, so a device with secure boot will reject it; on such a device the patch is only useful for analysis, not for running. Where a checksum is the only integrity check, the patch needs the checksum recomputed, which is exactly why a checksum is not a security control.",
    },
    {
      type: "reasoning",
      title: "Two integrity checks, two outcomes",
      points: [
        { claim: "A checksum can be recomputed by anyone.", explanation: "It detects accidental corruption and nothing more." },
        { claim: "A signature cannot be recomputed without the key.", explanation: "So a patched image fails, and the device's own boot chain is the control that matters." },
      ],
    },
    {
      type: "worked-example",
      title: "The patch that would not boot",
      problem:
        "A patched image passes a checksum check after the value is recomputed, but the device rejects it and stays in recovery. What is the likely reason, and what does that tell you about the design?",
      steps: [
        "Recomputing the checksum made the image internally consistent, so the remaining check is a signature.",
        "A signature over the image fails when any byte changes, because the key is not available to the tester.",
      ],
      answer:
        "The boot chain verifies a signature. That is the control working, and a patch is only useful here for offline analysis.",
    },
  ],
  resources: [ref.openocd, ref.jedec],
  assessment: {
    title: "Checkpoint: patching",
    passingPercent: 67,
    questions: [
      {
        id: "recovery",
        type: "single-choice",
        prompt: "Why download the recovery image before the first write?",
        options: [
          { id: "a", text: "After a failed write it may be too late to fetch it" },
          { id: "b", text: "The device needs it to power on" },
          { id: "c", text: "It contains the signing key" },
        ],
        correctOptionId: "a",
        explanation: "The way back has to exist before it is needed.",
      },
      {
        id: "signature",
        type: "single-choice",
        prompt: "Why does a patched image fail secure boot?",
        options: [
          { id: "a", text: "The signature no longer matches the changed bytes" },
          { id: "b", text: "The image is now too large" },
          { id: "c", text: "The checksum was recomputed" },
        ],
        correctOptionId: "a",
        explanation: "A signature covers the exact bytes of the image.",
      },
    ],
  },
};
