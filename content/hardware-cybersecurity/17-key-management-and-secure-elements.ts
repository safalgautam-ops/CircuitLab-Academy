import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const keyManagementAndSecureElements: LessonContent = {
  slug: "key-management-and-secure-elements",
  title: "Key management and secure elements",
  summary: "How keys are created, stored, used and retired on a device: provisioning, key hierarchies, secure elements, TrustZone-M and MPU isolation, and rotation and revocation.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain why a key hierarchy limits the damage from one leaked key.",
    "Describe how a device receives its first key during provisioning.",
    "Compare storing keys in software, a secure element and a TrustZone-M partition.",
    "Plan rotation and revocation for a long-lived device.",
  ],
  prerequisites: ["secure-boot-and-chains-of-trust", "signed-and-encrypted-updates"],
  blocks: [
    { type: "heading", text: "The key is the secret the whole design protects" },
    {
      type: "key-terms",
      terms: [
        { term: "Key", meaning: "A secret value that a cryptographic algorithm uses to encrypt, decrypt, sign or verify." },
        { term: "Provisioning", meaning: "The step that puts the first key material into a device, usually at the factory." },
        { term: "Key hierarchy", meaning: "A small set of long-lived keys that protect many shorter-lived keys." },
        { term: "Secure element", meaning: "A separate chip that stores keys and performs crypto, so the main processor never sees the secret." },
        { term: "TrustZone-M", meaning: "An ARM feature that splits a Cortex-M into a secure and a non-secure world." },
        { term: "MPU", meaning: "Memory Protection Unit: hardware that restricts which code can read or write each memory region." },
        { term: "Key wrapping", meaning: "Encrypting one key with another so it can be stored or moved safely." },
        { term: "Revocation", meaning: "Declaring a key or certificate no longer valid before its natural expiry." },
      ],
    },
    {
      type: "paragraph",
      text: "Every protection in the previous lessons rests on a key. Secure boot checks a signature, but the public key it checks against must have arrived honestly. Encrypted updates protect confidentiality, but the decryption key must stay secret. If an attacker obtains the key, the cryptography stops helping. Key management is the discipline of keeping that from happening across the whole life of a device.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Never put a production key in firmware",
      text: "A key compiled into the image, stored in a header file or printed in a log is not a secret. Anyone who reads the flash, the source or the build artefacts holds it. The firmware should contain only public keys and references to where the real secret lives.",
    },
    { type: "heading", text: "Why one key is not enough" },
    {
      type: "paragraph",
      text: "A single master key that protects everything is easy to reason about and dangerous to lose. If it leaks, every device, every past message and every future update fall together. A key hierarchy splits that risk: a small number of long-lived root keys protect intermediate keys, which in turn protect the keys used day to day.",
    },
    {
      type: "table",
      caption: "A three-level key hierarchy for a small connected device",
      headers: ["Level", "Lifetime", "Stored where", "Protects"],
      rows: [
        ["Root key", "Life of the product line", "Secure element or OTP, never leaves", "Device keys"],
        ["Device key", "Life of one device", "Wrapped by the root key", "Session and update keys"],
        ["Session key", "One connection or update", "RAM only", "The data of that session"],
      ],
    },
    {
      type: "reasoning",
      title: "Why the hierarchy helps",
      points: [
        { claim: "A leak at a low level stays small.", explanation: "A stolen session key exposes one connection, not the whole product line." },
        { claim: "Root keys rarely move.", explanation: "Because they only wrap other keys, they never travel over a network or sit in RAM for long." },
        { claim: "Rotation gets cheaper.", explanation: "Replacing a session key costs one handshake; replacing a root key costs a factory visit." },
      ],
    },
    {
      type: "worked-example",
      title: "Counting keys for a fleet of one thousand devices",
      problem: "A product line has one root key, one unique device key per device, and an average of ten session keys created per device per day over a five-year life. How many keys does the whole fleet create, and how many long-lived keys must be protected at the highest level?",
      steps: [
        "Long-lived keys: 1 root key plus 1000 device keys = 1001 keys that need the strongest protection.",
        "Session keys per device: 10 per day x 365 days x 5 years = 18250.",
        "Session keys across the fleet: 18250 x 1000 = 18,250,000.",
        "Total keys created: 1001 + 18,250,000 = 18,251,001.",
        "Only 1001 of those need to survive for years; the rest are created and destroyed within hours.",
      ],
      answer: "About 18.25 million keys in total, of which only 1001 are long-lived. The hierarchy keeps the expensive protection for the 1001 and lets the rest be cheap.",
    },
    { type: "heading", text: "Provisioning: the first key" },
    {
      type: "paragraph",
      text: "Provisioning is the moment a device receives its identity. It happens before the device reaches a customer, usually on a programming line or in a secure facility. The goal is to give each device a unique key and a record of which key it holds, without letting that key escape into logs, build servers or the firmware image.",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "Generate the key inside the device or inside a hardware security module, never in a spreadsheet or a build script.",
        "Inject it over a trusted channel such as a debug port that is disabled afterwards, or a secure manufacturing interface.",
        "Record only a public key, a serial number and a certificate in the factory database. Store the private key nowhere outside the device.",
        "Write a hash or certificate of the root public key into one-time programmable memory so the device can verify its own provisioning.",
        "Test the provisioning path on a sample of devices before the production run, including a check that the key cannot be read back.",
      ],
    },
    {
      type: "callout",
      tone: "application",
      title: "Attestation",
      text: "A provisioned device can prove its identity to a server by signing a challenge with its device key. The server checks the signature against the public key recorded at the factory. This is how a device earns the right to receive updates or join a network.",
    },
    { type: "heading", text: "Where the key lives" },
    {
      type: "paragraph",
      text: "The storage choice decides how hard extraction is. Software storage is cheapest and weakest. A secure element moves the secret off the main processor. TrustZone-M and an MPU keep the secret on the same chip but restrict which code can touch it.",
    },
    {
      type: "table",
      caption: "Key storage options compared",
      headers: ["Option", "Extraction difficulty", "Cost", "Notes"],
      rows: [
        ["Flash or RAM in software", "Low", "None", "Readable by any code that runs; avoid for production keys"],
        ["Secure element (ATECC608, TPM)", "High", "Extra chip and board space", "Keys never leave the chip; crypto happens inside"],
        ["TrustZone-M secure partition", "Medium to high", "No extra hardware", "Requires careful partitioning and a secure bootloader"],
        ["MPU-protected region", "Low to medium", "No extra hardware", "Slows an attacker down but does not stop a determined one"],
      ],
    },
    {
      type: "paragraph",
      text: "A secure element is a small, tamper-resistant chip whose only job is to hold keys and run crypto. The main processor sends it commands such as sign this hash or decrypt this blob, and receives the result. The secret never appears in the main processor's memory, which removes a large class of extraction attacks. Devices such as the Microchip ATECC608 and a TPM follow this model, and many also include a true random number generator and monotonic counters for anti-replay.",
    },
    {
      type: "paragraph",
      text: "TrustZone-M does the same job with hardware already on the chip. The Cortex-M is split into a secure world and a non-secure world. Secure keys and crypto code live in the secure world, and the non-secure application reaches them only through a small, reviewed interface. The MPU adds finer control inside each world by marking memory regions as read-only, execute-only or no-access, so a bug in one module cannot read another module's keys.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Isolation is a policy, not a wall",
      text: "TrustZone-M and an MPU raise the cost of extraction, but a flaw in the secure interface, a confused deputy that calls a secure function on an attacker's behalf, or a debug port left open can still leak a key. Treat them as layers, test the boundary, and keep the most valuable keys in a secure element when the budget allows.",
    },
    { type: "heading", text: "Rotation and revocation" },
    {
      type: "paragraph",
      text: "Keys do not last forever. A key may be suspected of leaking, a certificate expires, or a cryptographic algorithm becomes weak. Rotation replaces a key with a new one. Revocation declares an old key or certificate invalid before its expiry. Both need a plan designed before the product ships, not after an incident.",
    },
    {
      type: "list",
      style: "numbered",
      items: [
        "Designate which keys can rotate automatically and which need a human or a factory step.",
        "Give every device a way to receive and verify a new key, wrapped by the previous one or signed by the root.",
        "Keep old public keys around long enough to verify in-flight updates and historical data.",
        "Provide a revocation list or a minimum acceptable key version that a device checks on boot and before accepting an update.",
        "Record rotation events in a log the device can send to a server, so a fleet can be audited.",
      ],
    },
    {
      type: "reasoning",
      title: "Planning a rotation",
      points: [
        { claim: "Rotate the cheap keys often.", explanation: "Session keys rotate per connection at no cost to the fleet." },
        { claim: "Rotate device keys on a schedule and on suspicion.", explanation: "A per-device key leak should not force a product-line recall." },
        { claim: "Keep root keys as stable as possible.", explanation: "Changing them requires re-provisioning or a secure update path that must itself be trusted." },
      ],
    },
    {
      type: "worked-example",
      title: "Estimating a rotation window",
      problem: "A fleet of 50,000 devices must rotate device keys within 30 days, and each device can be reached once per day on average. How many devices must rotate per day, and what happens if 10 percent are offline for the whole window?",
      steps: [
        "Devices per day = 50,000 / 30 = 1667 devices per day.",
        "Offline devices = 50,000 x 0.10 = 5000 devices.",
        "Those 5000 must rotate in a follow-up window or be flagged for service.",
        "The plan needs a fallback: a longer retry window and an alert for devices that miss it.",
      ],
      answer: "About 1667 rotations per day, with 5000 devices needing a follow-up. The plan must include retries and alerts, not just the happy path.",
    },
    {
      type: "callout",
      tone: "history",
      title: "Standards and the real world",
      text: "NIST SP 800-57 sets out key management lifecycles, and PSA Certified and IEC 62443 ask how a product protects its keys. The standard describes the goal; the device's provisioning line, secure element choice and update server decide whether the goal is met.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A key hierarchy limits the blast radius of a leak and makes rotation cheaper.",
        "Provisioning must create and record keys without letting them escape into firmware or logs.",
        "Secure elements keep keys off the main processor; TrustZone-M and the MPU add isolation on the same chip.",
        "Rotation and revocation need a designed plan, retries and an audit trail before the product ships.",
      ],
    },
  ],
  resources: [ref.andersonSecurity, ref.psaCertified, ref.nistFirmware],
  assessment: {
    title: "Checkpoint: key management",
    passingPercent: 67,
    questions: [
      {
        id: "hierarchy",
        type: "single-choice",
        prompt: "Why does a key hierarchy improve security?",
        options: [
          { id: "a", text: "It limits the damage from one leaked key to a smaller scope" },
          { id: "b", text: "It makes every key the same size" },
          { id: "c", text: "It removes the need for a root key" },
        ],
        correctOptionId: "a",
        explanation: "A stolen session key exposes one connection, not the whole product line.",
      },
      {
        id: "provisioning",
        type: "single-choice",
        prompt: "Which practice is correct when provisioning a device key?",
        options: [
          { id: "a", text: "Generate the key inside the device or a hardware security module and never store the private key elsewhere" },
          { id: "b", text: "Compile the key into the firmware image" },
          { id: "c", text: "Email the key to the factory line" },
        ],
        correctOptionId: "a",
        explanation: "A key in firmware or email is readable by anyone with access to that artefact.",
      },
      {
        id: "secure-element",
        type: "single-choice",
        prompt: "What is the main advantage of a secure element over storing a key in flash?",
        options: [
          { id: "a", text: "The key never leaves the secure element; crypto happens inside it" },
          { id: "b", text: "It is cheaper" },
          { id: "c", text: "It needs no power" },
        ],
        correctOptionId: "a",
        explanation: "Keeping the secret off the main processor removes a large class of extraction attacks.",
      },
      {
        id: "rotation",
        type: "numeric",
        prompt: "A fleet of 30,000 devices must rotate keys in 20 days. How many devices must rotate per day? Give your answer to the nearest whole number.",
        unit: "devices/day",
        answer: 1500,
        relativeTolerance: 0.01,
        explanation: "30,000 / 20 = 1500 devices per day.",
      },
    ],
  },
};
