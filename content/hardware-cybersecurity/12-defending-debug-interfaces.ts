import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const defendingDebugInterfaces: LessonContent = {
  slug: "defending-debug-interfaces",
  title: "Defending debug interfaces",
  summary: "How to keep a debug port available for the factory and support while removing it as an attack path, and how to test that the lockdown actually holds.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Choose a debug policy for each stage of a product's life.",
    "Explain the strengths and limits of locking, authentication and removal.",
    "Test a production device to confirm its debug interfaces are closed.",
  ],
  prerequisites: ["bootloader-weaknesses", "jtag-swd-and-readout-protection"],
  blocks: [
    { type: "heading", text: "Different stages need different access" },
    {
      type: "key-terms",
      terms: [
        { term: "Debug policy", meaning: "The rules for who can use debug access, on which devices and at which stage." },
        { term: "Provisioning", meaning: "The production step that programs keys, settings and locks." },
        { term: "Lockdown", meaning: "Disabling or protecting debug access before a device leaves the factory." },
        { term: "Authorised debug", meaning: "Access granted only after a cryptographic challenge or a signed token." },
        { term: "Tamper detection", meaning: "Hardware or firmware that notices an attempt to open or probe the device." },
        { term: "Regression test", meaning: "A check that a security property still holds after a change." },
      ],
    },
    {
      type: "paragraph",
      text: "A development board needs an open debug port, a factory needs programming access, and a customer's device should not. A single policy cannot serve all three, so the product defines stages. During development, access is open. During provisioning, a controlled step programs the device and applies locks. After that, access is either removed or available only through an authenticated path for authorised service. The policy is documented, and each stage is tested on real hardware.",
    },
    {
      type: "table",
      caption: "Defences and what they actually achieve",
      headers: ["Defence", "Stops", "Limits"],
      rows: [
        ["Disable the port in firmware", "Casual access after boot", "A reset or a glitch may re-enable it"],
        ["Fuse the port off", "Any access through that port", "Irreversible; recovery needs another path"],
        ["Read-out protection", "Reading firmware and keys", "Does not stop glitching or other interfaces"],
        ["Authenticated debug", "Unauthorised debug access", "Depends on key management and implementation"],
        ["Remove the connector or pads", "Easy connection", "Test points and vias may remain"],
        ["Tamper detection", "Some physical attacks", "Adds cost and can cause false alarms"],
        ["Encrypted firmware", "Reading the image after extraction", "Key storage becomes the target"],
      ],
    },
    {
      type: "paragraph",
      text: "Locking a port is only useful if the lock is applied consistently. A production line that sometimes skips a step, or a service tool that unlocks a device and does not re-lock it, leaves devices exposed. Provisioning should be idempotent and verified: the tool reads back the protection state and records it against the device's serial number. A repair flow should be designed so that a returned device is re-locked before it goes back to the customer.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Irreversible locks need a recovery plan",
      text: "A fused-off debug port cannot be reopened. If the application is corrupted, recovery must come from another path, such as a signed bootloader update or a factory test mode. Locking without recovery turns a recoverable fault into a scrapped device, and support teams will find a workaround that may be worse.",
    },
    { type: "heading", text: "Testing the lockdown" },
    {
      type: "paragraph",
      text: "The only proof that a device is locked is an attempt to use the port on a production unit. Take a sample from the line, connect the same probe an attacker would use, and record what happens: no target, a target with blocked memory, or an authenticated challenge. Repeat after a firmware update and after a repair. This test belongs in the release checklist, because a build flag or a provisioning change can silently reopen a port.",
    },
    {
      type: "paragraph",
      text: "Test the other paths too. A locked SWD port means little if the bootloader still accepts an unsigned image over UART, or if a recovery button starts a shell. The threat model lists every path that can write firmware or run code, and each one gets the same treatment. Interface hardening is a property of the whole device, not of one connector.",
    },
    {
      type: "paragraph",
      text: "Documentation matters for the customer as well as the attacker. A product that explains its debug policy, its update verification and its recovery process is easier to support and easier to evaluate. Security through obscurity is not a control, but clear documentation of real controls is part of a professional product.",
    },
    {
      type: "reasoning",
      title: "Checking a lockdown end to end",
      points: [
        { claim: "List every path that can run code or write firmware.", explanation: "Debug ports, bootloaders, recovery modes, update services and expansion interfaces." },
        { claim: "Confirm the protection state on a production sample.", explanation: "Read back the lock and try the port with the attacker's tool." },
        { claim: "Repeat after updates and repairs.", explanation: "A later process can undo an earlier lock, so the check must be part of the lifecycle." },
      ],
    },
    {
      type: "worked-example",
      title: "Is the lockdown worth its cost?",
      problem: "A product has a 15 percent chance per year of a key-extraction attack if debug stays open. The loss would be 40000. Locking costs 5000 per year in provisioning and support. What is the expected benefit, and what else should be considered?",
      steps: [
        "Expected loss without locking = 0.15 x 40000 = 6000 per year.",
        "Cost of locking = 5000 per year.",
        "Expected benefit = 6000 - 5000 = 1000 per year.",
        "The margin is small, so the decision also depends on legal requirements, customer trust and the cost of a single incident.",
      ],
      answer: "About 1000 per year in expected value, which is thin. The lock may still be required by contract or regulation, and a single incident could cost far more than the estimate, so the qualitative factors matter.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Add the check to the release checklist",
      text: "A short, repeatable test on a production sample, recorded with the build and the date, is worth more than a policy document. It catches the build flag that was left on and the provisioning step that silently failed.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Debug policy differs by stage: development, provisioning, customer and service.",
        "Locks, authentication, removal and tamper detection defend against different attackers.",
        "Irreversible locks need a recovery path that is itself protected.",
        "Test the lockdown on a production sample and repeat after updates and repairs.",
      ],
    },
  ],
  resources: [ref.psaCertified, ref.nistFirmware, ref.cwe(489, "Active Debug Code")],
  assessment: {
    title: "Checkpoint: defending debug",
    passingPercent: 67,
    questions: [
      {
        id: "policy",
        type: "single-choice",
        prompt: "Why does a product need different debug access at different stages?",
        options: [
          { id: "a", text: "Development, provisioning and customer use have different needs and risks" },
          { id: "b", text: "Debug ports stop working after a year" },
          { id: "c", text: "Customers must always have a shell" },
        ],
        correctOptionId: "a",
        explanation: "Each lifecycle stage has a different balance of support needs and exposure.",
      },
      {
        id: "irreversible",
        type: "single-choice",
        prompt: "What must accompany an irreversible debug lock?",
        options: [
          { id: "a", text: "A protected recovery path, such as a signed bootloader update" },
          { id: "b", text: "A second, unsecured debug port" },
          { id: "c", text: "A longer warranty" },
        ],
        correctOptionId: "a",
        explanation: "Without recovery, a corrupted device cannot be restored.",
      },
      {
        id: "benefit",
        type: "numeric",
        prompt: "A threat has a 15 percent chance per year of a 40000 loss. What is the expected loss per year?",
        unit: "per year",
        answer: 6000,
        relativeTolerance: 0,
        explanation: "0.15 x 40000 = 6000.",
      },
      {
        id: "test",
        type: "single-choice",
        prompt: "How do you confirm a production device's debug port is locked?",
        options: [
          { id: "a", text: "Try the attacker's tool on a production sample and record the result" },
          { id: "b", text: "Read the design document" },
          { id: "c", text: "Assume the build flag is correct" },
        ],
        correctOptionId: "a",
        explanation: "Only a real attempt on a production unit proves the lock is applied.",
      },
    ],
  },
};
