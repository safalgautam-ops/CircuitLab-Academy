import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const radioTargets: LessonContent = {
  slug: "radio-targets",
  title: "Radio targets",
  summary: "Listening to a remote, why recording is safer than transmitting, and the checks pairing is meant to provide.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain why receiving is the default and transmitting needs a reason.",
    "Name what pairing and a link key are supposed to guarantee.",
  ],
  prerequisites: ["radio-fundamentals-and-the-2-4-ghz-band"],
  blocks: [
    { type: "heading", text: "Listen first, and mostly listen" },
    {
      type: "key-terms",
      terms: [
        { term: "Sub-GHz band", meaning: "The licence-free radio bands below 1 GHz used by remotes, sensors and doorbells." },
        { term: "Radio sniffer", meaning: "A receiver that records frames on a band so their format and contents can be studied." },
        { term: "Jamming", meaning: "Transmitting noise on a band to stop other devices communicating, which is illegal in most places." },
        { term: "Pairing", meaning: "The procedure in which two devices agree a key and remember each other." },
        { term: "Link key", meaning: "The secret established at pairing and used to protect later messages." },
        { term: "Denial of service", meaning: "Making a device or service unavailable, here by blocking its radio traffic." },
      ],
    },
    {
      type: "paragraph",
      text: "Recording needs no licence and disturbs nothing, and a recording can be decoded, replayed offline and compared between units. Transmitting on the same band can interfere with other users and is illegal outside a shielded enclosure in most jurisdictions. The useful question on a radio target is what pairing actually established: a fixed code copied from a remote is a replay problem, while a link key that changes each session is a different design. Jamming proves nothing about the device except that its radio can be drowned out, and it is the technique most likely to affect someone else.",
    },
    {
      type: "reasoning",
      title: "Receive, then reason",
      points: [
        { claim: "A recording is repeatable evidence.", explanation: "The same capture can be decoded again and shared with the owner." },
        { claim: "Pairing is only as good as its key.", explanation: "A fixed code learned once is a copy, not a secret." },
      ],
    },
    {
      type: "worked-example",
      title: "The remote with a fixed code",
      problem:
        "A sniffer records a garage remote's frame. Pressing the button again sends an identical frame, and a replay opens the door. What did pairing fail to provide?",
      steps: [
        "The frame carries no changing value, so every press produces the same bytes.",
        "A rolling code or a challenge from the receiver would make each frame valid once.",
      ],
      answer:
        "Freshness. The link has a fixed code rather than a key with a counter, so a recording is as good as the remote.",
    },
  ],
  resources: [ref.fccPart15B, ref.hardwareHackingBook],
  assessment: {
    title: "Checkpoint: radio targets",
    passingPercent: 67,
    questions: [
      {
        id: "record",
        type: "single-choice",
        prompt: "Why is recording preferred to transmitting on a radio band?",
        options: [
          { id: "a", text: "It needs no licence and disturbs no one" },
          { id: "b", text: "It captures encrypted data automatically" },
          { id: "c", text: "It is faster than sniffing" },
        ],
        correctOptionId: "a",
        explanation: "Receiving is passive; transmitting can interfere and is restricted.",
      },
      {
        id: "pairing",
        type: "single-choice",
        prompt: "What should pairing establish?",
        options: [
          { id: "a", text: "A key the two devices remember and use to protect later messages" },
          { id: "b", text: "The device's serial number only" },
          { id: "c", text: "A permanent open channel" },
        ],
        correctOptionId: "a",
        explanation: "Pairing is the moment the shared secret is agreed.",
      },
    ],
  },
};
