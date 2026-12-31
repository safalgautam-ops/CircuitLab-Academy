import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const findingSecretsInFirmware: LessonContent = {
  slug: "finding-secrets-in-firmware",
  title: "Finding secrets in firmware",
  summary: "How credentials, keys and tokens end up in firmware, how to search for them without drowning in false positives, and what to do when you find one.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain how secrets end up in a firmware image.",
    "Search an image for likely secrets and judge the results.",
    "Handle a discovered secret responsibly and describe the fix.",
  ],
  prerequisites: ["unpacking-firmware-images"],
  blocks: [
    { type: "heading", text: "Why secrets end up in flash" },
    {
      type: "key-terms",
      terms: [
        { term: "Hard-coded secret", meaning: "A key, password or token written directly into the firmware." },
        { term: "Entropy", meaning: "A measure of randomness; a real key looks random, a placeholder does not." },
        { term: "Certificate", meaning: "A signed public key that identifies a device or service." },
        { term: "Default credential", meaning: "A password or key that is the same on every device unless it is changed." },
        { term: "API token", meaning: "A secret string that grants access to a service." },
        { term: "False positive", meaning: "A string that looks like a secret but is not one." },
        { term: "Key rotation", meaning: "Replacing a secret so that a leaked copy stops working." },
      ],
    },
    {
      type: "paragraph",
      text: "Firmware is built by people under time pressure, and a secret that is convenient during development can end up in a release. A shared Wi-Fi password, a cloud API token, a signing key or a default login is easy to embed and hard to remove later. Some are meant to be public, such as a server's certificate or a vendor's public key; others are catastrophic if exposed. The first job is to tell the difference, because a search returns both.",
    },
    {
      type: "table",
      caption: "What a search can turn up",
      headers: ["Finding", "Usually sensitive?", "What to check"],
      rows: [
        ["Private key block", "Yes", "Is it a real key, and is it shared across devices?"],
        ["API token or password string", "Often", "Does it still work, and what does it grant?"],
        ["Public certificate", "No", "It is meant to be public; check what it authenticates"],
        ["Device serial or MAC", "Sometimes", "Is it unique, and does it enable impersonation?"],
        ["Default admin login", "Yes", "Is it changed at provisioning?"],
        ["URL with embedded credentials", "Yes", "Does the service still accept it?"],
        ["Compression or filesystem signature", "No", "Not a secret, just a format marker"],
      ],
    },
    {
      type: "paragraph",
      text: "A practical search starts broad and narrows. Strings with a minimum length, patterns for key blocks and tokens, and entropy analysis of candidate regions find most of what is there. Each hit then needs a judgement: a 32-character random-looking string near the word token is a strong candidate, while a string of repeated characters or a version number is not. Context, such as the surrounding function or the file it came from, is what turns a candidate into a finding.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not test a found credential against a live service",
      text: "Using a discovered key to access a vendor's service is outside the authorisation for examining your own device and may be a criminal offence. Report the finding to the owner, or test only against a service you control, and never use the credential to read other people's data.",
    },
    { type: "heading", text: "Judging and reporting" },
    {
      type: "paragraph",
      text: "The impact of a secret depends on what it unlocks and how widely it is shared. A unique device key that protects one device is serious but contained; a signing key shared across a product line can let an attacker install firmware on every unit. A token that grants read access to a public status page is minor; one that grants administrative access to a fleet is severe. The report should say which, with evidence, and avoid publishing the secret itself.",
    },
    {
      type: "paragraph",
      text: "The fix is rarely just removing the string. Secrets baked into a product need a way to be provisioned per device, stored where the firmware cannot read them back out, and rotated if they leak. A public key can stay in firmware; a private key should not. If a shared secret must exist, the design should assume it will be extracted and limit what it can do, for example by scoping a token to a single device or a single operation.",
    },
    {
      type: "equation",
      expression: "key strength in bits = log2(number of possible keys)",
      description: "The size of the search space for a key.",
      inWords: "The number of bits of security is the base-2 logarithm of how many possible keys there are.",
      variables: [
        { symbol: "number of possible keys", meaning: "The size of the key space", unit: "none" },
        { symbol: "bits", meaning: "Equivalent key strength", unit: "bits" },
      ],
    },
    {
      type: "paragraph",
      text: "Key strength explains why a short secret is worse than its length suggests. A 32-bit value has about four billion possibilities, which a fast attacker can enumerate; a 128-bit value does not. A password with 40 bits of entropy is weaker than a 128-bit random key even if it is longer, because the attacker guesses likely passwords first. When a finding is a password rather than a key, estimate its entropy from the character set and the pattern, not from its length alone.",
    },
    {
      type: "reasoning",
      title: "Turning a string into a finding",
      points: [
        { claim: "Check the context.", explanation: "The surrounding strings, file path or function tell you what the value is used for." },
        { claim: "Check whether it is unique.", explanation: "A value that appears on every device is shared, which usually makes the impact larger." },
        { claim: "Check whether it is live.", explanation: "An expired token is still a finding but a lower-severity one; do not test it against a third-party service." },
      ],
    },
    {
      type: "worked-example",
      title: "32-bit and 128-bit key spaces",
      problem: "An attacker can try 10^9 keys per second. How long does a 32-bit key space take to exhaust on average, and how does a 128-bit space compare?",
      steps: [
        "A 32-bit space has 2^32 = about 4.29 x 10^9 keys.",
        "On average, half the space is searched: 2.15 x 10^9 / 10^9 = 2.15 seconds.",
        "A 128-bit space has about 3.4 x 10^38 keys, so half is 1.7 x 10^38.",
        "At 10^9 per second, that is 1.7 x 10^29 seconds, or about 5.4 x 10^21 years.",
      ],
      answer: "A 32-bit key falls in seconds; a 128-bit key is beyond any practical search. A short hard-coded secret is therefore a finding even if it looks random.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Handle the secret like the secret it is",
      text: "Store extracted secrets encrypted, do not paste them into reports or chat, redact them from screenshots, and delete working copies when the report is done. A finding that leaks the key it describes has made the problem worse.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Secrets reach firmware through convenience, defaults and build mistakes.",
        "Search with strings, patterns and entropy, then judge each hit in context.",
        "Do not test a discovered credential against a live third-party service.",
        "Fix secrets with per-device provisioning, protected storage and rotation.",
      ],
    },
  ],
  resources: [ref.cwe(798, "Use of Hard-coded Credentials"), ref.binwalk, ref.andersonSecurity],
  assessment: {
    title: "Checkpoint: secrets in firmware",
    passingPercent: 67,
    questions: [
      {
        id: "hardcoded",
        type: "single-choice",
        prompt: "Why is a hard-coded private key in firmware a serious finding?",
        options: [
          { id: "a", text: "Anyone with the firmware can extract it and impersonate the device" },
          { id: "b", text: "It makes the firmware larger" },
          { id: "c", text: "It slows the boot process" },
        ],
        correctOptionId: "a",
        explanation: "A private key in readable firmware gives away the identity it protects.",
      },
      {
        id: "test",
        type: "single-choice",
        prompt: "You find an API token in a device you own. What should you do?",
        options: [
          { id: "a", text: "Report it to the owner and do not use it against their service" },
          { id: "b", text: "Use it to see how much access it grants" },
          { id: "c", text: "Publish it so the vendor fixes it faster" },
        ],
        correctOptionId: "a",
        explanation: "Testing a token against a third-party service exceeds the authorisation to examine the device.",
      },
      {
        id: "entropy",
        type: "single-choice",
        prompt: "Which finding is most likely a false positive?",
        options: [
          { id: "a", text: "A repeated placeholder string such as CHANGE_ME" },
          { id: "b", text: "A private key block with valid structure" },
          { id: "c", text: "A random 32-character token next to the word api_key" },
        ],
        correctOptionId: "a",
        explanation: "Placeholders look like secrets but are not used as credentials.",
      },
      {
        id: "bits",
        type: "numeric",
        prompt: "How many bits of key strength are in a 64-bit key?",
        unit: "bits",
        answer: 64,
        relativeTolerance: 0,
        explanation: "A 64-bit key space has 2^64 keys, so 64 bits of strength.",
      },
    ],
  },
};
