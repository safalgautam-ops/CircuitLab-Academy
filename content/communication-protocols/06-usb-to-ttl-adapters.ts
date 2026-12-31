import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const usbToTtlAdapters: LessonContent = {
  slug: "usb-to-ttl-adapters",
  title: "USB-to-TTL adapters and how to wire them",
  summary: "What the little USB serial board actually contains, why its TX and RX must cross, how its voltage and current pins can damage a target, and how DTR and RTS reset a board into its bootloader.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Identify the pins of a USB-to-TTL adapter and connect them correctly.",
    "Choose between 3.3 V and 5 V logic settings and check them against the target.",
    "Explain how DTR and RTS can put a microcontroller into its bootloader.",
  ],
  prerequisites: ["logic-levels-and-shared-ground"],
  blocks: [
    { type: "heading", text: "A bridge between two worlds" },
    {
      type: "key-terms",
      terms: [
        { term: "USB-to-TTL adapter", meaning: "A small board with a USB connector and a UART bridge chip that appears to the computer as a serial port." },
        { term: "Bridge chip", meaning: "The integrated circuit that converts USB packets into UART frames, for example the CP2102N, CH340 or FT232." },
        { term: "VCC pin", meaning: "On most adapters, a supply output from the bridge chip, not an input to power the adapter." },
        { term: "DTR and RTS", meaning: "Modem control outputs that adapters expose; boards reuse them to drive reset and boot mode." },
        { term: "Cross-over", meaning: "Connecting TX of one end to RX of the other, and RX to TX." },
        { term: "Loopback test", meaning: "Joining TX to RX on the same adapter to check that the port and driver work before blaming the target." },
      ],
    },
    {
      type: "paragraph",
      text: "A microcontroller speaks UART at 0 V and 3.3 V (or 5 V). A computer speaks USB, a packet protocol with strict electrical and timing rules. The adapter contains a bridge chip that does both jobs: it enumerates as a USB serial device and generates the UART frames on its pins. From the computer it looks like a serial port such as /dev/ttyUSB0 or COM4. From the target it looks like another UART.",
    },
    {
      type: "table",
      caption: "Typical adapter pins",
      headers: ["Pin", "Direction", "What it does", "Watch out for"],
      rows: [
        ["GND", "Reference", "Ground for both USB and UART sides", "Connect it first and always"],
        ["TXD", "Output to target", "UART data from the computer", "Connect to the target's RX"],
        ["RXD", "Input from target", "UART data to the computer", "Connect to the target's TX"],
        ["VCC", "Output (usually)", "3.3 V or 5 V from the adapter", "Do not feed it from another supply"],
        ["DTR", "Output", "Modem control line", "Often wired to reset on development boards"],
        ["RTS", "Output", "Modem control line", "Often wired to boot mode on development boards"],
        ["3V3", "Output on some boards", "A second, lower-current 3.3 V pin", "Check the current limit"],
      ],
    },
    {
      type: "paragraph",
      text: "The most common wiring mistake is connecting TX to TX. Both ends then drive the same wire, and the receiver sees nothing sensible. The second most common is connecting the adapter's VCC to the target's VCC while the target is also powered from USB or a battery. Two supplies then fight each other through the boards' regulators, which can damage either board. Power the target one way, and connect only GND, TX and RX unless you have read both schematics.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Check the logic voltage before connecting",
      text: "Adapters are sold as 3.3 V, 5 V or switchable. A 5 V adapter driving a 3.3 V-only pin can damage it. Measure the adapter's idle TX level with a multimeter, or read its jumper label, and compare it with the target's datasheet before the first connection.",
    },
    { type: "heading", text: "Reset, boot mode and the two extra wires" },
    {
      type: "paragraph",
      text: "Development boards often include a small circuit that lets the flashing tool reset the chip and select its bootloader without pressing buttons. The tool toggles DTR and RTS in a particular order; two transistors turn those levels into the reset and boot-mode pins. This is why a board can enter its bootloader when a serial terminal opens, and why some terminals must be configured not to assert DTR. If automatic flashing fails, the first check is whether those two wires are connected and whether the terminal is holding a line asserted.",
    },
    {
      type: "paragraph",
      text: "Before blaming the target, test the adapter: unplug it from the target, join its TX and RX with a jumper, open a terminal and type. If the characters come back, the adapter, cable and driver work. Then reconnect GND and the crossed data wires, and check that the target's UART pins are configured for the right function and are not shared with another peripheral.",
    },
    {
      type: "reasoning",
      title: "Deciding whether an adapter can drive a target",
      points: [
        { claim: "Compare the adapter's idle level with the target's input threshold.", explanation: "An adapter set to 5 V outputs about 5 V for a 1, which may exceed a 3.3 V input's absolute maximum." },
        { claim: "Check whether the target's transmit level is high enough for the adapter.", explanation: "Most adapters accept 3.3 V inputs, but a 1.8 V target may not reach the adapter's threshold." },
        { claim: "Decide where power comes from before connecting VCC.", explanation: "One supply must own the rail; the adapter's VCC pin is not a safe way to power a board that already has power." },
      ],
    },
    {
      type: "worked-example",
      title: "A 5 V board and a 3.3 V board",
      problem: "An adapter is set to 5 V logic. It must talk to a 3.3 V ESP32-S3 board whose inputs are not 5 V tolerant. The ESP32's TX drives the adapter's RX. Which wires need level shifting, and what happens without it?",
      steps: [
        "Adapter TX is a 5 V output. The ESP32 RX absolute maximum is about 3.6 V, so 5 V exceeds it and can damage the pin.",
        "ESP32 TX is a 3.3 V output. The adapter's RX threshold is typically about 2.0 V for a TTL input, so 3.3 V is comfortably high enough.",
        "Therefore only the adapter-to-target direction needs a level shifter or a resistive divider; the target-to-adapter direction does not.",
        "The simpler and safer choice is to set the adapter to 3.3 V logic, which removes the problem in both directions. Measure the idle TX level to confirm the setting.",
      ],
      answer: "Shift or divide the adapter TX line only, or better, switch the adapter to 3.3 V. Never connect 5 V logic directly to a 3.3 V-only input.",
    },
    {
      type: "callout",
      tone: "security",
      title: "The adapter is part of your attack surface too",
      text: "Cheap bridge chips and their drivers have had security and reliability bugs, and a serial adapter gives full access to whatever console is on the other end. In the hardware security path you will see why an exposed UART is a serious finding, and why the adapter you use to reach it should be a known, trusted one.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A USB-to-TTL adapter is a bridge chip plus a connector; the computer sees a serial port.",
        "Cross TX and RX, share ground, and leave VCC alone unless you have checked the power design.",
        "Match the adapter's logic voltage to the target; 5 V into a 3.3 V pin can destroy it.",
        "DTR and RTS are often reused for reset and boot mode, so a terminal can change a board's state.",
      ],
    },
  ],
  resources: [ref.usbDocuments, ref.kernelSerial, ref.sparkfunSerial],
  assessment: {
    title: "Checkpoint: USB-to-TTL adapters",
    passingPercent: 67,
    questions: [
      {
        id: "cross",
        type: "single-choice",
        prompt: "How are the data wires connected between an adapter and a target board?",
        options: [
          { id: "a", text: "Adapter TX to target RX, adapter RX to target TX" },
          { id: "b", text: "Adapter TX to target TX, adapter RX to target RX" },
          { id: "c", text: "Adapter TX to ground, adapter RX to VCC" },
        ],
        correctOptionId: "a",
        explanation: "Each transmitter drives the other end's receiver, so the data wires cross.",
      },
      {
        id: "vcc",
        type: "single-choice",
        prompt: "Why should you usually not connect an adapter's VCC pin to a target board that has its own power supply?",
        options: [
          { id: "a", text: "Two supplies can fight through the boards' regulators and damage them" },
          { id: "b", text: "VCC carries the data" },
          { id: "c", text: "It changes the baud rate" },
        ],
        correctOptionId: "a",
        explanation: "The adapter's VCC is an output; tying two outputs together can cause damaging currents.",
      },
      {
        id: "loopback",
        type: "single-choice",
        prompt: "What does joining an adapter's TX and RX with a jumper test?",
        options: [
          { id: "a", text: "That the adapter, cable and driver work, independent of the target" },
          { id: "b", text: "That the target's bootloader is unlocked" },
          { id: "c", text: "The target's supply current" },
        ],
        correctOptionId: "a",
        explanation: "A loopback returns typed characters, proving the host side of the link.",
      },
      {
        id: "levels",
        type: "numeric",
        prompt: "A 3.3 V target drives an adapter input that needs at least 2.0 V for a logic 1. How much margin does the link have, in volts?",
        unit: "V",
        answer: 1.3,
        relativeTolerance: 0,
        explanation: "3.3 V - 2.0 V = 1.3 V of margin.",
      },
    ],
  },
};
