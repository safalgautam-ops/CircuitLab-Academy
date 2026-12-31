import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const swdAndJtagProbes: LessonContent = {
  slug: "swd-and-jtag-probes",
  title: "Connecting SWD and JTAG probes",
  summary: "What a debug probe actually is, how to wire it to a target without damaging either end, and how to get a first successful connection.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Identify the pins of a standard Cortex debug connector and connect them correctly.",
    "Explain target-voltage sensing and why it matters.",
    "Diagnose a probe that cannot find the target.",
  ],
  prerequisites: ["swd-on-arm-cortex-m", "jtag-chain-and-tap-states"],
  blocks: [
    { type: "heading", text: "The translator between USB and debug" },
    {
      type: "key-terms",
      terms: [
        { term: "Debug probe", meaning: "A device that converts USB commands from a computer into SWD or JTAG signals on the target." },
        { term: "CMSIS-DAP", meaning: "An Arm standard protocol for debug probes, supported by many tools and by microcontroller firmware." },
        { term: "VTref", meaning: "The target reference voltage pin on a debug connector, used to sense the target's logic level." },
        { term: "nRESET", meaning: "The target's reset line, which the probe can drive under software control." },
        { term: "SWO", meaning: "Serial Wire Output, an optional trace pin that carries printf-style data from the target." },
        { term: "Adapter speed", meaning: "The clock rate the probe uses on SWD or JTAG." },
      ],
    },
    {
      type: "paragraph",
      text: "A debug probe is a small computer that speaks USB on one side and a debug protocol on the other. It does not need to know the target's firmware, only how to move bits on SWDIO and SWCLK or on the JTAG pins. Probes range from a dedicated commercial unit to a second microcontroller running CMSIS-DAP firmware, such as a Raspberry Pi Pico programmed as a picoprobe. The protocol is standard, so the same target can usually be reached by different probes with the right configuration.",
    },
    {
      type: "table",
      caption: "The 10-pin Cortex debug connector (standard pinout)",
      headers: ["Pin", "Signal", "Pin", "Signal"],
      rows: [
        ["1", "VTref", "2", "SWDIO / TMS"],
        ["3", "GND", "4", "SWCLK / TCK"],
        ["5", "GND", "6", "SWO / TDO"],
        ["7", "KEY (not fitted)", "8", "TDI"],
        ["9", "GNDDetect", "10", "nRESET"],
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Not every board uses this connector",
      text: "The table shows the Arm 10-pin Cortex debug connector, which is common on small boards. Larger boards may expose the older 20-pin JTAG header, a vendor-specific header, or only bare pads. Always follow the board's schematic rather than assuming a connector's pinout from its size.",
    },
    {
      type: "paragraph",
      text: "VTref is the pin that prevents damage. The probe measures it to learn the target's logic level and to know whether the target is powered. It is a sense input, not a supply: the probe uses it to set its output levels, and some probes refuse to drive the bus when it is absent. Never connect a supply to VTref, and never power the target from the probe's VTref pin. Ground on both ground pins keeps the return path short and the signals clean.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Check the connector before the first plug",
      text: "Debug connectors are small, and a cable plugged in one pin off can put a supply onto a data pin. Check the keying, the pin 1 marking and the target's schematic before connecting. If the target and the probe are separately powered, connect their grounds first and confirm the target's logic voltage matches what the probe expects.",
    },
    { type: "heading", text: "Getting the first connection" },
    {
      type: "list",
      style: "numbered",
      items: [
        "Power the target from its own supply and check that its logic rail is at the expected voltage.",
        "Connect ground, VTref, SWDIO and SWCLK. Leave nRESET unconnected until the basic connection works.",
        "Start the probe software at a low adapter speed, for example 100 to 500 kHz.",
        "Ask the tool to identify the target. A correct IDCODE or core identification proves the wiring and the protocol.",
        "Raise the adapter speed once identification is reliable, and add reset control if the firmware needs it.",
      ],
    },
    {
      type: "paragraph",
      text: "A probe that cannot find the target is usually one of five things: no target power, no common ground, SWDIO and SWCLK swapped, the adapter speed too high for the wiring, or the target's debug port disabled or held in reset. Work through them in that order. A logic analyser on SWDIO and SWCLK shows whether the probe is sending anything at all, which separates a host-side configuration problem from a target-side one.",
    },
    {
      type: "paragraph",
      text: "Many boards share the SWD pins with GPIO functions that the firmware configures at start-up. If the firmware takes the pins for something else, the debug port may stop answering until the next reset, or the core may be in a low-power state that stops the debug clock. Connecting under reset, or holding the core with a reset halt, is the usual way in. This is also why a target that cannot be reached while running can often still be reached at power-up.",
    },
    {
      type: "reasoning",
      title: "Estimating debug transfer time",
      points: [
        { claim: "Use the measured cost of one memory access.", explanation: "A 32-bit access with address setup is around 90 SWD clocks." },
        { claim: "Multiply by the number of words.", explanation: "1 kB is 256 words, so about 23000 clocks." },
        { claim: "Divide by the adapter speed.", explanation: "At 1 MHz that is about 23 ms; at 10 MHz about 2.3 ms." },
      ],
    },
    {
      type: "worked-example",
      title: "Reading 4 kB at 1 MHz",
      problem: "Each 32-bit word read needs about 92 SWD clocks. How long does a 4 kB memory read take at a 1 MHz adapter speed?",
      steps: [
        "4 kB = 4096 bytes = 1024 words.",
        "Clocks = 1024 x 92 = 94208.",
        "At 1 MHz, one clock is 1 microsecond, so the transfer takes 94208 us.",
        "Convert to milliseconds: about 94 ms.",
      ],
      answer: "About 94 ms. The same read at 5 MHz would take about 19 ms, which is why adapter speed matters when stepping through code or dumping memory.",
    },
    {
      type: "callout",
      tone: "security",
      title: "A probe can unlock more than it should",
      text: "Debug access can halt a running product, read its memory and change its behaviour. Only connect a probe to hardware you own or are authorised to test, and treat an unprotected debug port on a production device as a security finding to report, not a feature to use.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A debug probe translates USB commands into SWD or JTAG signals.",
        "VTref senses the target's logic level; it is not a supply.",
        "Start at a low adapter speed and confirm target identification before raising it.",
        "Most failed connections are power, ground, swapped data lines, speed or a disabled port.",
      ],
    },
  ],
  resources: [ref.openocd, ref.armDebug, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: debug probes",
    passingPercent: 67,
    questions: [
      {
        id: "vtref",
        type: "single-choice",
        prompt: "What is VTref on a debug connector for?",
        options: [
          { id: "a", text: "Sensing the target's logic voltage" },
          { id: "b", text: "Powering the probe" },
          { id: "c", text: "Carrying trace data" },
        ],
        correctOptionId: "a",
        explanation: "The probe measures VTref to set its output levels and detect that the target is powered.",
      },
      {
        id: "order",
        type: "single-choice",
        prompt: "A probe cannot find the target. Which check comes first?",
        options: [
          { id: "a", text: "Confirm the target is powered and ground is shared" },
          { id: "b", text: "Raise the adapter speed" },
          { id: "c", text: "Replace the target firmware" },
        ],
        correctOptionId: "a",
        explanation: "No power or no common ground prevents any communication, so check those before anything else.",
      },
      {
        id: "time",
        type: "numeric",
        prompt: "A read of 256 words takes 92 clocks each at 1 MHz. How long does it take, in milliseconds?",
        unit: "ms",
        answer: 23.6,
        relativeTolerance: 0.02,
        explanation: "256 x 92 = 23552 clocks at 1 us each = 23.552 ms.",
      },
      {
        id: "under-reset",
        type: "single-choice",
        prompt: "Why does connecting under reset sometimes reach a target that normal connect cannot?",
        options: [
          { id: "a", text: "Firmware may reconfigure the debug pins or enter a low-power state after start-up" },
          { id: "b", text: "Reset increases the adapter speed" },
          { id: "c", text: "Reset changes the target's logic voltage" },
        ],
        correctOptionId: "a",
        explanation: "At reset the debug port is in its default state, before firmware can change the pins or stop the debug clock.",
      },
    ],
  },
};
