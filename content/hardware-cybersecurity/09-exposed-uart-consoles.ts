import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const exposedUartConsoles: LessonContent = {
  slug: "exposed-uart-consoles",
  title: "Exposed UART consoles",
  summary: "What a debug console can reveal about a device, why it is one of the most common findings, and how a product should expose logs without exposing control.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Describe what a boot console typically exposes.",
    "Distinguish a log-only console from one that accepts commands.",
    "Explain the defences that keep a console useful in production but not dangerous.",
  ],
  prerequisites: ["finding-a-serial-console", "attack-surfaces-of-an-embedded-device"],
  blocks: [
    { type: "heading", text: "The most useful port on the board" },
    {
      type: "key-terms",
      terms: [
        { term: "Console", meaning: "A serial connection that carries text, usually logs and sometimes a command shell." },
        { term: "Boot log", meaning: "The messages a device prints while starting, which reveal its software and configuration." },
        { term: "Shell", meaning: "A command interpreter that accepts typed commands and runs them." },
        { term: "Bootloader prompt", meaning: "A command interface in the bootloader, often able to read or write memory." },
        { term: "Debug build", meaning: "Firmware built with logging and test features that a release build should remove." },
        { term: "Production provisioning", meaning: "The process that configures a device for a customer, including locking down debug access." },
      ],
    },
    {
      type: "paragraph",
      text: "A UART console is the cheapest debugging tool a manufacturer can leave on a board, and it is often left enabled by accident. At boot, the device prints its firmware version, the chips it detected, the network it joined, the errors it hit and sometimes the credentials it used. If the console accepts input, it may offer a shell, a bootloader prompt or a recovery mode. The difference between a log and a shell is the difference between information disclosure and control.",
    },
    {
      type: "table",
      caption: "What consoles commonly expose",
      headers: ["Output", "Risk", "Why it matters"],
      rows: [
        ["Boot progress and version", "Low to medium", "Identifies firmware and known vulnerabilities"],
        ["Chip and peripheral details", "Low", "Helps plan further access"],
        ["Network configuration", "Medium", "May include SSIDs, addresses or keys"],
        ["Error traces", "Medium", "Reveals internal paths and memory addresses"],
        ["Shell prompt", "High", "Arbitrary commands under the process's privileges"],
        ["Bootloader prompt", "Very high", "Memory read, write and boot control"],
        ["Credentials or tokens", "Very high", "Direct access to services"],
      ],
    },
    {
      type: "paragraph",
      text: "Reading a console is not the same as using it. Observing the boot log on a device you own is analysis; sending commands that change the device, read protected data or reach a service may exceed the scope. On a test device, capture the log with the device disconnected from any network, and record exactly what was printed. If the console offers a prompt, note it as a finding rather than exploring every command, unless the authorisation explicitly covers that exploration.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "A console can be a safety control",
      text: "On some devices, the console is also the recovery path used to restore a bricked unit. Disabling it without another recovery method can turn a recoverable fault into a warranty return. Security design has to keep a legitimate recovery route, protected by authentication, rather than removing every path.",
    },
    { type: "heading", text: "Designing a safer console" },
    {
      type: "paragraph",
      text: "A production console can still be useful if it is limited to what support needs. Logs can be printed with sensitive fields removed, version strings can be kept, and the command interface can be disabled or require authentication. The bootloader should verify signatures before accepting an image, and any debug command that can read memory or change the boot mode should be removed from production builds rather than hidden behind a string.",
    },
    {
      type: "paragraph",
      text: "Provisioning is where the decision becomes real. A production step should set the debug lock, disable the shell, program unique keys and record the device's state. A common failure is a development image that ships with the shell enabled because the release build was never tested on hardware. Testing the production image on a real board, including its console output, is the only way to know what a customer will see.",
    },
    {
      type: "paragraph",
      text: "Hiding the pads is not a control. A determined person can find test points with a meter, and a case can be opened. Removing the connector raises the effort but does not change what the console can do. The security property must come from the firmware and the provisioning, not from the difficulty of reaching a pad.",
    },
    {
      type: "reasoning",
      title: "Classifying a console finding",
      points: [
        { claim: "Decide whether the console is read-only or interactive.", explanation: "A log discloses information; a prompt grants control." },
        { claim: "Identify what the output reveals.", explanation: "Version, network details and credentials have different impacts." },
        { claim: "Check whether the exposure is intended and documented.", explanation: "A documented support console with authentication is different from an accidental root shell." },
      ],
    },
    {
      type: "worked-example",
      title: "How long does a boot log take?",
      problem: "A console prints 10 kB of text at 115200 baud with 8N1 framing. How long does the log take to transmit, and what does that mean for capturing it?",
      steps: [
        "Each byte uses 10 bits, so 10000 bytes use 100000 bits.",
        "Time = 100000 / 115200 = 0.868 seconds.",
        "A capture started after power-up will miss the beginning unless it is armed before reset.",
        "Trigger on the first falling edge, or start the capture before applying power, to keep the whole log.",
      ],
      answer: "About 0.87 seconds. The log is short, so the capture must be armed before the device boots; otherwise the first and most revealing lines are lost.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Report the console, not its contents",
      text: "If the log contains a key or a password, redact it in the report and describe its type and impact. Publishing the secret turns an information-disclosure finding into a live compromise.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A console can disclose information, accept commands, or both.",
        "A shell or bootloader prompt is a control finding, not a log finding.",
        "Production consoles should log only what support needs and require authentication for control.",
        "Hiding pads is not a security control; the firmware and provisioning must enforce the limit.",
      ],
    },
  ],
  resources: [ref.cwe(489, "Active Debug Code"), ref.nistFirmware, ref.cisaCvd],
  assessment: {
    title: "Checkpoint: exposed consoles",
    passingPercent: 67,
    questions: [
      {
        id: "shell",
        type: "single-choice",
        prompt: "Which finding is the most serious?",
        options: [
          { id: "a", text: "A bootloader prompt that accepts memory read and write commands" },
          { id: "b", text: "A log line with the firmware version" },
          { id: "c", text: "A console that prints the boot progress" },
        ],
        correctOptionId: "a",
        explanation: "A bootloader prompt can read, write and change boot behaviour, giving full control.",
      },
      {
        id: "time",
        type: "numeric",
        prompt: "A console prints 2 kB at 9600 baud with 8N1. How many seconds does the output take?",
        unit: "s",
        answer: 2.08,
        relativeTolerance: 0.02,
        explanation: "2000 x 10 = 20000 bits; 20000 / 9600 = 2.08 s.",
      },
      {
        id: "defence",
        type: "single-choice",
        prompt: "Which is a real defence for a production console?",
        options: [
          { id: "a", text: "Logging only non-sensitive fields and requiring authentication for commands" },
          { id: "b", text: "Removing the silkscreen label" },
          { id: "c", text: "Making the pads smaller" },
        ],
        correctOptionId: "a",
        explanation: "The protection must be in the firmware and provisioning, not in obscurity.",
      },
      {
        id: "capture",
        type: "single-choice",
        prompt: "Why arm the capture before applying power?",
        options: [
          { id: "a", text: "The boot log is short and the first lines are the most revealing" },
          { id: "b", text: "The console changes baud rate after boot" },
          { id: "c", text: "The analyser cannot sample a powered board" },
        ],
        correctOptionId: "a",
        explanation: "A short log is over in under a second, so the capture must already be running.",
      },
    ],
  },
};
