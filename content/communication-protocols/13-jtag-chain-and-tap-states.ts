import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const jtagChainAndTapStates: LessonContent = {
  slug: "jtag-chain-and-tap-states",
  title: "JTAG: the chain and the TAP state machine",
  summary: "How JTAG chains several chips on four wires, what the sixteen TAP states do, and how boundary scan and debug access share the same port.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Name the JTAG signals and explain how several devices share them.",
    "Describe the TAP state machine and how it is driven by TMS.",
    "Explain what the instruction register and data registers are used for.",
  ],
  prerequisites: ["reading-timing-diagrams"],
  blocks: [
    { type: "heading", text: "A port designed for testing" },
    {
      type: "key-terms",
      terms: [
        { term: "JTAG", meaning: "A standard test and debug interface defined by IEEE 1149.1, built around a test access port." },
        { term: "TAP", meaning: "Test access port: the four or five signals and the state machine inside each device." },
        { term: "TMS", meaning: "Test mode select: the signal that moves the state machine from state to state." },
        { term: "TCK", meaning: "Test clock: the clock for the whole chain." },
        { term: "TDI and TDO", meaning: "Test data in and test data out: the serial path through the chain." },
        { term: "Instruction register", meaning: "The register that selects which data register the device will connect to TDI and TDO." },
        { term: "Boundary scan", meaning: "A chain of cells around each pin that can observe or drive pins for testing a board." },
      ],
    },
    {
      type: "paragraph",
      text: "JTAG began as a way to test populated circuit boards without a bed of probes. Each chip carries a boundary-scan register: a shift register with a cell beside every pin, which can capture the pin's level or drive a value onto it. The same port was later given commands to reach the processor's debug logic, which is why one connector can both test a board and halt a core. The standard defines four mandatory signals and one optional reset.",
    },
    {
      type: "table",
      caption: "The JTAG signals",
      headers: ["Signal", "Direction", "Purpose"],
      rows: [
        ["TCK", "Into every device", "Clocks the state machine and the shift registers"],
        ["TMS", "Into every device", "Chooses the next state on each TCK edge"],
        ["TDI", "Into the chain", "Data shifted in, sampled on the rising TCK edge"],
        ["TDO", "Out of the chain", "Data shifted out, changed on the falling TCK edge"],
        ["TRST", "Optional", "Asynchronous reset of the TAP; often replaced by a TMS sequence"],
      ],
    },
    { type: "heading", text: "The state machine" },
    {
      type: "paragraph",
      text: "Inside every device is the same sixteen-state machine, and every device in a chain sees the same TMS and TCK, so the whole chain moves together. From the reset state, a short TMS sequence reaches either the data-register path or the instruction-register path. Each path has capture, shift, exit, pause and update states. In the shift state, TCK moves one bit along the chain; in the update state, the shifted value takes effect.",
    },
    {
      type: "table",
      caption: "The states you actually name when debugging",
      headers: ["State", "What it does"],
      rows: [
        ["Test-Logic-Reset", "The TAP ignores everything until it is moved out; five TMS ones guarantee it"],
        ["Run-Test/Idle", "The resting state between operations"],
        ["Select-DR-Scan", "The branch point towards the data registers"],
        ["Select-IR-Scan", "The branch point towards the instruction register"],
        ["Capture-DR or Capture-IR", "Loads the selected register with its current value"],
        ["Shift-DR or Shift-IR", "One TCK shifts one bit in on TDI and one bit out on TDO"],
        ["Update-DR or Update-IR", "Applies the shifted value"],
      ],
    },
    {
      type: "paragraph",
      text: "To send a command, the controller shifts an instruction into the instruction register and updates it. That instruction connects one of the device's data registers between TDI and TDO. The IDCODE instruction connects a 32-bit identity register; BYPASS connects a single-bit register that shortens the chain; boundary scan instructions connect the pin cells; debug instructions connect the processor's debug registers. If the instruction is not supported, the device falls back to BYPASS.",
    },
    { type: "heading", text: "One chain, many devices" },
    {
      type: "paragraph",
      text: "Devices are wired in a chain: TDI of the first is the header's TDI, its TDO goes to the next device's TDI, and the last TDO returns to the header. TCK and TMS go to all of them in parallel. Because everything is one long shift register, the controller must know how many bits belong to each device. The instruction registers are in series too, so loading an instruction means shifting the sum of all instruction lengths, with each device's bits in the right position.",
    },
    {
      type: "paragraph",
      text: "That bit accounting is why chain descriptions exist. OpenOCD and similar tools take a configuration file that lists each device's instruction register length and its IDCODE. Get the order or the lengths wrong and every access shifts by the wrong number of bits, which produces plausible-looking but wrong data, or fails to detect the target at all.",
    },
    {
      type: "callout",
      tone: "security",
      title: "JTAG is powerful, so it is often locked",
      text: "A JTAG port that reaches the processor can halt it, read memory and bypass the firmware's own protections. Production devices usually disable it, lock it with a fuse, or require authentication before granting debug access. The hardware security path looks at how those protections are implemented and where they fail.",
    },
    {
      type: "reasoning",
      title: "Counting bits through a chain",
      points: [
        { claim: "Add the instruction register lengths of every device.", explanation: "All instruction registers are in series, so one instruction load covers the whole sum." },
        { claim: "Add the data register lengths of the devices you are not targeting.", explanation: "Each untargeted device contributes its BYPASS bit, or its IDCODE length if that instruction is loaded." },
        { claim: "Shift the total, then read the bits belonging to your target.", explanation: "Bits arrive in chain order, most distant device first from TDI's point of view." },
      ],
    },
    {
      type: "worked-example",
      title: "Loading BYPASS into a three-device chain",
      problem: "A chain has three devices with instruction register lengths of 4, 5 and 4 bits. How many TCK cycles are needed to load the BYPASS instruction into all three, and what value is shifted?",
      steps: [
        "Total instruction length = 4 + 5 + 4 = 13 bits.",
        "The BYPASS instruction is all ones in the instruction register for these devices, so the shifted pattern is thirteen 1s.",
        "The controller enters Shift-IR and clocks 13 times, then enters Update-IR.",
        "Every device now has BYPASS selected, so each contributes one data bit and the whole chain's data register is 3 bits long.",
      ],
      answer: "13 TCK cycles with 13 ones. The chain's data path is then 3 bits, one per device.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Reading IDCODEs first",
      text: "A good bring-up sequence is to reset the TAP, load IDCODE into every device and shift out 32 bits per device. If the values match the expected parts in the expected order, the wiring and the chain description are right before any debug access is attempted.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "JTAG uses TCK, TMS, TDI and TDO, with optional TRST, and chains devices in series.",
        "Every device runs the same TAP state machine, driven by TMS on each clock.",
        "The instruction register selects which data register connects to the chain.",
        "Loading an instruction shifts the sum of every device's instruction length.",
      ],
    },
  ],
  resources: [ref.jtagOverview, ref.openocd, ref.armv8m],
  assessment: {
    title: "Checkpoint: JTAG",
    passingPercent: 67,
    questions: [
      {
        id: "tms",
        type: "single-choice",
        prompt: "Which signal moves the TAP state machine from one state to the next?",
        options: [
          { id: "a", text: "TMS" },
          { id: "b", text: "TDI" },
          { id: "c", text: "TDO" },
        ],
        correctOptionId: "a",
        explanation: "TMS is sampled on each TCK edge and chooses the next state.",
      },
      {
        id: "ir-length",
        type: "numeric",
        prompt: "A chain has devices with instruction register lengths 4, 5 and 4 bits. How many TCK cycles load one instruction into the whole chain?",
        unit: "cycles",
        answer: 13,
        relativeTolerance: 0,
        explanation: "The instruction registers are in series, so 4 + 5 + 4 = 13 bits.",
      },
      {
        id: "bypass",
        type: "single-choice",
        prompt: "What does the BYPASS instruction do to a device's data path?",
        options: [
          { id: "a", text: "It reduces it to a single bit so the chain is shorter" },
          { id: "b", text: "It disconnects the device from the chain" },
          { id: "c", text: "It selects the boundary-scan register" },
        ],
        correctOptionId: "a",
        explanation: "BYPASS puts one bit between TDI and TDO, shortening the chain and passing data through.",
      },
      {
        id: "idcode",
        type: "single-choice",
        prompt: "Why read IDCODE before attempting debug access?",
        options: [
          { id: "a", text: "It confirms the wiring, chain order and part identities" },
          { id: "b", text: "It erases the flash" },
          { id: "c", text: "It unlocks read-out protection" },
        ],
        correctOptionId: "a",
        explanation: "Correct IDCODE values prove the chain works and that the tool's device description matches the hardware.",
      },
    ],
  },
};
