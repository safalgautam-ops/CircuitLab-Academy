import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const responsibleDisclosureAndLegalScope: LessonContent = {
  slug: "responsible-disclosure-and-legal-scope",
  title: "Responsible disclosure and legal scope",
  summary: "Why authorisation comes before testing, how a coordinated disclosure runs, and how to document scope so that good work does not become a legal problem.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Explain the difference between ownership, authorisation and a bug bounty scope.",
    "Describe the stages of coordinated vulnerability disclosure.",
    "Document a test so its scope and handling are clear.",
  ],
  prerequisites: ["assets-attackers-and-access-levels"],
  blocks: [
    { type: "heading", text: "Permission is the first control" },
    {
      type: "key-terms",
      terms: [
        { term: "Authorisation", meaning: "Explicit permission from the party that can grant it, for a defined scope and period." },
        { term: "Scope", meaning: "The devices, versions, services and actions a test may cover, and those it may not." },
        { term: "Coordinated vulnerability disclosure (CVD)", meaning: "A process in which a finder reports a vulnerability privately and works with the owner on a fix and a publication date." },
        { term: "Bug bounty", meaning: "A programme that defines rewards and rules for finding vulnerabilities in specified targets." },
        { term: "Embargo", meaning: "A period during which details are kept private to allow a fix." },
        { term: "Safe harbour", meaning: "A statement that certain good-faith research will not be pursued legally." },
        { term: "Chain of custody", meaning: "A record of who held evidence, when, and what was done to it." },
      ],
    },
    {
      type: "paragraph",
      text: "Finding a vulnerability is not the same as being allowed to look for it. Ownership of a device gives you broad freedom to examine it, but a device you bought may still contain software you do not own, and a service it talks to belongs to someone else. Authorisation must come from the party that can grant it, must cover the specific target, and should have a start and end date. A bug bounty is one form of authorisation, but only within its published scope and rules.",
    },
    {
      type: "table",
      caption: "What each situation usually allows",
      headers: ["Situation", "Typical permission", "Still off limits"],
      rows: [
        ["Your own device, offline", "Inspect hardware and firmware", "Third-party services and other users' data"],
        ["Employer's test device with a written task", "What the task and policy define", "Production systems unless named"],
        ["Vendor bug bounty", "Targets and actions in the programme scope", "Out-of-scope versions, denial of service, social engineering"],
        ["Researcher with a contract", "The contract's scope and dates", "Anything outside it, including other tenants"],
        ["Someone else's device", "Nothing", "Opening, probing or connecting to it"],
      ],
    },
    {
      type: "paragraph",
      text: "Laws differ by country and by jurisdiction. Computer misuse and unauthorised access laws can apply even when no damage is done and even when the intent is to help. Confidentiality, privacy and export rules can also apply to the data and tools involved. This lesson is not legal advice: for anything beyond your own equipment in a lab, get permission in writing and, where the stakes are high, take local legal advice.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Written scope, not a verbal yes",
      text: "A verbal agreement is hard to prove and easy to misremember. Ask for the target list, the allowed techniques, the time window, the contacts and the data-handling rules in writing. If a request is ambiguous, treat the ambiguity as a limit rather than as permission.",
    },
    { type: "heading", text: "How coordinated disclosure runs" },
    {
      type: "list",
      style: "numbered",
      items: [
        "Confirm the finding on your own equipment or within the authorised scope, with the minimum data needed.",
        "Write a clear report: affected product and version, impact, reproduction steps and evidence.",
        "Report privately to the vendor's security contact or a national coordination centre.",
        "Agree an acknowledgement time, a fix target and a disclosure date; a common target is 90 days.",
        "Keep the details private during the embargo, and share them only with those who need them.",
        "Publish after the fix or the agreed date, with the vendor's response and any mitigation.",
        "Keep the evidence and the correspondence, so the timeline is documented.",
      ],
    },
    {
      type: "paragraph",
      text: "Disclosure timelines are a balance. Too short and users have no fix; too long and the vulnerability may be found and used by someone else. Many programmes use 90 days as a default, with an extension when the vendor is making a genuine effort. The finder's job is to be clear about the deadline and to escalate through a coordinator if the vendor stops responding, not to publish early as leverage.",
    },
    {
      type: "paragraph",
      text: "The report itself must be careful. Include only what is needed to reproduce and fix the issue, redact personal data and third-party secrets, and do not exfiltrate more than the minimum. A proof of concept that reads one record is enough to prove a database is exposed; copying the whole database turns a security finding into a data protection incident and may break the law even with authorisation to test.",
    },
    {
      type: "reasoning",
      title: "Planning a disclosure timeline",
      points: [
        { claim: "Start the clock at the private report.", explanation: "The date of the report is the reference point for every later deadline." },
        { claim: "Add the acknowledgement and fix targets.", explanation: "A short acknowledgement window and a longer fix window keep the process moving." },
        { claim: "Add any agreed extension.", explanation: "An extension is a decision with a reason, not an open-ended delay." },
      ],
    },
    {
      type: "worked-example",
      title: "A 90-day disclosure with a 30-day extension",
      problem: "A report is sent on day 0. The programme acknowledges within 5 days, targets a fix in 90 days, and grants a 30-day extension. On what day does the embargo end, and what should happen before then?",
      steps: [
        "Acknowledgement is due by day 5.",
        "The original fix target is day 90.",
        "With the extension, the agreed disclosure date becomes day 120.",
        "Before day 120, the vendor should provide a fix or a documented mitigation, and the finder should review it.",
      ],
      answer: "Day 120. The finder should keep the details private until then, confirm the fix, and publish with the vendor's response if the date is reached without one.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Authorisation is not a shield for everything",
      text: "Permission to test a device does not automatically permit copying personal data, attacking the vendor's cloud service, or publishing another person's information. Read the scope for data handling and service boundaries, and stop and ask when a test would go beyond it.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Authorisation comes before testing and must be specific, written and time-limited.",
        "A bug bounty authorises only what its scope says.",
        "Coordinated disclosure balances a fix window against the risk of early publication.",
        "Reports should use the minimum data and be handled as sensitive evidence.",
      ],
    },
  ],
  resources: [ref.cisaCvd, ref.ukComputerMisuseAct, ref.effCoders],
  assessment: {
    title: "Checkpoint: disclosure and scope",
    passingPercent: 67,
    questions: [
      {
        id: "authorisation",
        type: "single-choice",
        prompt: "What is required before testing a device you do not own?",
        options: [
          { id: "a", text: "Explicit authorisation from the party that can grant it, within a defined scope" },
          { id: "b", text: "A good intention" },
          { id: "c", text: "A copy of the firmware" },
        ],
        correctOptionId: "a",
        explanation: "Permission must come from the owner and cover the specific target and actions.",
      },
      {
        id: "timeline",
        type: "numeric",
        prompt: "A report is sent on day 0 with a 90-day fix target and a 30-day extension. On what day does the embargo end?",
        unit: "day",
        answer: 120,
        relativeTolerance: 0,
        explanation: "90 + 30 = 120.",
      },
      {
        id: "report",
        type: "single-choice",
        prompt: "Why should a report include only the minimum data needed?",
        options: [
          { id: "a", text: "Extra personal data creates legal and privacy risk without helping the fix" },
          { id: "b", text: "Reports are limited to one page" },
          { id: "c", text: "Vendors cannot read large files" },
        ],
        correctOptionId: "a",
        explanation: "Minimising evidence reduces harm and keeps the finding within the authorised scope.",
      },
      {
        id: "bounty",
        type: "single-choice",
        prompt: "What does a bug bounty authorise?",
        options: [
          { id: "a", text: "Only the targets and actions listed in its scope and rules" },
          { id: "b", text: "Any device made by the vendor" },
          { id: "c", text: "Any service on the internet" },
        ],
        correctOptionId: "a",
        explanation: "A programme defines its own boundaries, and actions outside them are not authorised.",
      },
    ],
  },
};
