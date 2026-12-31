import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const secureBootAndChainsOfTrust: LessonContent = {
  slug: "secure-boot-and-chains-of-trust",
  title: "Secure boot and chains of trust",
  summary: "How a device can prove to itself that the code it runs is the code its maker signed, from the first instruction in ROM to the application, and what happens when a link in the chain fails.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain what a root of trust is and why it must be immutable.",
    "Describe how each boot stage verifies the next.",
    "Explain what a device should do when verification fails.",
  ],
  prerequisites: ["bootloader-weaknesses", "defending-debug-interfaces"],
  blocks: [
    { type: "heading", text: "Trust has to start somewhere" },
    {
      type: "key-terms",
      terms: [
        { term: "Root of trust", meaning: "The first code and key material that a device trusts, which cannot be changed by an attacker." },
        { term: "Chain of trust", meaning: "A sequence in which each stage verifies the next before running it." },
        { term: "Boot ROM", meaning: "Code fixed in the chip at manufacture, often the root of trust." },
        { term: "Public key", meaning: "The key used to check a signature, safe to store in the device." },
        { term: "Secure boot", meaning: "A boot process that refuses to run code whose signature does not verify." },
        { term: "Measured boot", meaning: "A boot process that records what it loaded, so a remote party can judge it later." },
        { term: "Recovery image", meaning: "A signed factory image that can restore a device when verification fails." },
      ],
    },
    {
      type: "paragraph",
      text: "Every verification needs something already trusted. If the bootloader checks the application, what checks the bootloader? The answer is a root of trust: code and keys that cannot be modified, usually in ROM or in one-time programmable memory inside the chip. From that fixed point, each stage verifies the next before handing over control, forming a chain. If any stage is modified, its signature no longer matches and the chain stops.",
    },
    {
      type: "table",
      caption: "A typical chain on a microcontroller",
      headers: ["Stage", "Stored in", "Verifies", "Trusted because"],
      rows: [
        ["Boot ROM", "Mask ROM in the chip", "The first-stage bootloader", "Cannot be changed after manufacture"],
        ["First-stage bootloader", "Flash, protected region", "The application or second stage", "Signed by the vendor's key"],
        ["Application", "Flash", "Its own update images", "Signed and verified before running"],
        ["Update server", "Remote", "Nothing; it serves signed images", "The device verifies signatures, not the server"],
      ],
    },
    {
      type: "paragraph",
      text: "The keys matter as much as the code. The device stores public keys or their hashes, never the private signing key. The private key lives in a hardware security module or an offline signing system, and the certificate chain that links it to the device's stored root must be checked, including its validity period and its revocation status where the device can learn it. A chain that trusts any certificate signed by any key is not a chain at all.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Verification before execution, every time",
      text: "Each stage must verify the next completely before transferring control, including any header, metadata and configuration it will act on. A bootloader that parses an image before checking it has already exposed a parser to untrusted input, and a stage that verifies only the first block leaves the rest open to modification.",
    },
    { type: "heading", text: "When verification fails" },
    {
      type: "paragraph",
      text: "A device that fails verification must not simply continue. The safe response is to stop, indicate the failure in a way support can read, and offer a signed recovery path. Continuing with unverified code defeats the purpose, and silently bricking the device creates a support problem that leads to weaker workarounds. The failure behaviour should be designed and tested, not left to whatever the code happens to do.",
    },
    {
      type: "paragraph",
      text: "Secure boot and measured boot answer different questions. Secure boot decides whether code may run. Measured boot records hashes of what ran, so a remote service can decide whether to trust the device, which is useful when the device cannot make that judgement alone. Many products use both: secure boot enforces the policy locally, and measurements provide evidence to the network.",
    },
    {
      type: "paragraph",
      text: "A chain of trust is only as strong as its weakest link, and the links are often organisational. A signing key kept on a build server that anyone can reach, a debug port left open on the first-stage bootloader, or a recovery mode that skips verification all break the chain without touching the cryptography. The design review has to cover keys, processes and interfaces, not only the verification code.",
    },
    {
      type: "reasoning",
      title: "Checking a chain of trust",
      points: [
        { claim: "Start at the root and ask what makes it immutable.", explanation: "ROM or one-time programmable memory that no interface can rewrite." },
        { claim: "Follow each handover and ask what is verified.", explanation: "Every byte that will be executed or interpreted must be covered by a signature checked first." },
        { claim: "Ask what happens on failure.", explanation: "The device must stop, report and offer a signed recovery route." },
      ],
    },
    {
      type: "worked-example",
      title: "What a hash adds to an image",
      problem: "A 1 MB application is protected by a SHA-256 hash and a 256-byte RSA-2048 signature. What fraction of the image do the hash and signature add, and what does each provide?",
      steps: [
        "1 MB = 1048576 bytes.",
        "The SHA-256 hash is 32 bytes; the signature is 256 bytes.",
        "Combined overhead = 288 / 1048576 = 0.0275 percent.",
        "The hash detects any change; the signature proves the hash came from the holder of the private key.",
      ],
      answer: "About 0.03 percent of the image. The overhead is negligible, and the pair provides integrity plus authenticity, which a hash alone cannot.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Test the negative cases",
      text: "Boot a device with a modified application, an old signed image, a corrupted signature and a missing signature. A chain that only passes the happy path has not been shown to reject anything, and rejection is the property that matters.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A root of trust is the immutable starting point for every later check.",
        "Each boot stage verifies the next completely before running it.",
        "Failure must stop the boot and offer a signed recovery path.",
        "Keys, processes and interfaces can break a chain that the cryptography protects.",
      ],
    },
  ],
  resources: [ref.nistFirmware, ref.psaCertified, ref.andersonSecurity],
  assessment: {
    title: "Checkpoint: secure boot",
    passingPercent: 67,
    questions: [
      {
        id: "root",
        type: "single-choice",
        prompt: "What makes a root of trust trustworthy?",
        options: [
          { id: "a", text: "It cannot be changed by an attacker, for example because it is in ROM" },
          { id: "b", text: "It is the largest part of the firmware" },
          { id: "c", text: "It runs last" },
        ],
        correctOptionId: "a",
        explanation: "The root must be immutable, or an attacker could replace it and everything after it.",
      },
      {
        id: "overhead",
        type: "numeric",
        prompt: "A 32-byte hash and a 256-byte signature are added to a 512 kB image. What percentage of the image do they add? Give your answer to three decimal places.",
        unit: "%",
        answer: 0.055,
        relativeTolerance: 0.03,
        explanation: "288 / 524288 = 0.000549, or 0.055 percent.",
      },
      {
        id: "failure",
        type: "single-choice",
        prompt: "What should a device do when signature verification fails?",
        options: [
          { id: "a", text: "Stop the boot, report the failure and offer a signed recovery path" },
          { id: "b", text: "Run the image anyway but log a warning" },
          { id: "c", text: "Erase the bootloader" },
        ],
        correctOptionId: "a",
        explanation: "Continuing defeats secure boot; a signed recovery path keeps the device serviceable.",
      },
      {
        id: "measured",
        type: "single-choice",
        prompt: "What does measured boot provide that secure boot does not?",
        options: [
          { id: "a", text: "A record of what was loaded, for a remote party to judge" },
          { id: "b", text: "A faster boot" },
          { id: "c", text: "A larger flash size" },
        ],
        correctOptionId: "a",
        explanation: "Measurements are evidence, while secure boot is a local enforcement decision.",
      },
    ],
  },
};
