import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const toolchainOnArchLinux: LessonContent = {
  slug: "toolchain-on-arch-linux",
  title: "Lab: setting up the C toolchain on Arch Linux",
  summary: "Install a host compiler and an Arm cross-compiler on Arch Linux, build and run your first program, and inspect its size and disassembly.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Install gcc, make and an Arm cross-compiler on Arch Linux.",
    "Compile and run a C program on your PC.",
    "Inspect a binary's size and disassembly with the toolchain's tools.",
  ],
  prerequisites: ["the-build-process"],
  blocks: [
    { type: "heading", text: "Lab objective" },
    { type: "paragraph", text: "This is a hands-on lab. By the end you will have a working C toolchain on Linux, you will have built and run a program, and you will have looked inside the compiled binary. Linux is the standard environment for embedded development because the tools are free, scriptable and identical to what professionals use. The commands below are for Arch Linux; other distributions use a different package manager but the same tools." },
    { type: "key-terms", terms: [
      { term: "Toolchain", meaning: "The set of tools that build a program: compiler, assembler, linker and helpers like objdump and size." },
      { term: "Host compiler", meaning: "gcc that builds programs to run on the same PC you are using." },
      { term: "Cross-compiler", meaning: "A compiler that runs on your PC but builds code for a different processor, here arm-none-eabi-gcc for Arm Cortex-M." },
      { term: "pacman", meaning: "Arch Linux's package manager, used to install software." },
      { term: "objdump", meaning: "A tool that shows the contents of a compiled file, including the disassembly (machine code as assembly)." },
      { term: "size", meaning: "A tool that reports how many bytes of code and data a program has, which maps to flash and RAM use." },
    ] },
    { type: "heading", text: "Prerequisites and equipment" },
    { type: "list", style: "bullet", items: [
      "A computer running Arch Linux (or an Arch-based distribution), with internet access and administrator (sudo) rights.",
      "No hardware is needed for this lab: everything runs on the PC.",
      "A text editor you are comfortable with.",
    ] },
    { type: "heading", text: "Step 1: install the tools" },
    { type: "paragraph", text: "base-devel is a meta-package: installing it pulls in gcc, make, binutils and the other common build tools. The arm-none-eabi packages are the cross-compiler and tools for Arm Cortex-M microcontrollers, which you will use later in the path." },
    { type: "code", language: "bash", filename: "terminal", code: "# Host toolchain (compiler, make, and common build tools):\nsudo pacman -S --needed base-devel\n\n# Arm cross-compiler and matching binutils and C library, for later labs:\nsudo pacman -S arm-none-eabi-gcc arm-none-eabi-binutils arm-none-eabi-newlib\n\n# Check they installed:\ngcc --version\narm-none-eabi-gcc --version\n", caption: "pacman -S installs packages. --needed skips anything already present." },
    { type: "heading", text: "Step 2: write and build a program" },
    { type: "paragraph", text: "Create a file called blink.c. For now it runs on the PC and just prints, so you can confirm the toolchain works before adding real hardware later." },
    { type: "code", language: "c", filename: "blink.c", code: "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    for (uint8_t i = 0; i < 5; i++) {\n        printf(\"blink %u\\n\", i);\n    }\n    return 0;\n}\n", caption: "A small program to confirm the compiler, linker and C library all work." },
    { type: "code", language: "bash", filename: "terminal", code: "gcc -Wall -Wextra -O2 blink.c -o blink   # build with warnings on\n./blink                                   # run it\n# Expected output:\n# blink 0\n# blink 1\n# blink 2\n# blink 3\n# blink 4\n", caption: "-Wall -Wextra turn on warnings; -O2 optimises. Always build with warnings on." },
    { type: "heading", text: "Step 3: look inside the binary" },
    { type: "paragraph", text: "Two tools let you see what the compiler produced. size reports how big the program is, and objdump shows the actual machine instructions as assembly. On real firmware these are how you confirm the code fits the chip and check what the compiler generated." },
    { type: "code", language: "bash", filename: "terminal", code: "size blink\n#   text    data     bss     dec     hex filename\n#   (text = code, data = initialised variables, bss = zeroed variables)\n\nobjdump -d blink | less   # disassemble: see main() as assembly instructions\n", caption: "size shows code and data sizes; objdump -d disassembles the program so you can read the generated instructions." },
    { type: "reasoning", title: "Why inspect the binary at all", points: [
      { claim: "Flash and RAM are limited.", explanation: "size tells you the text (code) and data and bss (variables) totals, which must fit the chip's flash and RAM." },
      { claim: "The compiler can surprise you.", explanation: "Reading the disassembly shows what the compiler really did, which matters when timing is tight or a bug seems impossible in the C." },
    ] },
    { type: "worked-example", title: "Will this firmware fit?", problem: "size reports text = 24000 and data = 2000 and bss = 6000 bytes. The target chip has 32 KB of flash and 8 KB of RAM. Does it fit?", steps: [
      "Flash holds the code and the initial values of variables: text + data = 24000 + 2000 = 26000 bytes.",
      "32 KB is 32768 bytes, so 26000 fits in flash, with room to spare.",
      "RAM holds the variables while running: data + bss = 2000 + 6000 = 8000 bytes.",
      "8 KB is 8192 bytes, so 8000 just fits in RAM, but with very little headroom for the stack.",
    ], answer: "It fits flash comfortably but RAM is almost full (8000 of 8192 bytes), leaving little room for the stack. You would reduce RAM use before shipping." },
    { type: "callout", tone: "warning", title: "Troubleshooting", text: "'command not found' after install: open a new terminal so the shell finds the new programs. 'pacman: unable to lock database': another package operation is running, wait for it to finish. If arm-none-eabi-gcc is missing, confirm the package name with 'pacman -Ss arm-none-eabi'." },
    { type: "callout", tone: "info", title: "Expected learning outcome", text: "You now have a toolchain that builds both PC programs and Arm firmware, you can compile with warnings on, and you can measure a binary's size and read its disassembly. Every later lab builds on this setup." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Install base-devel for the host compiler and the arm-none-eabi packages for the cross-compiler.",
      "Always build with -Wall -Wextra so the compiler reports likely mistakes.",
      "size reports code and data totals; objdump -d shows the generated assembly.",
      "Code plus initialised data must fit flash; data plus bss plus the stack must fit RAM.",
    ] },
  ],
  resources: [ref.archGcc, ref.gccManual, ref.memfaultZeroToMain],
  assessment: {
    title: "Checkpoint: the toolchain",
    passingPercent: 67,
    questions: [
      { id: "cross", type: "single-choice", prompt: "What is a cross-compiler?", options: [
        { id: "a", text: "A compiler that runs on your PC but builds code for a different processor" },
        { id: "b", text: "A compiler that only works on Linux" },
        { id: "c", text: "A tool that merges two programs" },
      ], correctOptionId: "a", explanation: "arm-none-eabi-gcc runs on your PC and produces Arm machine code." },
      { id: "size", type: "single-choice", prompt: "In the output of size, which parts must fit in the chip's flash?", options: [
        { id: "a", text: "text and data (the code and the initial values of variables)" },
        { id: "b", text: "bss only" },
        { id: "c", text: "nothing; flash is not used" },
      ], correctOptionId: "a", explanation: "Flash stores the code (text) and the initial values of variables (data); bss is zeroed in RAM at startup." },
      { id: "warn", type: "single-choice", prompt: "Why build with -Wall -Wextra?", options: [
        { id: "a", text: "To make the program run faster" },
        { id: "b", text: "So the compiler reports likely mistakes before they reach hardware" },
        { id: "c", text: "To reduce the binary size" },
      ], correctOptionId: "b", explanation: "Warnings catch many bugs, including the conversion traps from earlier lessons, at build time." },
    ],
  },
};
