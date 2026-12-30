import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const breakpointsSteppingAndMemoryViews: LessonContent = {
  slug: "breakpoints-stepping-and-memory-views",
  title: "Breakpoints, stepping and memory views",
  summary: "How a debugger stops a running processor, the difference between hardware and software breakpoints, and how to inspect memory and registers without fooling yourself.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain how breakpoints and watchpoints stop or observe a program.",
    "Choose between stepping into, over and out of a function.",
    "Read registers and memory in a debugger and recognise stale or misleading values.",
  ],
  prerequisites: ["swd-and-jtag-probes"],
  blocks: [
    { type: "heading", text: "Stopping time" },
    {
      type: "key-terms",
      terms: [
        { term: "Breakpoint", meaning: "A condition that stops the processor when execution reaches a chosen address." },
        { term: "Watchpoint", meaning: "A condition that stops the processor when a chosen memory location is read or written." },
        { term: "Hardware breakpoint", meaning: "A breakpoint implemented by a comparator in the core, which needs no change to memory." },
        { term: "Software breakpoint", meaning: "A breakpoint implemented by replacing an instruction with a special trap instruction." },
        { term: "Stepping", meaning: "Running one instruction or one source line at a time." },
        { term: "Call stack", meaning: "The chain of function calls that led to the current point." },
        { term: "Memory view", meaning: "A debugger window that shows raw bytes or words at an address." },
      ],
    },
    {
      type: "paragraph",
      text: "A debugger stops a processor by asking the debug logic to halt the core. Once halted, the core does not fetch instructions, so the program's state is frozen: registers, memory and peripherals keep their values until the debugger resumes. This is enormously powerful and also intrusive. A control loop that must run every millisecond does not run while the core is halted, so a breakpoint in an interrupt handler can change the very timing you are investigating.",
    },
    {
      type: "table",
      caption: "Breakpoint types",
      headers: ["Type", "How it works", "Advantages", "Limits"],
      rows: [
        ["Hardware breakpoint", "A core comparator watches the address bus", "Works in flash and RAM, no code change", "Only a few are available"],
        ["Software breakpoint", "The debugger writes a trap instruction over the code", "Many can be set", "Needs writable memory; changes the image"],
        ["Watchpoint", "A comparator watches a data address", "Catches a write wherever it comes from", "Even fewer than breakpoints"],
        ["Conditional breakpoint", "The debugger checks an expression after a stop", "Stops only when a condition holds", "Slows execution and uses the same comparators"],
      ],
    },
    {
      type: "paragraph",
      text: "The shortage of hardware breakpoints is a practical constraint. A Cortex-M core typically offers a handful of comparators, often four to eight, shared between breakpoints and watchpoints. Code in flash needs hardware breakpoints unless the debugger can patch RAM, and a bootloader that runs from a protected region may not accept software breakpoints at all. When a breakpoint silently fails to stop, check how many are already set and whether the address is in writable memory.",
    },
    {
      type: "callout",
      tone: "info",
      title: "A watchpoint answers a different question",
      text: "A breakpoint asks \"when does execution reach here?\" A watchpoint asks \"who changes this variable?\" If a variable is being corrupted by an interrupt, a stack overflow or a stray pointer, a watchpoint on its address stops at the write, which is often the fastest route to the cause.",
    },
    { type: "heading", text: "Stepping with intent" },
    {
      type: "paragraph",
      text: "Step into enters the next function call; step over runs the whole call and stops after it; step out runs until the current function returns. The choice depends on the question. If a function is suspect, step into it. If it is known-good library code, step over it. If you are deep inside a call and want to see the caller's state, step out. Stepping instruction by instruction through a long loop is slow and rarely useful; a conditional breakpoint or a temporary variable usually answers the question faster.",
    },
    {
      type: "paragraph",
      text: "Optimised code makes stepping confusing. The compiler may reorder instructions, keep a variable in a register, or merge two source lines into one. A debugger may then jump between lines, report a variable as optimised out, or show a value that does not match the source. If stepping behaves strangely, build the function at a lower optimisation level for the debugging session, or read the disassembly view to see what the processor is actually doing.",
    },
    {
      type: "paragraph",
      text: "Memory views show the truth but need interpretation. A 32-bit word at an address may be little-endian, so the bytes appear in reverse order from how they were written in the source. A peripheral register may read back differently from what was written, because some bits are write-only, self-clearing or read-clear. A memory region may be cached or buffered, so a read through the debugger bypasses the cache and shows a different value from what the core sees. The debugger reads memory through the debug access port, not through the core's load path, and the difference matters on chips with caches or write buffers.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Debug builds and release builds",
      text: "A bug that appears only in a release build is often a timing, optimisation or uninitialised-memory problem. Reproduce it with the same optimisation level as the release build, and use a watchpoint or a logging buffer rather than a breakpoint that changes the timing. Debug builds are for finding logic errors; release builds are for confirming the fix.",
    },
    {
      type: "reasoning",
      title: "Choosing an observation method",
      points: [
        { claim: "Start with the question you need answered.", explanation: "Reaching a line, changing a variable and taking too long are three different questions." },
        { claim: "Pick the least intrusive tool that answers it.", explanation: "A breakpoint changes timing; a watchpoint changes timing only when triggered; a trace or log buffer changes it least." },
        { claim: "Check that the tool can work at that address.", explanation: "Flash needs hardware breakpoints, protected regions may refuse them, and cached memory may not read as the core sees it." },
      ],
    },
    {
      type: "worked-example",
      title: "How much time does halting cost?",
      problem: "A control loop runs every 1 ms. You halt the core at a breakpoint for 20 ms while inspecting variables. How many loop iterations are missed, and what does that mean for a fault that depends on loop timing?",
      steps: [
        "Loop period = 1 ms, so 20 ms contains 20 periods.",
        "The core is halted, so those 20 iterations do not run at all; they are not delayed, they are skipped.",
        "Any fault that depends on a counter, a timeout or a control response can therefore change or disappear.",
        "For timing-sensitive faults, prefer a watchpoint, a trace buffer or a logging buffer that does not halt the core.",
      ],
      answer: "20 iterations are missed. A halt is a change to the experiment, so a fault that vanishes under a debugger may be a timing fault rather than a debugger problem.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Memory views read secrets",
      text: "A halted core with a memory view can show keys, passwords and licence data that the firmware is using. That is useful for authorised analysis and dangerous in an uncontrolled lab. Keep captures and screenshots of memory views under the same handling rules as the device's firmware.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Breakpoints and watchpoints halt the core, so they change timing.",
        "Hardware breakpoints are limited in number but work in flash; software breakpoints need writable memory.",
        "Step into, over or out depending on the question, and expect optimised code to look odd.",
        "Memory views bypass the core's load path, so caches and write-only registers can mislead.",
      ],
    },
  ],
  resources: [ref.gdbManual, ref.openocd, ref.armDebug],
  assessment: {
    title: "Checkpoint: breakpoints and stepping",
    passingPercent: 67,
    questions: [
      {
        id: "watchpoint",
        type: "single-choice",
        prompt: "Which tool finds the code that changes a variable?",
        options: [
          { id: "a", text: "A watchpoint on the variable's address" },
          { id: "b", text: "A breakpoint at main()" },
          { id: "c", text: "A memory view" },
        ],
        correctOptionId: "a",
        explanation: "A watchpoint stops when the watched address is read or written, which identifies the writer.",
      },
      {
        id: "hardware",
        type: "single-choice",
        prompt: "Why might a software breakpoint fail in flash?",
        options: [
          { id: "a", text: "It works by overwriting an instruction, and flash is not writable that way" },
          { id: "b", text: "Flash is too slow for breakpoints" },
          { id: "c", text: "Flash has no addresses" },
        ],
        correctOptionId: "a",
        explanation: "A software breakpoint patches the instruction stream, which requires writable memory.",
      },
      {
        id: "missed",
        type: "numeric",
        prompt: "A 1 kHz control loop is halted for 25 ms. How many iterations are missed?",
        unit: "iterations",
        answer: 25,
        relativeTolerance: 0,
        explanation: "25 ms contains 25 periods of 1 ms.",
      },
      {
        id: "optimised",
        type: "single-choice",
        prompt: "Why does stepping behave strangely in optimised code?",
        options: [
          { id: "a", text: "The compiler reorders instructions and may keep variables in registers" },
          { id: "b", text: "Optimised code has no debug information" },
          { id: "c", text: "The debugger cannot read registers" },
        ],
        correctOptionId: "a",
        explanation: "Optimisation changes the mapping between source lines and instructions, and can eliminate variables.",
      },
    ],
  },
};
