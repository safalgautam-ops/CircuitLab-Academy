import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const threatModellingAnEmbeddedDevice: LessonContent = {
  slug: "threat-modelling-an-embedded-device",
  title: "Threat modelling an embedded device",
  summary:
    "Turn a device description into a structured threat model: what it protects, where trust changes, which threats apply, and which controls are worth building first.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Draw a data flow for a small device and mark its trust boundaries.",
    "Apply the STRIDE categories at each boundary instead of listing attacks at random.",
    "Rank the findings and turn the top threats into security requirements that can be tested.",
  ],
  prerequisites: ["assets-attackers-and-access-levels"],
  blocks: [
    { type: "heading", text: "A model before a test" },
    {
      type: "key-terms",
      terms: [
        {
          term: "Threat model",
          meaning: "A short, structured description of what a system protects, what can go wrong, and what will be done about it.",
        },
        {
          term: "Data flow",
          meaning: "The path data takes through a device, including the processes, storage and external parties it touches.",
        },
        {
          term: "Trust boundary",
          meaning: "A place where data crosses between parts of the system that do not trust each other equally.",
        },
        {
          term: "STRIDE",
          meaning: "A checklist of six threat types: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege.",
        },
        {
          term: "Threat",
          meaning: "A way an attacker could cause harm, described in terms of the asset and the access required.",
        },
        {
          term: "Risk",
          meaning: "The combination of how likely a threat is and how much harm it would cause.",
        },
        {
          term: "Security requirement",
          meaning: "A statement of required behaviour that can be designed, implemented and tested.",
        },
      ],
    },
    {
      type: "paragraph",
      text: "A threat model is not a penetration test and it is not a compliance form. It is the reasoning that decides where a penetration test should look. For an embedded device it is especially important, because the hardware exposes boundaries that a web application never has: a debug header, a flash chip, a radio and a production line. The model names those boundaries before anyone reaches for a probe.",
    },
    {
      type: "list",
      style: "numbered",
      items: [
        "Describe the device and the data that matters. Name the assets, the users and the external services.",
        "Draw the data flow: which process reads or writes each asset, and where the data is stored.",
        "Mark the trust boundaries: every point where data crosses between components with different trust.",
        "Walk each boundary with a checklist such as STRIDE and write down concrete threats.",
        "Rank the threats, choose controls, and turn the accepted ones into testable requirements.",
        "Revisit the model when the hardware, firmware, cloud service or manufacturing process changes.",
      ],
    },
    { type: "heading", text: "Where trust changes" },
    {
      type: "paragraph",
      text: "The data flow is the backbone of the model. For a smart lock, the phone sends an unlock command over Bluetooth, the keypad sends a code, the microcontroller reads both, checks the credential and drives the motor, and the flash stores the credential database. Each arrow is a place to ask who produced the data and whether the receiver can tell.",
    },
    {
      type: "table",
      caption: "Trust boundaries on a smart lock",
      headers: ["Boundary", "Data crossing it", "Question to ask"],
      rows: [
        ["Phone to radio", "Unlock command and credential", "Can a device that is not the owner's phone authenticate?"],
        ["Keypad to microcontroller", "Entered code", "Can the code be replayed or read from the bus?"],
        ["Debug pads to microcontroller", "Memory and control registers", "Is the port disabled in production, and is read-out protected?"],
        ["Flash to firmware", "Credential database and keys", "Can the image or data be modified and still accepted?"],
        ["Firmware to motor", "Unlock decision", "What happens if the decision is interrupted or repeated?"],
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "The boundary is the unit of analysis",
      text: "A threat that ignores a boundary is usually vague. \"The device could be hacked\" is not a finding. \"An attacker with brief physical access can attach to the debug header and read the credential database because read-out protection is not enabled\" names the boundary, the access level and the asset, so it can be ranked and fixed.",
    },
    { type: "heading", text: "STRIDE as a checklist" },
    {
      type: "paragraph",
      text: "STRIDE gives six questions for every element at a boundary. It is a prompt, not a score: some categories will not apply to a given element, and the value is in checking each one deliberately. The embedded examples below are the ones that appear again and again on real boards.",
    },
    {
      type: "table",
      caption: "STRIDE with embedded examples",
      headers: ["Category", "Embedded example", "Typical control"],
      rows: [
        ["Spoofing", "A replacement controller impersonates a sensor on a CAN or I2C bus", "Authenticated identity, challenge and response, message authentication"],
        ["Tampering", "Modified firmware or settings are accepted at boot", "Secure boot, signed images, integrity checks, write protection"],
        ["Repudiation", "A service action cannot be attributed to a user or device", "Signed audit records, monotonic counters, trusted time"],
        ["Information disclosure", "A flash dump or debug session exposes keys and user data", "Debug lock, encrypted storage, key isolation, memory protection"],
        ["Denial of service", "A flooded bus or a stuck interrupt stops the device working", "Rate limits, watchdogs, bus guards, fail-safe behaviour"],
        ["Elevation of privilege", "A UART console drops into a root shell or an unlocked bootloader", "Disabled production console, authenticated recovery, privilege separation"],
      ],
    },
    {
      type: "paragraph",
      text: "The same element can produce several threats. A debug header is a tampering path, an information disclosure path and an elevation of privilege path. Writing all three separately is useful because the controls differ: read-out protection addresses disclosure, while an authenticated recovery protocol addresses elevation. Collapsing them into one line hides work that still has to be done.",
    },
    {
      type: "paragraph",
      text: "Ranking uses the access level from the previous lesson. A remote spoofing threat that works on every unit outranks a laboratory attack that needs a decapped chip, unless the laboratory attack recovers the master key for the whole fleet. Safety and legal minimums sit outside the ranking: a control required by regulation is not optional because its risk score is low.",
    },
    {
      type: "reasoning",
      title: "Reasoning from a boundary to a requirement",
      points: [
        {
          claim: "State the attacker and the access level.",
          explanation: "The same weakness is a different risk for a remote attacker and for someone holding the board on a bench.",
        },
        {
          claim: "Name the asset and the harm.",
          explanation: "A leaked session token and a leaked device private key have different lifetimes and different recovery costs.",
        },
        {
          claim: "Write the control as a behaviour that can be tested.",
          explanation: "\"Disable debug in production\" becomes a factory test, not a promise in a design document.",
        },
      ],
    },
    {
      type: "worked-example",
      title: "A first pass over a smart lock",
      problem:
        "A smart lock has a keypad, a Bluetooth radio, a microcontroller, an external flash chip, a motor and a two-pad debug header. Produce the top three threats and one requirement for each.",
      steps: [
        "Boundary: debug pads. Access: brief physical. Threat: an attacker reads the credential database over the debug port (information disclosure). Requirement: production units must have debug disabled and read-out protection enabled, verified by a factory test.",
        "Boundary: flash to firmware. Access: brief physical. Threat: an attacker replaces the credential database or firmware image (tampering). Requirement: the bootloader must reject any image whose signature does not verify against the owner key, and must not fall back to an unsigned image.",
        "Boundary: phone to radio. Access: remote. Threat: a nearby attacker replays a captured unlock command (spoofing). Requirement: every unlock command must include a fresh nonce and a valid signature, and the lock must reject a repeated nonce.",
        "Rank them by access and fleet impact. The debug and flash findings affect every unit and need only brief access, so they come before the replay finding.",
      ],
      answer:
        "The model produces three testable requirements: locked production debug, signed boot images, and fresh authenticated unlock commands. Each names a boundary, an access level and a behaviour that can be verified, which is what makes the model useful.",
    },
    {
      type: "callout",
      tone: "security",
      title: "A model is a living document",
      text: "A threat model written once at the start of a project goes stale. Add a boundary when a new radio, sensor or cloud service appears; revisit the manufacturing assumptions when the board moves to a new factory; and record which controls were accepted, deferred or rejected, with the reason. The history is part of the security evidence.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Model the data flow and the trust boundaries before listing attacks.",
        "Use STRIDE to check each element deliberately, and keep separate threats separate.",
        "Rank with the attacker and access level, while treating safety and legal minimums as mandatory.",
        "Turn each accepted threat into a requirement that a test or factory step can verify.",
      ],
    },
  ],
  resources: [ref.nistThreatModeling, ref.microsoftThreatModeling, ref.andersonSecurity, ref.psaCertified],
  assessment: {
    title: "Checkpoint: threat modelling",
    passingPercent: 67,
    questions: [
      {
        id: "boundary",
        type: "single-choice",
        prompt: "What is a trust boundary?",
        options: [
          { id: "a", text: "A place where data crosses between parts of the system that do not trust each other equally" },
          { id: "b", text: "The edge of the printed circuit board" },
          { id: "c", text: "The maximum voltage a pin can tolerate" },
        ],
        correctOptionId: "a",
        explanation: "Trust boundaries mark where authentication or validation has to happen because the sender is not automatically trusted.",
      },
      {
        id: "stride-debug",
        type: "single-choice",
        prompt: "A production debug port gives a shell with full memory access. Which STRIDE category is the clearest fit?",
        options: [
          { id: "a", text: "Elevation of privilege" },
          { id: "b", text: "Repudiation" },
          { id: "c", text: "Denial of service" },
        ],
        correctOptionId: "a",
        explanation: "The console grants capabilities beyond those of a normal user, and it also exposes data, but the privilege gain is the defining problem.",
      },
      {
        id: "requirement",
        type: "single-choice",
        prompt: "Which sentence is a testable security requirement?",
        options: [
          { id: "a", text: "The bootloader rejects any firmware image whose signature does not verify" },
          { id: "b", text: "The firmware should be secure" },
          { id: "c", text: "Attackers should not attack the device" },
        ],
        correctOptionId: "a",
        explanation: "It names a behaviour, a condition and an observable result, so a test can pass or fail.",
      },
      {
        id: "model",
        type: "single-choice",
        prompt: "When should a threat model be revisited?",
        options: [
          { id: "a", text: "When the hardware, firmware, cloud service or manufacturing process changes" },
          { id: "b", text: "Only once, before the first prototype" },
          { id: "c", text: "Only after a security incident" },
        ],
        correctOptionId: "a",
        explanation: "New boundaries and new assumptions change the model, so it is maintained alongside the design.",
      },
    ],
  },
};
