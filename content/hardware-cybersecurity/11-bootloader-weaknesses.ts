import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const bootloaderWeaknesses: LessonContent = {
  slug: "bootloader-weaknesses",
  title: "Bootloader weaknesses",
  summary: "Why the code that accepts new firmware is a high-value target, how unsigned images and weak checks are exploited, and what a robust update path verifies.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain what a bootloader trusts and why that matters.",
    "Distinguish a checksum from a signature and describe what each prevents.",
    "Describe the properties of a robust firmware update path.",
  ],
  prerequisites: ["boot-sequence-and-bootloaders", "exposed-uart-consoles"],
  blocks: [
    { type: "heading", text: "The code that decides what runs" },
    {
      type: "key-terms",
      terms: [
        { term: "Bootloader", meaning: "Code that runs before the application and can replace or verify it." },
        { term: "Firmware image", meaning: "A file containing the application, its metadata and often a signature." },
        { term: "Checksum or CRC", meaning: "A short value that detects accidental corruption, not deliberate modification." },
        { term: "Signature", meaning: "A cryptographic value that proves an image came from the holder of a private key." },
        { term: "Rollback", meaning: "Installing an older image, often to reintroduce a known vulnerability." },
        { term: "Recovery mode", meaning: "A fallback path for restoring a device, which can itself be an attack path." },
        { term: "Anti-rollback", meaning: "A mechanism that refuses older images even if they are correctly signed." },
      ],
    },
    {
      type: "paragraph",
      text: "A bootloader is trusted by everything that follows. If it accepts an image without checking who made it, an attacker who can reach the update interface can run their own code. The interface may be a USB port, a UART, an SD card, a network service or a debug command. The bootloader is therefore one of the most security-critical pieces of firmware, and one of the most often left with development features enabled.",
    },
    {
      type: "table",
      caption: "What an update path can verify, and what each check stops",
      headers: ["Check", "Stops", "Does not stop"],
      rows: [
        ["Length and format", "Truncated or malformed images", "A well-formed malicious image"],
        ["Checksum or CRC", "Accidental corruption", "A deliberate modification"],
        ["Signature over the image", "Unauthorised images", "A valid old image, unless anti-rollback exists"],
        ["Version and anti-rollback", "Downgrade to a vulnerable version", "A new malicious image with a valid signature"],
        ["Encryption", "Reading the image in transit or at rest", "A correctly signed malicious image"],
        ["Signed manifest with metadata", "Mismatched version, device or component", "Compromise of the signing key"],
      ],
    },
    {
      type: "paragraph",
      text: "A checksum is not a signature. A CRC is designed to catch random errors, and an attacker can adjust the image so its CRC still matches. A signature requires the private key and cannot be forged by editing the image. Many real bootloader weaknesses come from treating a CRC as if it were authentication, or from verifying the signature over only part of the image while other parts are still writable.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Verify before you execute",
      text: "The order matters. A bootloader that copies an image into RAM and starts it before checking the signature has already given control away. Verification must happen before any code from the image runs, including any parser or decompressor that reads it.",
    },
    { type: "heading", text: "Recovery modes are part of the attack surface" },
    {
      type: "paragraph",
      text: "Recovery exists so a failed update does not brick a device. It is often simpler than the normal update path: a UART download mode, a button combination, or an unauthenticated service that accepts an image. An attacker will look for the simplest path, and a recovery mode that bypasses signature checks defeats the whole chain. The recovery path needs the same verification as the normal one, or a way to restore only a signed factory image.",
    },
    {
      type: "paragraph",
      text: "Rollback is a subtler problem. An old, correctly signed image may contain a vulnerability that has since been fixed. If the bootloader accepts any signed image, an attacker can reinstall the old version. Anti-rollback uses a monotonic counter, stored in one-time or protected memory, that the bootloader checks and advances. It must be designed carefully, because a counter that can be reset or a device that refuses every update after a mistake is worse than the problem it solves.",
    },
    {
      type: "paragraph",
      text: "The update channel also has to survive interruption. A power loss during a write must not leave a device that cannot boot. A/B partitions keep a working image while the other is updated, and a bootloader that falls back to the known-good image is more robust than one that writes over the only copy. The same design also limits the damage from a malicious image: the device can roll back to the last verified state.",
    },
    {
      type: "reasoning",
      title: "Checking an update design",
      points: [
        { claim: "Ask what the bootloader verifies and when.", explanation: "The signature must cover the whole image and be checked before execution." },
        { claim: "Ask what happens after a failed or interrupted update.", explanation: "A device must always be recoverable to a known-good image." },
        { claim: "Ask who can reach the update and recovery paths.", explanation: "Every path that can write firmware must enforce the same checks." },
      ],
    },
    {
      type: "worked-example",
      title: "The overhead of a signature",
      problem: "A 512 kB image is shipped with a CRC32 (4 bytes) or an RSA-2048 signature (256 bytes). What fraction of the image does each add, and what does each prove?",
      steps: [
        "512 kB = 524288 bytes.",
        "CRC overhead = 4 / 524288 = 0.00076 percent.",
        "Signature overhead = 256 / 524288 = 0.049 percent.",
        "The signature costs about 252 extra bytes and proves origin and integrity, while the CRC proves only that the file was not corrupted accidentally.",
      ],
      answer: "Both are tiny overheads. The signature is the one that stops a deliberate modification, which is why the extra 252 bytes are worth it.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Test the failure cases",
      text: "A bootloader is only as good as its behaviour when things go wrong. Test a truncated image, a corrupted image, an image with a valid signature but an old version, a power loss during the write, and a recovery-mode attempt. The happy path proves little.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A bootloader is trusted by all later code, so it must verify before it executes.",
        "A CRC detects accidents; a signature detects deliberate modification.",
        "Recovery modes must enforce the same checks as the normal update path.",
        "Anti-rollback and A/B partitions protect against downgrade and interrupted updates.",
      ],
    },
  ],
  resources: [ref.nistFirmware, ref.cwe(345, "Insufficient Verification of Data Authenticity"), ref.psaCertified],
  assessment: {
    title: "Checkpoint: bootloaders",
    passingPercent: 67,
    questions: [
      {
        id: "crc",
        type: "single-choice",
        prompt: "Why is a CRC not sufficient to authenticate firmware?",
        options: [
          { id: "a", text: "An attacker can modify the image and recompute the CRC" },
          { id: "b", text: "It is too large" },
          { id: "c", text: "It cannot detect corruption" },
        ],
        correctOptionId: "a",
        explanation: "A CRC has no secret, so anyone can produce a matching value for a modified image.",
      },
      {
        id: "overhead",
        type: "numeric",
        prompt: "A 256-byte signature is added to a 1 MB image. What percentage of the image is the signature? Give your answer to three decimal places.",
        unit: "%",
        answer: 0.024,
        relativeTolerance: 0.03,
        explanation: "256 / 1048576 = 0.000244, or 0.024 percent.",
      },
      {
        id: "rollback",
        type: "single-choice",
        prompt: "What does anti-rollback prevent?",
        options: [
          { id: "a", text: "Installing an older, vulnerable but correctly signed image" },
          { id: "b", text: "Installing any new image" },
          { id: "c", text: "Reading the image over UART" },
        ],
        correctOptionId: "a",
        explanation: "Anti-rollback rejects older versions even when their signatures are valid.",
      },
      {
        id: "recovery",
        type: "single-choice",
        prompt: "Why must a recovery mode be included in the threat model?",
        options: [
          { id: "a", text: "It can be a simpler update path that bypasses normal checks" },
          { id: "b", text: "It is always encrypted" },
          { id: "c", text: "It cannot write firmware" },
        ],
        correctOptionId: "a",
        explanation: "Recovery paths are often less protected and can be the easiest way to install an image.",
      },
    ],
  },
};
