import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const whyCForEmbedded: LessonContent = {
  slug: "why-c-for-embedded",
  title: "Why embedded systems use C",
  summary: "What 'embedded' means, what firmware is, and why C is still the default language for programming microcontrollers.",
  estimatedMinutes: 20,
  reviewStatus: "draft",
  objectives: [
    "Explain what an embedded system and firmware are.",
    "Describe why C suits small microcontrollers better than languages like Python or Java.",
    "Explain the trade-off C makes: direct control of the hardware in exchange for no safety net.",
  ],
  prerequisites: [],
  blocks: [
    { type: "heading", text: "What this lesson is about" },
    { type: "paragraph", text: "A desktop computer runs a full operating system and gigabytes of memory. A microcontroller, the tiny computer inside a thermostat, a washing machine or a door lock, often has only a few kilobytes of memory and must react to the world in real time. The program it runs is called firmware. This lesson explains why that firmware is almost always written in C, so that the rest of the path makes sense." },
    { type: "key-terms", terms: [
      { term: "Embedded system", meaning: "A computer built into a product to do one job, such as the controller inside a microwave, rather than a general-purpose PC." },
      { term: "Firmware", meaning: "The program that runs on an embedded system. It is stored in the device's flash memory and runs every time the device powers on." },
      { term: "Microcontroller (MCU)", meaning: "A single chip that contains a processor, memory and hardware peripherals, made to run one firmware program." },
      { term: "Compiler", meaning: "A tool that turns human-readable source code into the machine instructions a specific processor runs." },
      { term: "Cross-compiler", meaning: "A compiler that runs on your PC but produces machine code for a different processor, such as an Arm chip." },
      { term: "Bare metal", meaning: "Running firmware directly on the hardware with no operating system underneath it." },
    ] },
    { type: "heading", text: "What 'embedded' really means" },
    { type: "paragraph", text: "An embedded system is a computer hidden inside something that is not thought of as a computer. It has a fixed job, limited memory and power, and often has to respond within a known, short time. It usually has no screen, keyboard or hard disk. Instead it talks to the world through pins: reading a button, lighting an LED, measuring a voltage, or sending data to another chip. The program that drives those pins is firmware, and on a small device it often runs bare metal, with no operating system to help it." },
    { type: "heading", text: "Why C, and not Python or Java" },
    { type: "paragraph", text: "High-level languages like Python and Java are built for comfort: they manage memory for you, check for mistakes while the program runs, and hide the hardware. That comfort costs memory and time, and it needs a large runtime system underneath. A microcontroller with 8 KB of RAM has no room for that runtime, and a motor controller that must act within microseconds cannot pause while a garbage collector tidies memory." },
    { type: "list", style: "bullet", items: [
      "Small footprint: a compiled C program can fit in a few kilobytes, with no interpreter or virtual machine needed.",
      "Direct hardware access: C can read and write a specific memory address, which is how microcontroller peripherals are controlled.",
      "Predictable timing: C code does only what you wrote, with no hidden pauses, so you can reason about how long it takes.",
      "No required runtime: C can run bare metal, with nothing between your code and the processor.",
      "Portable and mature: almost every processor ever made has a C compiler, and the language has decades of tools and documentation.",
    ] },
    { type: "callout", tone: "info", title: "Compiled versus interpreted", text: "Python is usually interpreted: another program reads your code and runs it line by line, which needs that interpreter to be present. C is compiled ahead of time into the exact machine instructions of the target chip, so the chip runs your program directly with nothing in the way. This is why a compiled program is smaller and faster but tied to one kind of processor." },
    { type: "heading", text: "The bargain C makes" },
    { type: "paragraph", text: "C gives you direct control of the machine, and in return it trusts you completely. If you write past the end of an array, read a pointer that points nowhere, or assume an integer is bigger than it is, C will not stop you. The program may crash, or worse, keep running with wrong data. This freedom is exactly what lets C talk to hardware, and it is also why most of this path is about using that freedom safely. The C language standard calls many of these mistakes undefined behaviour, meaning the standard promises nothing about what happens next." },
    { type: "reasoning", title: "Why C fits a microcontroller", points: [
      { claim: "The chip has very little memory.", explanation: "C compiles to compact machine code with no interpreter or garbage collector taking up space, so it fits where a heavier language cannot." },
      { claim: "The firmware must control hardware directly.", explanation: "Peripherals are controlled by writing to fixed memory addresses, and C can do exactly that with pointers and volatile accesses." },
      { claim: "Timing must be predictable.", explanation: "C runs only the instructions you wrote, so there are no surprise pauses, which matters when a task must finish within a deadline." },
    ] },
    { type: "worked-example", title: "Why a 'managed' language will not fit", problem: "A microcontroller has 8 KB of RAM. A typical Java virtual machine or Python interpreter needs hundreds of kilobytes just to start. Can you run that firmware in Java on this chip, and why?", steps: [
      "Compare what is available with what is needed: 8 KB of RAM versus hundreds of KB for the runtime alone.",
      "The runtime does not even fit, before your own program's data is counted.",
      "A compiled C program, by contrast, needs only its own code and variables, often a few KB in total.",
    ], answer: "No. The managed runtime is far larger than the whole chip's memory. C is used because the compiled program, with no runtime, fits in the space available." },
    { type: "callout", tone: "warning", title: "Common misconceptions", text: "C is not 'old and obsolete'; it is still the dominant language for firmware because nothing else matches its mix of control, size and portability. And C being fast does not make it safe: the speed comes partly from skipping the checks that catch mistakes, so the care is on you." },
    { type: "callout", tone: "security", title: "Why this matters for hardware security", text: "Because C does no automatic bounds checking, a large share of real device vulnerabilities are memory bugs: buffer overflows, pointer errors and integer overflows in firmware. Understanding how C handles memory, which is the next module, is also understanding where many hardware and firmware weaknesses come from." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Embedded systems are small, fixed-purpose computers; their program is called firmware.",
      "C is the default firmware language because it is small, fast, predictable and can touch the hardware directly.",
      "C trades safety for control: it will not catch your mistakes, so you must understand what the code really does.",
    ] },
  ],
  resources: [ref.knr, ref.cRef("C language", "language"), ref.gccManual],
  assessment: {
    title: "Checkpoint: why C for embedded",
    passingPercent: 67,
    questions: [
      { id: "firmware", type: "single-choice", prompt: "What is firmware?", options: [
        { id: "os", text: "A desktop operating system" },
        { id: "fw", text: "The program stored on an embedded device that runs when it powers on" },
        { id: "hw", text: "The physical chips on the board" },
      ], correctOptionId: "fw", explanation: "Firmware is the program an embedded device runs, held in its flash memory." },
      { id: "why-c", type: "multiple-choice", prompt: "Which of these are real reasons C is used for small microcontrollers?", options: [
        { id: "small", text: "Compiled C is small and needs no interpreter or runtime" },
        { id: "direct", text: "C can read and write specific hardware addresses directly" },
        { id: "timing", text: "C runs only the instructions you wrote, so timing is predictable" },
        { id: "safe", text: "C automatically checks array bounds for you" },
      ], correctOptionIds: ["small", "direct", "timing"], explanation: "C is small, direct and predictable. It does not check array bounds; that lack of checking is a source of bugs." },
      { id: "ub", type: "single-choice", prompt: "If your C program reads past the end of an array, what does the C standard promise?", options: [
        { id: "crash", text: "It will always crash safely" },
        { id: "nothing", text: "Nothing: this is undefined behaviour" },
        { id: "zero", text: "It will return zero" },
      ], correctOptionId: "nothing", explanation: "Reading out of bounds is undefined behaviour; the standard makes no promise about what happens." },
    ],
  },
};
