import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const busSniffingAndReplay: LessonContent = {
  slug: "bus-sniffing-and-replay",
  title: "Bus sniffing and replay",
  summary: "Recording a conversation on a wire, and the countermeasures that stop an old message working twice.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Explain what a bus sniffer records and what it cannot see.",
    "Name the field that makes a replay fail.",
  ],
  prerequisites: ["uart-frame-format-and-settings"],
  blocks: [
    { type: "heading", text: "The wire is the easiest place to listen" },
    {
      type: "key-terms",
      terms: [
        { term: "Bus sniffer", meaning: "A device that records the traffic on a bus so the protocol and its messages can be read." },
        { term: "Replay", meaning: "Sending a recorded message again to see whether the receiver accepts it." },
        { term: "Nonce", meaning: "A value used once, included in a message so an old copy no longer validates." },
        { term: "Rolling code", meaning: "A counter or code that changes with every message and must move forward." },
        { term: "Session token", meaning: "A value issued at the start of a session and required in later messages." },
        { term: "Command injection", meaning: "Making a device execute a command by putting it where data was expected." },
      ],
    },
    {
      type: "paragraph",
      text: "A sniffer on a bus shows the commands a device sends and the replies it gets, which is often enough to understand a protocol without any firmware. The interesting question is what the receiver checks. If an unlock command is a fixed byte string, a recording of it will work again. If it carries a nonce, a counter or a token issued at pairing, an old recording fails the check. Replay testing is therefore a test of freshness, not of encryption: an encrypted message can still be replayed if nothing changes between sends.",
    },
    {
      type: "reasoning",
      title: "What freshness requires",
      points: [
        { claim: "The receiver must remember what it has seen.", explanation: "A counter or a used-nonce list is state, and stateless devices cannot provide it." },
        { claim: "The check must be enforced on every path.", explanation: "A command accepted on one channel without the nonce defeats it everywhere." },
      ],
    },
    {
      type: "worked-example",
      title: "The unlock that worked twice",
      problem:
        "A sniffer records an unlock command of eight bytes. Replaying it ten minutes later opens the lock again. Something is missing from the message. What would have stopped the second use, and what must the receiver store?",
      steps: [
        "The message has no value that changes between sends, so its validity never expires.",
        "A nonce, counter or token in the message forces the receiver to compare against stored state.",
      ],
      answer:
        "A freshness value. The receiver has to store the last counter or the set of used nonces, and reject anything it has already seen.",
    },
  ],
  resources: [ref.hardwareHackingBook, ref.fccPart15B],
  assessment: {
    title: "Checkpoint: sniffing and replay",
    passingPercent: 67,
    questions: [
      {
        id: "replay",
        type: "single-choice",
        prompt: "What makes a recorded message fail on a second send?",
        options: [
          { id: "a", text: "A nonce, counter or token the receiver checks for freshness" },
          { id: "b", text: "Encryption alone" },
          { id: "c", text: "A longer message" },
        ],
        correctOptionId: "a",
        explanation: "Replay is defeated by freshness, not by secrecy.",
      },
      {
        id: "sniff",
        type: "single-choice",
        prompt: "What does a bus sniffer show?",
        options: [
          { id: "a", text: "The traffic on the wire, including commands and replies" },
          { id: "b", text: "The firmware source code" },
          { id: "c", text: "The chip's internal registers" },
        ],
        correctOptionId: "a",
        explanation: "It records what crosses the bus, which is often enough to infer the protocol.",
      },
    ],
  },
};
