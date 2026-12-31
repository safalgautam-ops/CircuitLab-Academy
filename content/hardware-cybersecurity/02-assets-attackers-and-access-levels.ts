import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const assetsAttackersAndAccessLevels: LessonContent = {
  slug: "assets-attackers-and-access-levels",
  title: "Assets, attackers and access levels",
  summary: "What a device is protecting, who would want it, and how much access each kind of attacker needs, with a simple way to compare the cost of a control against the loss it prevents.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "List the assets of an embedded product and classify them by confidentiality, integrity and availability.",
    "Describe attacker types and the access each one typically has.",
    "Compare the expected loss from a threat with the cost of a control.",
  ],
  prerequisites: ["attack-surfaces-of-an-embedded-device"],
  blocks: [
    { type: "heading", text: "What is worth protecting" },
    {
      type: "key-terms",
      terms: [
        { term: "Asset", meaning: "Anything of value that the device holds, controls or protects." },
        { term: "Confidentiality", meaning: "Keeping information from those not authorised to see it." },
        { term: "Integrity", meaning: "Keeping data and behaviour correct and unmodified." },
        { term: "Availability", meaning: "Keeping the device working when it is needed." },
        { term: "Threat actor", meaning: "A person or group with the capability and motive to attack the device." },
        { term: "Access level", meaning: "How much physical or logical contact an attacker has with the device." },
        { term: "Expected loss", meaning: "The probability of an event multiplied by its cost." },
      ],
    },
    {
      type: "paragraph",
      text: "An asset is not only a secret. A device may protect a key, but it also protects the correctness of a measurement, the availability of a lock, the privacy of a user and the reputation of the manufacturer. Classifying assets by confidentiality, integrity and availability gives a checklist: does the threat reveal something, change something, or stop something? Each answer points to a different control.",
    },
    {
      type: "table",
      caption: "Assets in a typical connected device",
      headers: ["Asset", "Property", "Example control"],
      rows: [
        ["Device private key", "Confidentiality, integrity", "Secure storage, no export, debug lock"],
        ["Firmware", "Integrity", "Signed updates, secure boot"],
        ["User data", "Confidentiality", "Encryption at rest, minimal collection"],
        ["Actuator commands", "Integrity, availability", "Authentication, rate limits, fail-safe"],
        ["Device identity", "Integrity", "Unique credentials, provisioning records"],
        ["Service availability", "Availability", "Watchdog, recovery mode, rate limits"],
        ["Manufacturing IP", "Confidentiality", "Supplier agreements, protected firmware"],
      ],
    },
    {
      type: "paragraph",
      text: "Attackers differ in capability, patience and access. An opportunist uses a tool found online and gives up when it does not work. A researcher may spend weeks and report the result. A criminal wants a repeatable, scalable method. A competitor wants design information. An insider already has access and may know the architecture. The same vulnerability means different things to each, so the threat model names the attacker rather than treating all attacks as equal.",
    },
    {
      type: "paragraph",
      text: "Access level is the most useful practical distinction. Remote access can reach network services without touching the device. Brief physical access means opening a case or plugging in a cable for minutes. Persistent physical access means taking the device away, desoldering parts and using laboratory equipment. Most consumer devices are designed against remote and brief physical access, and accept that persistent access can eventually succeed. Saying which level a control addresses is part of defining it honestly.",
    },
    {
      type: "callout",
      tone: "info",
      title: "The weakest link is often the process",
      text: "A strong cryptographic design can be undone by a production line that leaves debug enabled, a support portal that discloses firmware, or a supplier that ships a development build. Technical controls and process controls have to be evaluated together, because an attacker will take whichever path is easiest.",
    },
    { type: "heading", text: "Comparing a control with a loss" },
    {
      type: "paragraph",
      text: "Security spending is a trade. A control is worth considering when its cost is below the expected loss it prevents, where expected loss is the probability of the event in a period multiplied by the cost if it happens. The numbers are estimates, and that is acceptable: the purpose is to compare options and to expose an assumption like \"a key extraction has a 10 percent chance per year\", which can then be argued about.",
    },
    {
      type: "equation",
      expression: "expected loss = probability x impact",
      description: "The average loss per period from a threat.",
      inWords: "The expected loss is the chance of the event multiplied by what it would cost.",
      variables: [
        { symbol: "probability", meaning: "Chance of the event in the period, from 0 to 1", unit: "none" },
        { symbol: "impact", meaning: "Cost if the event happens", unit: "currency" },
      ],
    },
    {
      type: "paragraph",
      text: "The comparison also needs the control's own cost: the part, the engineering time, the production step and the support burden. A cheap control that removes a rare but catastrophic risk is usually a good trade, while an expensive control against a nuisance is not. The result is not a precise number but a defensible order of work, which is what a threat model is for.",
    },
    {
      type: "reasoning",
      title: "Deciding whether a control is worth it",
      points: [
        { claim: "Estimate the probability per year.", explanation: "Use incident data, the exposure of the device and the effort an attacker would need." },
        { claim: "Estimate the impact.", explanation: "Include recovery, liability, regulatory and reputational costs, not only the part's price." },
        { claim: "Compare the expected loss with the control's total cost.", explanation: "A control that costs more than the loss it prevents may still be required by law or by safety." },
      ],
    },
    {
      type: "worked-example",
      title: "A key-extraction risk",
      problem: "A device has a 20 percent chance per year of a key-extraction attack if shipped with debug enabled. A successful attack would cost an estimated 50000 in recovery and liability. A production step that disables debug costs 3000 per year. Is it worth doing?",
      steps: [
        "Expected loss without the control = 0.2 x 50000 = 10000 per year.",
        "Cost of the control = 3000 per year.",
        "Net benefit = 10000 - 3000 = 7000 per year, before any legal or reputational effect.",
        "The estimate is rough, but the margin is large enough that the decision does not depend on small errors.",
      ],
      answer: "Yes. The control costs about a third of the expected loss, so it is worth doing even if the probability estimate is off by a factor of two.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Safety and law are not optional",
      text: "A cost-benefit calculation never overrides a legal requirement or a safety obligation. If a device controls a lock, a medical function or a vehicle, the minimum standard is set by regulation and by the harm a failure could cause, not by the cheapest acceptable option.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Assets include secrets, correctness, availability and reputation.",
        "Classify each asset by confidentiality, integrity and availability.",
        "Name the attacker and the access level a control is meant to resist.",
        "Compare expected loss with the total cost of a control, while respecting safety and law.",
      ],
    },
  ],
  resources: [ref.andersonSecurity, ref.nistTesting, ref.psaCertified],
  assessment: {
    title: "Checkpoint: assets and attackers",
    passingPercent: 67,
    questions: [
      {
        id: "cia",
        type: "single-choice",
        prompt: "A watchdog that restarts a hung device protects which property?",
        options: [
          { id: "a", text: "Availability" },
          { id: "b", text: "Confidentiality" },
          { id: "c", text: "Non-repudiation" },
        ],
        correctOptionId: "a",
        explanation: "A watchdog keeps the device working, which is availability.",
      },
      {
        id: "expected",
        type: "numeric",
        prompt: "A threat has a 10 percent chance per year and an impact of 20000. What is the expected loss per year?",
        unit: "per year",
        answer: 2000,
        relativeTolerance: 0,
        explanation: "0.1 x 20000 = 2000.",
      },
      {
        id: "access",
        type: "single-choice",
        prompt: "Which access level does a network service vulnerability require?",
        options: [
          { id: "a", text: "Remote access" },
          { id: "b", text: "Persistent physical access" },
          { id: "c", text: "Supply-chain access" },
        ],
        correctOptionId: "a",
        explanation: "A network service can be reached without physical contact.",
      },
      {
        id: "attacker",
        type: "single-choice",
        prompt: "Why name the attacker in a threat model?",
        options: [
          { id: "a", text: "Different attackers have different capability, patience and access" },
          { id: "b", text: "It is required by the compiler" },
          { id: "c", text: "It sets the device's clock speed" },
        ],
        correctOptionId: "a",
        explanation: "The threat's realism depends on who is attacking and what access they have.",
      },
    ],
  },
};
