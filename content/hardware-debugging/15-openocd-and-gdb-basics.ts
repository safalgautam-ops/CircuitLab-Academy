import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const openocdAndGdbBasics: LessonContent = {
  slug: "openocd-and-gdb-basics",
  title: "OpenOCD and GDB basics",
  summary: "The two programs behind most embedded debug sessions: OpenOCD talks to the probe, GDB talks to OpenOCD, and together they halt, inspect, flash and resume a target.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Start OpenOCD with an interface and target configuration.",
    "Connect GDB to a running OpenOCD session and load a program.",
    "Use reset, halt, load, break and continue commands in a debug session.",
  ],
  prerequisites: ["breakpoints-stepping-and-memory-views", "bare-metal-blink-lab"],
  blocks: [
    { type: "heading", text: "Two programs, one session" },
    {
      type: "key-terms",
      terms: [
        { term: "OpenOCD", meaning: "Open On-Chip Debugger, a program that drives a debug probe and exposes a GDB server." },
        { term: "GDB server", meaning: "A network service that accepts GDB remote protocol commands and translates them to debug hardware." },
        { term: "Interface config", meaning: "The OpenOCD file that describes the probe, such as CMSIS-DAP or ST-Link." },
        { term: "Target config", meaning: "The OpenOCD file that describes the chip: its flash, memory map and debug features." },
        { term: "Remote target", meaning: "The connection string GDB uses, such as localhost:3333." },
        { term: "Monitor command", meaning: "A GDB command passed through to OpenOCD, such as monitor reset halt." },
      ],
    },
    {
      type: "paragraph",
      text: "OpenOCD is the layer between software and hardware. It knows how to talk to a probe, how to reach the target's debug port and how the target's flash is programmed. GDB knows nothing about SWD; it speaks a generic remote protocol to a GDB server. OpenOCD provides that server on port 3333 by default, and a telnet console on 4444 for commands that are not part of the GDB protocol. Once the two are connected, GDB can load code, set breakpoints and inspect memory on the target as if it were a local program.",
    },
    {
      type: "code",
      language: "bash",
      caption: "Starting OpenOCD with a CMSIS-DAP probe and an RP2350 target",
      code: "openocd \\\n  -f interface/cmsis-dap.cfg \\\n  -f target/rp2350.cfg \\\n  -c \"adapter speed 1000\"",
    },
    {
      type: "paragraph",
      text: "The interface file names the probe and the target file names the chip. The adapter speed is set before the connection so the first transactions are slow enough to survive a long cable. OpenOCD prints the target's identification and then waits, listening for GDB. If it prints an error about the scan chain or the IDCODE, the wiring, the target selection or the adapter speed is wrong, and GDB will not help until that is fixed.",
    },
    {
      type: "paragraph",
      text: "The file names in the example are not universal. OpenOCD ships interface and target files that change between releases, and vendor forks of OpenOCD add their own. List the scripts directory that came with your installation, use the names that are actually there, and prefer the vendor's documented command when the chip is newer than the OpenOCD release. A missing config file fails immediately with a clear message, which is easier to fix than a config that loads but describes the wrong chip.",
    },
    {
      type: "code",
      language: "bash",
      caption: "Connecting GDB and loading a program",
      code: "gdb-multiarch build/blink.elf\n(gdb) target extended-remote localhost:3333\n(gdb) monitor reset halt\n(gdb) load\n(gdb) monitor reset init\n(gdb) break main\n(gdb) continue",
    },
    {
      type: "paragraph",
      text: "The sequence matters. Connecting to the remote target does not reset the chip; reset halt puts the core in a known state before loading. The load command writes the program's sections to flash or RAM according to the ELF file, and reset init runs the target's initialisation script so clocks and memory are set up. A breakpoint on main then stops before the application runs, which is the right place to check that the image arrived and the stack pointer is sane.",
    },
    {
      type: "table",
      caption: "Commands worth knowing",
      headers: ["Command", "What it does"],
      rows: [
        ["monitor reset halt", "Resets the target and stops at the reset vector"],
        ["load", "Writes the ELF's sections to the target"],
        ["break function or file:line", "Sets a breakpoint"],
        ["info registers", "Shows the core registers"],
        ["x/16wx 0x20000000", "Shows 16 words of memory in hexadecimal"],
        ["stepi and nexti", "Steps one instruction, into or over a call"],
        ["monitor flash list", "Asks OpenOCD which flash banks it found"],
        ["detach", "Releases the target without resetting it"],
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "The ELF carries more than code",
      text: "GDB uses the ELF file's symbols, section addresses and debug information. Loading a raw binary throws that away, and a mismatched ELF gives breakpoints and variable views that do not correspond to the running image. Rebuild the ELF from the same commit as the firmware before trusting a session.",
    },
    { type: "heading", text: "When the session will not start" },
    {
      type: "paragraph",
      text: "The failures are usually diagnosable from OpenOCD's first few lines. \"Unable to find a matching CMSIS-DAP device\" means the probe is not visible to the operating system, often a permissions or driver issue. An IDCODE mismatch means the target file does not match the chip, or the wiring is wrong. A timeout during examination usually means the adapter speed is too high, the target is not powered, or the debug port is disabled. Reading the log from the top is faster than restarting the tools repeatedly.",
    },
    {
      type: "paragraph",
      text: "On Linux, access to a USB probe is controlled by udev rules. Without them, OpenOCD runs but cannot open the device, and the error mentions permission denied. Adding the vendor's rule and reconnecting the probe is the fix. This is also a security boundary: the rules grant access to a debugging interface, so install them only on a machine where that access is intended.",
    },
    {
      type: "paragraph",
      text: "Flash programming is slower than RAM access because it erases and writes in blocks, and the debugger must poll for completion. A large image can take seconds, and an interrupted write can leave the target without a valid program. Keep a known-good image and a recovery method, such as a bootloader or a boot-mode pin, before flashing firmware you cannot rebuild.",
    },
    {
      type: "reasoning",
      title: "Estimating a flash write",
      points: [
        { claim: "Start from the image size.", explanation: "An ELF's loadable sections are what must be written, not the whole file with debug information." },
        { claim: "Divide by the effective write rate.", explanation: "Flash programming over a debug probe is often tens of kilobytes per second, including erase and polling." },
        { claim: "Add erase time and verification.", explanation: "Erasing whole sectors dominates for small images, and verification reads the image back." },
      ],
    },
    {
      type: "worked-example",
      title: "Time to flash 256 kB",
      problem: "A 256 kB image is written at an effective 50 kB/s including erase and polling, and then verified by reading it back at 200 kB/s. How long does the whole operation take?",
      steps: [
        "Write time = 256 kB / 50 kB/s = 5.12 s.",
        "Read-back time = 256 kB / 200 kB/s = 1.28 s.",
        "Total = 5.12 s + 1.28 s = 6.4 s.",
        "A larger image scales linearly, while a smaller one may be dominated by the fixed sector-erase time.",
      ],
      answer: "About 6.4 seconds. If a session takes much longer, check the adapter speed and whether the tool is erasing the whole chip instead of the used sectors.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Debug access is a capability",
      text: "OpenOCD plus GDB can read and write any memory the debug port allows, including protected regions if the protection is not enabled. Treat a machine with working debug access to a product as part of that product's security boundary.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "OpenOCD drives the probe and exposes a GDB server; GDB speaks the remote protocol.",
        "Reset halt before load, then reset init, gives a predictable start.",
        "The ELF's symbols and sections are what make breakpoints and memory views meaningful.",
        "Read OpenOCD's first error lines before changing the GDB side.",
      ],
    },
  ],
  resources: [ref.openocd, ref.gdbManual, ref.armDebug],
  assessment: {
    title: "Checkpoint: OpenOCD and GDB",
    passingPercent: 67,
    questions: [
      {
        id: "port",
        type: "single-choice",
        prompt: "What does OpenOCD provide for GDB?",
        options: [
          { id: "a", text: "A GDB server that translates remote commands to debug hardware" },
          { id: "b", text: "A compiler for the target" },
          { id: "c", text: "A power supply for the target" },
        ],
        correctOptionId: "a",
        explanation: "OpenOCD listens for GDB's remote protocol and drives the probe.",
      },
      {
        id: "sequence",
        type: "single-choice",
        prompt: "Which command puts the target in a known state before loading?",
        options: [
          { id: "a", text: "monitor reset halt" },
          { id: "b", text: "continue" },
          { id: "c", text: "detach" },
        ],
        correctOptionId: "a",
        explanation: "Reset halt stops the core at the reset vector so loading starts from a defined state.",
      },
      {
        id: "time",
        type: "numeric",
        prompt: "A 128 kB image is written at 64 kB/s. How many seconds does the write take?",
        unit: "s",
        answer: 2,
        relativeTolerance: 0,
        explanation: "128 / 64 = 2 seconds.",
      },
      {
        id: "idcode",
        type: "single-choice",
        prompt: "OpenOCD reports an IDCODE mismatch. What is a likely cause?",
        options: [
          { id: "a", text: "The target configuration does not match the chip, or the wiring is wrong" },
          { id: "b", text: "GDB is not installed" },
          { id: "c", text: "The ELF has no debug symbols" },
        ],
        correctOptionId: "a",
        explanation: "The IDCODE comes from the chip, so a mismatch points at the target file, the wiring or the adapter speed.",
      },
    ],
  },
};
