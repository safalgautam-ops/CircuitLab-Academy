import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const ethicsLawAndHardening: LessonContent = {
  slug: "ethics-law-and-hardening",
  title: "Ethics, law and hardening",
  summary: "Staying inside the law, choosing defences from a threat model, and accepting the risk that remains.",
  estimatedMinutes: 20,
  reviewStatus: "reviewed",
  objectives: [
    "Explain why a threat model comes before a hardening checklist.",
    "Describe what a secure element and tamper detection each protect.",
  ],
  prerequisites: ["threat-modelling-an-embedded-device"],
  blocks: [
    { type: "heading", text: "Defences follow from the model" },
    {
      type: "key-terms",
      terms: [
        { term: "Legal scope", meaning: "The devices and actions the law and the owner's permission allow you to touch." },
        { term: "Threat model", meaning: "A written account of the assets, the attackers and the paths they could take." },
        { term: "Hardening checklist", meaning: "A list of defences applied to a design, meaningful only against a stated model." },
        { term: "Secure element", meaning: "A separate chip that stores keys and performs operations without exposing them." },
        { term: "Tamper detection", meaning: "Sensors and logic that notice an enclosure being opened or a supply being disturbed." },
        { term: "Residual risk", meaning: "The risk that remains after the chosen defences, which someone has to accept in writing." },
      ],
    },
    {
      type: "paragraph",
      text: "A checklist applied without a model hardens the wrong things. If the attacker is remote, a epoxy-filled enclosure buys nothing; if the attacker has the device, a strong password policy buys nothing either. The model settles who can reach what, and the checklist follows from it. A secure element protects keys by never releasing them, which is useful even when the firmware is readable. Tamper detection raises the cost of a physical attack but cannot make it impossible, so what remains has to be named and accepted rather than assumed away.",
    },
    {
      type: "reasoning",
      title: "Defence in the order the model asks for",
      points: [
        { claim: "Start from the attacker's access.", explanation: "Remote, adjacent and physical attackers need different controls." },
        { claim: "Name the residual risk.", explanation: "A defence that is assumed to be complete stops being reviewed." },
      ],
    },
    {
      type: "worked-example",
      title: "The checklist for the wrong attacker",
      problem:
        "A team hardens a sensor against physical tampering while its cloud API accepts unauthenticated reads. Which control addresses the threat model, and what should the review have asked first?",
      steps: [
        "The reachable path is the network API, which anyone can call from anywhere.",
        "The review should have started with who can reach the device and its data, not with the enclosure.",
      ],
      answer:
        "Authentication on the API. The physical work is wasted until the remote path is closed, which is the model's first question.",
    },
  ],
  resources: [ref.hardwareHackingBook, ref.fccPart15B],
  assessment: {
    title: "Checkpoint: ethics and hardening",
    passingPercent: 67,
    questions: [
      {
        id: "model",
        type: "single-choice",
        prompt: "Why does a threat model come before a hardening checklist?",
        options: [
          { id: "a", text: "It settles who can reach what, so the checklist addresses real paths" },
          { id: "b", text: "Checklists are never useful" },
          { id: "c", text: "The law requires a model" },
        ],
        correctOptionId: "a",
        explanation: "Without the model, effort goes to defences that do not match the attacker.",
      },
      {
        id: "element",
        type: "single-choice",
        prompt: "What does a secure element protect?",
        options: [
          { id: "a", text: "Keys, which are used inside it without being exposed" },
          { id: "b", text: "The device's radio range" },
          { id: "c", text: "The firmware from being read" },
        ],
        correctOptionId: "a",
        explanation: "The key stays inside the element; reading the firmware does not reveal it.",
      },
    ],
  },
};
