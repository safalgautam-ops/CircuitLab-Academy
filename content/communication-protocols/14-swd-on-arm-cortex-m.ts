import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const swdOnArmCortexM: LessonContent = {
  slug: "swd-on-arm-cortex-m",
  title: "SWD on Arm Cortex-M",
  summary: "The two-wire debug port used on most Cortex-M boards: how a transfer works, how the debugger reaches memory, and how read-out protection changes the picture.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Describe the SWD signals and how they differ from JTAG.",
    "Explain the debug port and access port model and how memory is read and written.",
    "Explain what read-out protection does to a debug connection.",
  ],
  prerequisites: ["jtag-chain-and-tap-states"],
  blocks: [
    { type: "heading", text: "Two wires instead of five" },
    {
      type: "key-terms",
      terms: [
        { term: "SWD", meaning: "Serial Wire Debug, Arm's two-wire debug protocol for Cortex-M and other Arm cores." },
        { term: "SWDIO", meaning: "The bidirectional data line of SWD." },
        { term: "SWCLK", meaning: "The clock driven by the debugger." },
        { term: "DP", meaning: "Debug port: the entry point that handles the connection and gives access to access ports." },
        { term: "AP", meaning: "Access port: a window onto a memory or register space; the MEM-AP reaches the chip's memory map." },
        { term: "MEM-AP", meaning: "The access port used to read and write the target's memory and peripherals." },
        { term: "Read-out protection", meaning: "A device setting that blocks debug access to memory, often irreversible once set." },
      ],
    },
    {
      type: "paragraph",
      text: "SWD was designed for small packages where five JTAG pins are expensive. It uses two wires, SWDIO and SWCLK, plus ground and optionally reset and a trace output. It is not JTAG with fewer wires: it is a different protocol with its own packet format. Most Cortex-M devices support both, and a debug probe chooses one; SWD is the usual choice because it is simpler and leaves more pins free.",
    },
    {
      type: "table",
      caption: "JTAG and SWD compared",
      headers: ["Property", "JTAG", "SWD"],
      rows: [
        ["Data lines", "TDI and TDO, separate directions", "SWDIO, bidirectional"],
        ["Clock", "TCK", "SWCLK"],
        ["Devices per port", "A chain of many devices", "One device per port"],
        ["Protocol", "Instruction and data registers", "Requests, responses and access-port transactions"],
        ["Extra signals", "TMS, optional TRST", "Optional reset, optional SWO trace"],
        ["Typical use", "Board test, multi-chip chains, some debug", "Debugging a single Cortex-M"],
      ],
    },
    { type: "heading", text: "How one transfer works" },
    {
      type: "paragraph",
      text: "The debugger sends an 8-bit request containing the access type (read or write), whether it targets the debug port or an access port, the register address and a parity bit. The target answers with an acknowledge phase, then the data follows with its own parity bit, and there is a turnaround cycle when the direction of SWDIO changes. A read is therefore request, acknowledge, turnaround, data and parity; a write is request, acknowledge, turnaround, data and parity. Every transaction is checked by parity, and the debugger retries when a transfer fails.",
    },
    {
      type: "paragraph",
      text: "The debug port is the front door. It holds identification, control and status registers, and a set of banked registers that select and address an access port. The memory access port turns a register read or write into a bus access to the chip's memory map, so the debugger can read RAM, read and write flash controller registers, halt the core and inspect its registers. A typical session is a sequence of small SWD transactions, each a few dozen clock cycles, rather than a bulk transfer.",
    },
    {
      type: "paragraph",
      text: "Because SWDIO is bidirectional, the target and the debugger must not drive it at the same time. The turnaround cycle is the gap that prevents a collision, and the protocol fixes its length. This is also why a long or poorly grounded SWD cable is unreliable: the line changes direction often, and reflections or slow rise times corrupt the acknowledge phase. Keep the cable short and ground it well.",
    },
    {
      type: "callout",
      tone: "info",
      title: "The same pins can do both",
      text: "On many Cortex-M devices the SWD pins are shared with JTAG pins: SWDIO with TDI, SWCLK with TCK. The debug logic watches the sequence on the pins after reset and decides which protocol is being used. That is why a probe can connect with either, and why a tool that drives the pins in the wrong sequence can leave the port in an unexpected state until the next reset.",
    },
    { type: "heading", text: "Protection" },
    {
      type: "paragraph",
      text: "Read-out protection is a device-level setting, usually in one-time-programmable memory or a protected flash region, that makes the debug port refuse memory accesses, or returns only zeros, or resets the device when a debugger attaches. On some parts, enabling protection also erases the flash as a side effect. The exact behaviour belongs to the specific chip: the RP2350's secure boot and the ESP32-S3's eFuse settings are different mechanisms with different consequences. Always read the vendor's security chapter before changing a protection setting on hardware you care about.",
    },
    {
      type: "paragraph",
      text: "Protection is not only about secrecy. Locking debug access also prevents an attacker from halting the device at the moment it checks a licence, or from reading a key out of RAM. On the other hand, a locked port makes legitimate recovery and failure analysis harder, so products often provide an authorised unlock path, such as a signed debug certificate, rather than a permanent lock.",
    },
    {
      type: "reasoning",
      title: "Counting the cost of a memory read",
      points: [
        { claim: "Count the SWD clocks in one transfer.", explanation: "A 32-bit access is an 8-bit request, an acknowledge phase, a turnaround, 32 data bits and a parity bit, about 46 clocks." },
        { claim: "Add the access-port setup.", explanation: "Reading a new address needs a write to the access port's address register before the data read." },
        { claim: "Divide by the SWD clock to get time.", explanation: "At 1 MHz, 46 clocks is 46 microseconds, so reading a 1 kB block one word at a time takes tens of milliseconds." },
      ],
    },
    {
      type: "worked-example",
      title: "Reading 1 kB of RAM over SWD",
      problem: "Each 32-bit memory read needs about 92 SWD clocks including the address write and overhead. SWCLK runs at 1 MHz. How long does it take to read 1 kB?",
      steps: [
        "1 kB = 1024 bytes = 256 words of 32 bits.",
        "Clocks needed = 256 x 92 = 23552 clocks.",
        "At 1 MHz, one clock is 1 microsecond, so the transfer takes 23552 us.",
        "Convert to milliseconds: about 23.6 ms.",
      ],
      answer: "About 24 ms. Raising SWCLK to 10 MHz would bring it near 2.4 ms, which is why debug probes advertise their maximum clock.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Connecting a probe is a change to the target",
      text: "Attaching a debugger can halt the core, reset the device, or change a protection setting if the tool is misconfigured. On hardware you do not own, attaching a probe may also be outside the permission you have. The hardware security path treats authorisation as a first step, not an afterthought.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "SWD uses SWDIO and SWCLK, one target per port, with a request and acknowledge protocol.",
        "The debug port gives access to access ports, and the memory access port reaches the memory map.",
        "Each transfer is short, so debug throughput comes from the clock rate and the number of transactions.",
        "Read-out protection can block or erase, and its behaviour is specific to the chip.",
      ],
    },
  ],
  resources: [ref.armv8m, ref.openocd, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: SWD",
    passingPercent: 67,
    questions: [
      {
        id: "signals",
        type: "single-choice",
        prompt: "Which two signals carry SWD?",
        options: [
          { id: "a", text: "SWDIO and SWCLK" },
          { id: "b", text: "TDI and TDO" },
          { id: "c", text: "TX and RX" },
        ],
        correctOptionId: "a",
        explanation: "SWD is a two-wire protocol: bidirectional data on SWDIO and a clock on SWCLK.",
      },
      {
        id: "mem-ap",
        type: "single-choice",
        prompt: "What does the MEM-AP let a debugger do?",
        options: [
          { id: "a", text: "Read and write the target's memory map" },
          { id: "b", text: "Power the target" },
          { id: "c", text: "Change the SWD clock" },
        ],
        correctOptionId: "a",
        explanation: "The memory access port turns debug-port transactions into bus accesses to memory and peripherals.",
      },
      {
        id: "time",
        type: "numeric",
        prompt: "A read needs 92 SWD clocks and SWCLK runs at 1 MHz. How long does one read take, in microseconds?",
        unit: "us",
        answer: 92,
        relativeTolerance: 0,
        explanation: "92 clocks at 1 microsecond each is 92 microseconds.",
      },
      {
        id: "protection",
        type: "single-choice",
        prompt: "What can enabling read-out protection do on some devices?",
        options: [
          { id: "a", text: "Block debug memory access and sometimes erase the flash when set" },
          { id: "b", text: "Increase the SWD clock" },
          { id: "c", text: "Add a second debug port" },
        ],
        correctOptionId: "a",
        explanation: "Protection makes the debug port refuse access, and on some parts setting it triggers an erase.",
      },
    ],
  },
};
