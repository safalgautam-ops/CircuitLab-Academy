import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const signedAndEncryptedUpdates: LessonContent = {
  slug: "signed-and-encrypted-updates",
  title: "Signed and encrypted firmware updates",
  summary: "What a signature proves, what encryption hides, and why the two solve different problems in an update path that has to survive an attacker, a power cut and a rollback attempt.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Distinguish signing from encryption and say what each protects.",
    "Describe how update keys should be stored and used.",
    "Explain the failure cases an update path must handle.",
  ],
  prerequisites: ["secure-boot-and-chains-of-trust"],
  blocks: [
    { type: "heading", text: "Two different jobs" },
    {
      type: "key-terms",
      terms: [
        { term: "Signing", meaning: "Producing a signature over an image with a private key, checked with a public key." },
        { term: "Encryption", meaning: "Transforming an image so only someone with the key can read it." },
        { term: "Authenticated encryption", meaning: "Encryption that also detects modification, so ciphertext cannot be altered undetected." },
        { term: "Key management", meaning: "How keys are generated, stored, used, rotated and revoked." },
        { term: "Transport security", meaning: "Protecting data while it travels, for example with TLS." },
        { term: "Rollback protection", meaning: "Refusing to install an older image than the one already running." },
        { term: "A/B update", meaning: "Writing a new image to the inactive slot while the working image keeps running." },
      ],
    },
    {
      type: "paragraph",
      text: "Signing and encryption are often mentioned together, but they answer different questions. A signature answers \"who made this and has it changed?\" and can be checked by anyone with the public key. Encryption answers \"who can read this?\" and does nothing by itself to stop an attacker from replacing the ciphertext with a different valid-looking blob. An update path needs integrity and authenticity first, and confidentiality only if the firmware itself is secret.",
    },
    {
      type: "table",
      caption: "What each mechanism gives you",
      headers: ["Mechanism", "Protects", "Does not protect"],
      rows: [
        ["Signature over the image", "Authenticity and integrity", "Confidentiality"],
        ["Encryption without authentication", "Confidentiality", "Integrity; the ciphertext can be altered"],
        ["Authenticated encryption", "Confidentiality and integrity", "Availability, rollback, key compromise"],
        ["TLS in transit", "The transfer between server and device", "The image once it is stored"],
        ["Anti-rollback counter", "Downgrade to older images", "A new malicious image with a valid signature"],
        ["A/B slots", "Power loss during an update", "A correctly signed malicious image"],
      ],
    },
    {
      type: "paragraph",
      text: "The order of operations matters. Verify the signature over the exact bytes that will be run, then decrypt if the image is encrypted, then write it, then verify the written copy before marking it bootable. Verifying a decrypted image but running the encrypted one, or checking a hash of the header only, are common mistakes that leave the actual code unprotected. Authenticated encryption avoids the trap by tying the ciphertext to its tag, so any change is detected before decryption is trusted.",
    },
    {
      type: "callout",
      tone: "security",
      title: "The server is not the trust anchor",
      text: "A device must not trust an update because it came from the vendor's server. Servers are compromised, DNS is redirected and networks are hostile. The device's own signature check is the control; TLS protects the connection, not the image's origin.",
    },
    { type: "heading", text: "Keys and lifecycle" },
    {
      type: "paragraph",
      text: "The private signing key is the most valuable secret in the system. It should be generated and used in a hardware security module or an offline signing machine, never on a developer laptop or a build agent with broad access. The device stores only the public key or its hash, in protected memory. A key that signs both development and production images, or one that is shared across products, turns a single compromise into a fleet-wide problem.",
    },
    {
      type: "paragraph",
      text: "Keys need a lifecycle. A root key signs intermediate keys, and the device trusts the root. An intermediate key can be rotated when it is compromised or when its validity period ends, without replacing every device's stored root. Revocation is harder on embedded devices than on servers, because many devices are offline; the design has to decide how a revoked key is distrusted, for example through short-lived intermediates and a version number in the signed metadata.",
    },
    {
      type: "paragraph",
      text: "The update must also survive interruption and resist downgrade. An A/B layout keeps the working image intact while the new one is written, and a boot flag switches only after the new image passes verification. A monotonic counter or a version check refuses older images. Both mechanisms need protected storage; if the counter can be rolled back with the image, the attacker can simply restore the old state.",
    },
    {
      type: "reasoning",
      title: "Reviewing an update path",
      points: [
        { claim: "Follow the bytes from server to execution.", explanation: "Every step must preserve integrity, and the signature must cover what actually runs." },
        { claim: "Ask where the private key lives and who can use it.", explanation: "A key on a general-purpose build machine is a single point of failure." },
        { claim: "Ask what happens on interruption, downgrade and failure.", explanation: "These are the cases an attacker will try and a power cut will cause." },
      ],
    },
    {
      type: "worked-example",
      title: "Signature size on a small update",
      problem: "A 256 kB update image is signed with RSA-2048 (256-byte signature) or ECDSA P-256 (about 64 bytes in raw form, 70 to 72 in DER). What fraction of the image does each signature add?",
      steps: [
        "256 kB = 262144 bytes.",
        "RSA-2048: 256 / 262144 = 0.098 percent.",
        "ECDSA raw: 64 / 262144 = 0.024 percent.",
        "ECDSA DER: about 72 / 262144 = 0.027 percent.",
      ],
      answer: "Under 0.1 percent either way. ECDSA is much smaller, but both are negligible beside the image, so the choice should be driven by verification cost, key management and library support rather than size.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Encryption is not a substitute for signing",
      text: "Encrypting an image without authenticating it can leave the device accepting a modified ciphertext, and it can create a false sense of protection. Sign first, then encrypt if confidentiality is needed, and verify before you trust the plaintext.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Signing gives authenticity and integrity; encryption gives confidentiality.",
        "Verify the bytes that will actually run, before running them.",
        "Keep the signing key in a protected system and plan for rotation and revocation.",
        "A/B slots, verification before switching and anti-rollback handle interruption and downgrade.",
      ],
    },
  ],
  resources: [ref.nistFirmware, ref.psaCertified, ref.andersonSecurity],
  assessment: {
    title: "Checkpoint: signed updates",
    passingPercent: 67,
    questions: [
      {
        id: "sign",
        type: "single-choice",
        prompt: "What does a signature over a firmware image prove?",
        options: [
          { id: "a", text: "The image came from the holder of the private key and has not changed" },
          { id: "b", text: "The image cannot be read by anyone" },
          { id: "c", text: "The image will boot faster" },
        ],
        correctOptionId: "a",
        explanation: "A signature provides authenticity and integrity, not confidentiality.",
      },
      {
        id: "order",
        type: "single-choice",
        prompt: "Why verify before running an image?",
        options: [
          { id: "a", text: "Running unverified code gives an attacker control before any check happens" },
          { id: "b", text: "Verification is faster after boot" },
          { id: "c", text: "The signature is only valid while the CPU is idle" },
        ],
        correctOptionId: "a",
        explanation: "Verification must gate execution; a check after the fact is too late.",
      },
      {
        id: "size",
        type: "numeric",
        prompt: "A 256-byte signature is added to a 128 kB image. What percentage is the signature? Give your answer to three decimal places.",
        unit: "%",
        answer: 0.195,
        relativeTolerance: 0.03,
        explanation: "256 / 131072 = 0.001953, or 0.195 percent.",
      },
      {
        id: "server",
        type: "single-choice",
        prompt: "Why is \"it came from our server\" not a sufficient check?",
        options: [
          { id: "a", text: "Servers can be compromised or impersonated; the device must verify the signature itself" },
          { id: "b", text: "Servers cannot store firmware" },
          { id: "c", text: "TLS is always broken" },
        ],
        correctOptionId: "a",
        explanation: "The device's own signature verification is the control that survives a compromised server.",
      },
    ],
  },
};
