import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const rulesScopeAndConsent: LessonContent = {
  slug: "rules-scope-and-consent",
  title: "Rules, scope and consent",
  summary: "The page you write before you open the case: who agreed, what is in scope, and how the work stays contained.",
  estimatedMinutes: 25,
  reviewStatus: "reviewed",
  objectives: [
    "Write a scope that names the hardware, the firmware and the actions allowed.",
    "Explain why containment and evidence records come before the first probe.",
  ],
  prerequisites: ["working-only-on-devices-you-own"],
  blocks: [
    { type: "heading", text: "Permission is a document, not a memory" },
    {
      type: "key-terms",
      terms: [
        { term: "Authorisation", meaning: "Written permission from the owner to test a named device, with dates and limits." },
        { term: "Rules of engagement", meaning: "The agreed list of what you may do, what you must not, and who to call when something goes wrong." },
        { term: "Scope document", meaning: "The page that records the device, its firmware version, the actions allowed and the dates of the work." },
        { term: "Lab isolation", meaning: "Keeping the target off any network that matters, with no route out." },
        { term: "Evidence chain", meaning: "The record of who held a capture or a dump, when, and what was done to it." },
        { term: "Target of opportunity", meaning: "A device that happens to be reachable but is not in scope, which you leave alone." },
      ],
    },
    {
      type: "paragraph",
      text: "A scope that names the product but not the firmware is not a scope. One product can ship several firmware versions with different debug settings, so a finding holds only for the version actually tested. The same page should name the actions allowed: reading flash, attaching a debugger, injecting a glitch, or none of those. It should also say how the device is contained, because a radio that phones home during a test produces traffic nobody agreed to. The record keeps the work defensible after the fact, when memory of what was done is no longer reliable.",
    },
    {
      type: "reasoning",
      title: "Why the paperwork is technical",
      points: [
        { claim: "A finding is tied to a version.", explanation: "The vendor can reproduce a result only if the exact firmware is named." },
        { claim: "Containment limits the blast radius.", explanation: "An isolated network and a recorded chain of custody mean a mistake stays a mistake, not an incident." },
      ],
    },
    {
      type: "worked-example",
      title: "The finding that did not travel",
      problem:
        "You find an open UART console on a doorbell running firmware 2.1.3. A colleague tests a second unit running 2.4.0 and finds the console disabled. Is the original finding still valid?",
      steps: [
        "The scope named 2.1.3, and the console was open on that image.",
        "Version 2.4.0 changed the setting, so the finding applies to 2.1.3 and not to the later release.",
      ],
      answer:
        "Valid for 2.1.3 only. The write-up must name the version, and the vendor's fix can then be checked against the same image.",
    },
  ],
  resources: [ref.hardwareHackingBook, ref.fccPart15B],
  assessment: {
    title: "Checkpoint: scope and consent",
    passingPercent: 67,
    questions: [
      {
        id: "version",
        type: "single-choice",
        prompt: "Why does a scope name the firmware version as well as the product?",
        options: [
          { id: "a", text: "A setting can change between releases, so a finding holds for the version tested" },
          { id: "b", text: "The version number is needed to power the device" },
          { id: "c", text: "Vendors only support the newest release" },
        ],
        correctOptionId: "a",
        explanation: "The result belongs to the image that was actually tested.",
      },
      {
        id: "isolation",
        type: "single-choice",
        prompt: "What does lab isolation prevent?",
        options: [
          { id: "a", text: "The target reaching a network you do not control" },
          { id: "b", text: "The device overheating" },
          { id: "c", text: "The debugger from connecting" },
        ],
        correctOptionId: "a",
        explanation: "Isolation keeps the test from producing traffic or effects outside the agreed scope.",
      },
    ],
  },
};
