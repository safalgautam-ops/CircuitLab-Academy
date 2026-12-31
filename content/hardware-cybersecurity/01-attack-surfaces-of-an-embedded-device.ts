import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const attackSurfacesOfAnEmbeddedDevice: LessonContent = {
  slug: "attack-surfaces-of-an-embedded-device",
  title: "Attack surfaces of an embedded device",
  summary: "How to list the ways into a device, from its connectors and debug ports to its firmware update path, and how to score which surface matters first.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "List the physical, logical and supply-chain surfaces of an embedded device.",
    "Explain what a trust boundary is and where one sits on a board.",
    "Score surfaces by likelihood and impact to decide what to examine first.",
  ],
  prerequisites: ["inside-a-microcontroller"],
  blocks: [
    { type: "heading", text: "What an attacker can reach" },
    {
      type: "key-terms",
      terms: [
        { term: "Attack surface", meaning: "Every place where an attacker can interact with the device or its data." },
        { term: "Threat model", meaning: "A structured description of what is protected, from whom, and by which mechanisms." },
        { term: "Trust boundary", meaning: "A line where data or control passes from something less trusted to something more trusted." },
        { term: "Physical access", meaning: "Direct contact with the board, its connectors or its components." },
        { term: "Debug interface", meaning: "A port such as UART, SWD or JTAG that gives logs, memory access or control." },
        { term: "Update channel", meaning: "The path by which new firmware reaches the device, such as USB, network or an SD card." },
        { term: "Supply chain", meaning: "The manufacturers, distributors and assemblers that touch the device before the user." },
      ],
    },
    {
      type: "paragraph",
      text: "An embedded device is not one surface but a set of them. The board has connectors, test pads and debug headers. The firmware has boot modes, update handlers, parsers and a command console. The product has a case, a label, a recovery procedure and a supply chain. Each of these is a way in, and each is only interesting if it reaches something valuable. Listing the surfaces before testing anything keeps the work focused and makes it possible to say what was and was not examined.",
    },
    {
      type: "table",
      caption: "Surfaces you can enumerate before touching the hardware",
      headers: ["Surface", "Access needed", "What it reaches"],
      rows: [
        ["Connectors and expansion headers", "Physical, often external", "Buses, power, sometimes a console"],
        ["Debug header or test pads", "Physical, case opened", "Core control, memory, boot"],
        ["Serial console", "Physical, pins or pads", "Logs, shell, bootloader"],
        ["Firmware update path", "Often remote", "Code execution at the next boot"],
        ["Storage (flash, SD card)", "Physical or logical", "Firmware, keys, user data"],
        ["Radio interfaces", "Remote", "Network services and parsers"],
        ["Boot mode pins", "Physical, at reset", "Recovery mode or alternate boot"],
        ["Supply chain", "None, before delivery", "Modified hardware or firmware"],
      ],
    },
    {
      type: "paragraph",
      text: "A trust boundary is where the rules change. The boundary between a network and a device is one; the boundary between an application processor and a secure element is another; the boundary between the boot ROM and the firmware it loads is a third. Data crossing a boundary should be treated as untrusted until it has been checked. Most serious embedded vulnerabilities are failures to check something at a boundary: a length, a signature, a permission or a state.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Every port is also a support tool",
      text: "Manufacturers expose debug ports and recovery modes because they need them in production and support. Those same ports are the first thing an evaluator looks for. The security question is not whether a port exists but what it can reach once the device is in a customer's hands.",
    },
    { type: "heading", text: "Scoring surfaces" },
    {
      type: "paragraph",
      text: "Not every surface deserves the same effort. A simple scoring method is likelihood times impact. Likelihood reflects how easily the surface can be reached: a port on the outside of the case is easier than one behind a shield. Impact reflects what compromise would mean: reading a log is minor, extracting a private key or taking control of an actuator is severe. The product is a ranked list, not a precise number, and its value is that it forces the assumptions into the open.",
    },
    {
      type: "paragraph",
      text: "The ranking is only as good as the assets it refers to. If the device protects a physical lock, control is the main asset. If it handles personal data, confidentiality matters. If it is part of a safety system, availability and integrity dominate. Working out the assets first, and then the surfaces that reach them, prevents the common mistake of treating every finding as equally important.",
    },
    {
      type: "reasoning",
      title: "Ranking a surface list",
      points: [
        { claim: "Assign a likelihood from 1 to 5.", explanation: "Consider the access required, the tools needed and whether the path is documented." },
        { claim: "Assign an impact from 1 to 5.", explanation: "Base it on the asset reached, not on how clever the attack is." },
        { claim: "Multiply and sort.", explanation: "The highest scores are examined first; ties are broken by the cost of the test." },
      ],
    },
    {
      type: "worked-example",
      title: "Scoring four surfaces",
      problem: "A device has an external USB port (likelihood 4, impact 4), an internal debug header (likelihood 3, impact 5), a label with a QR code (likelihood 5, impact 1) and a firmware update server (likelihood 2, impact 5). Which surface should be examined first?",
      steps: [
        "USB port: 4 x 4 = 16.",
        "Debug header: 3 x 5 = 15.",
        "QR code: 5 x 1 = 5.",
        "Update server: 2 x 5 = 10.",
        "The USB port scores highest, with the debug header close behind.",
      ],
      answer: "Start with the USB port, then the debug header. The QR code is easy to reach but low impact, and the update server is the most damaging but the least accessible.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "A surface list is not an authorisation",
      text: "Listing the ways into a device is analysis. Using them is testing, and testing requires ownership or explicit permission, with a defined scope. The next lessons cover that boundary in detail; it is not optional paperwork.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "An attack surface is any point where an attacker can interact with the device or its data.",
        "Physical, logical and supply-chain surfaces all count.",
        "Trust boundaries are where untrusted data must be checked.",
        "Score surfaces by likelihood times impact, and examine the highest first.",
      ],
    },
  ],
  resources: [ref.andersonSecurity, ref.nistTesting, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: attack surfaces",
    passingPercent: 67,
    questions: [
      {
        id: "surface",
        type: "single-choice",
        prompt: "Which of these is an attack surface?",
        options: [
          { id: "a", text: "A serial console left on a header" },
          { id: "b", text: "The colour of the enclosure" },
          { id: "c", text: "The board's silkscreen font" },
        ],
        correctOptionId: "a",
        explanation: "A console provides interaction with the device, so it is a surface.",
      },
      {
        id: "score",
        type: "numeric",
        prompt: "A surface has likelihood 3 and impact 5. What is its score?",
        unit: "score",
        answer: 15,
        relativeTolerance: 0,
        explanation: "3 x 5 = 15.",
      },
      {
        id: "boundary",
        type: "single-choice",
        prompt: "What is a trust boundary?",
        options: [
          { id: "a", text: "A point where data or control passes from a less trusted area to a more trusted one" },
          { id: "b", text: "The edge of the circuit board" },
          { id: "c", text: "A fuse on the power input" },
        ],
        correctOptionId: "a",
        explanation: "Trust boundaries are where checks must happen, such as parsing network data or verifying a signature.",
      },
      {
        id: "asset",
        type: "single-choice",
        prompt: "Why should assets be identified before ranking surfaces?",
        options: [
          { id: "a", text: "Impact depends on what the surface can reach" },
          { id: "b", text: "Assets are always more expensive than surfaces" },
          { id: "c", text: "It changes the board's boot time" },
        ],
        correctOptionId: "a",
        explanation: "Without the asset, there is no way to judge the impact of a compromise.",
      },
    ],
  },
};
