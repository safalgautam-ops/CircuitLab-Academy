import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const workingOnlyOnDevicesYouOwn: LessonContent = {
  slug: "working-only-on-devices-you-own",
  title: "Working only on devices you own",
  summary: "How to set up a lab where hardware testing is legal, safe and contained, and how to handle the data and devices afterwards.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Set up an isolated, low-voltage hardware lab.",
    "Define what counts as a device you may examine.",
    "Handle test data and disposed devices responsibly.",
  ],
  prerequisites: ["responsible-disclosure-and-legal-scope"],
  blocks: [
    { type: "heading", text: "A lab is a boundary" },
    {
      type: "key-terms",
      terms: [
        { term: "Test device", meaning: "Hardware set aside for examination, ideally bought for the purpose or supplied under a contract." },
        { term: "Isolated network", meaning: "A network with no route to production systems or the internet." },
        { term: "Faraday bag", meaning: "A shielded bag that blocks radio signals, used to contain a device's radios." },
        { term: "Data minimisation", meaning: "Collecting only the data needed for the task." },
        { term: "Sanitisation", meaning: "Removing data from a device before disposal or return." },
        { term: "Consent record", meaning: "Written evidence of who authorised a test and what it covered." },
      ],
    },
    {
      type: "paragraph",
      text: "A hardware lab is defined by what it is connected to. The devices under test should not share a network with your laptop's work accounts, your home devices or the internet, because a compromised device on that network could reach them. An isolated switch, a dedicated test router with no uplink, or a host-only virtual network provides that separation. Radios add another path: put a device with Wi-Fi or cellular in a shielded bag or a screened box when it must not transmit.",
    },
    {
      type: "table",
      caption: "Containment checklist",
      headers: ["Item", "Purpose", "Practical setup"],
      rows: [
        ["Power", "Limit damage and current", "Bench supply with a current limit, low voltage only"],
        ["Network", "Prevent contact with production systems", "Isolated switch or host-only network"],
        ["Radios", "Prevent unintended transmission", "Faraday bag or screened enclosure"],
        ["Tools", "Controlled, known-good instruments", "Multimeter, scope, logic analyser, current-limited supply"],
        ["Storage", "Keep evidence and firmware contained", "Encrypted disk, access-controlled folder"],
        ["Workspace", "Avoid damaging the device or yourself", "ESD mat, clear bench, no food or drink"],
      ],
    },
    {
      type: "paragraph",
      text: "\"A device you own\" means hardware you bought or were given, with no strings that forbid examination. It does not mean a device you have physical access to: a work laptop, a friend's router, a rental car's unit or a device in a public place belongs to someone else. Even a purchased device may contain software or keys owned by a third party, so the scope of what you may analyse or publish can be narrower than the hardware itself.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Ownership does not cover the cloud",
      text: "A device you own may talk to a service you do not. Probing that service, reusing its API keys or attacking its endpoints is not covered by owning the hardware. Keep testing on the device and its local interfaces unless the service owner has authorised you in writing.",
    },
    { type: "heading", text: "During and after the test" },
    {
      type: "paragraph",
      text: "Keep a record of the device's identity, where it came from, what was done to it and where its data went. Photograph the device before and after, label its storage, and keep notes in one place. If the device came from an employer or a vendor, follow their return and reporting rules, including what may be removed and what must be restored. A test device that quietly disappears creates more risk than any finding it produced.",
    },
    {
      type: "paragraph",
      text: "Data handling is part of the test. Firmware dumps, console logs and memory captures can contain keys, personal data or third-party information. Keep them encrypted, share them only with people who need them, and delete them when the work is finished unless a policy requires retention. When a report needs a log excerpt, redact identifiers and secrets; the goal is to prove the finding, not to distribute the data.",
    },
    {
      type: "paragraph",
      text: "Disposal needs the same care. A device that held keys should be sanitised, and if it cannot be, it should be destroyed rather than resold. Batteries and boards go to proper recycling, and any storage media are wiped or physically destroyed. A development board that was used with production credentials is not a safe second-hand sale.",
    },
    {
      type: "reasoning",
      title: "Planning a contained test",
      points: [
        { claim: "Define the device and its owner.", explanation: "Write down who authorised the test and what it covers before opening anything." },
        { claim: "Remove the paths that leave the bench.", explanation: "Isolate the network, contain the radios and power the device from a limited supply." },
        { claim: "Plan the data's life.", explanation: "Decide where captures go, who can read them and when they are deleted." },
      ],
    },
    {
      type: "worked-example",
      title: "How much data will the test produce?",
      problem: "You plan to dump 4 MB of flash from each of 10 devices, keep two working copies plus one backup, and store a 200 kB photograph of each board. How much storage should you reserve?",
      steps: [
        "Flash dumps: 10 x 4 MB = 40 MB.",
        "Three copies: 40 x 3 = 120 MB.",
        "Photographs: 10 x 200 kB = 2 MB.",
        "Total about 122 MB, before logs and reports.",
      ],
      answer: "About 122 MB, small enough for an encrypted folder with restricted access. Plan the deletion date and who can read it at the same time as you plan the storage.",
    },
    {
      type: "callout",
      tone: "application",
      title: "A dedicated test device pays for itself",
      text: "Buying the same model you want to study, rather than experimenting on the one in use, removes the risk of bricking something important and makes the ownership question simple. Keep the test unit labelled and separate from production hardware.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Isolate power, network and radios before testing an unknown device.",
        "Ownership means bought or authorised hardware, not merely physical access.",
        "Owning a device does not authorise testing its cloud service.",
        "Plan data storage, redaction and disposal from the start.",
      ],
    },
  ],
  resources: [ref.nistTesting, ref.andersonSecurity, ref.effCoders],
  assessment: {
    title: "Checkpoint: working safely and legally",
    passingPercent: 67,
    questions: [
      {
        id: "network",
        type: "single-choice",
        prompt: "Why should a test device be on an isolated network?",
        options: [
          { id: "a", text: "So a compromised device cannot reach work or production systems" },
          { id: "b", text: "To make it run faster" },
          { id: "c", text: "To increase its flash size" },
        ],
        correctOptionId: "a",
        explanation: "Isolation limits what a misbehaving or compromised device can reach.",
      },
      {
        id: "ownership",
        type: "single-choice",
        prompt: "Which device may you examine freely?",
        options: [
          { id: "a", text: "One you bought, with no contractual restriction" },
          { id: "b", text: "A work laptop you have physical access to" },
          { id: "c", text: "A friend's router" },
        ],
        correctOptionId: "a",
        explanation: "Ownership or explicit authorisation is required; physical access alone is not enough.",
      },
      {
        id: "storage",
        type: "numeric",
        prompt: "Ten 2 MB dumps with three copies each, plus 1 MB of photographs total. How many megabytes should you reserve?",
        unit: "MB",
        answer: 61,
        relativeTolerance: 0.01,
        explanation: "10 x 2 x 3 = 60 MB, plus 1 MB of photographs, gives 61 MB.",
      },
      {
        id: "cloud",
        type: "single-choice",
        prompt: "You own a smart plug. Does that authorise testing the vendor's cloud API?",
        options: [
          { id: "a", text: "No, the service has a different owner and needs separate authorisation" },
          { id: "b", text: "Yes, because the plug uses the service" },
          { id: "c", text: "Yes, if you use your own account" },
        ],
        correctOptionId: "a",
        explanation: "Hardware ownership does not grant permission to test someone else's service.",
      },
    ],
  },
};
