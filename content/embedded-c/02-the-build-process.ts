import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const theBuildProcess: LessonContent = {
  slug: "the-build-process",
  title: "From source code to a running program",
  summary: "The four stages that turn a .c file into firmware: preprocessing, compiling, assembling and linking, and the files each stage produces.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Name the four stages of building a C program and what each one does.",
    "Explain the difference between an object file, an executable and a hex file.",
    "Explain what a linker does and why embedded builds need a linker script.",
  ],
  prerequisites: ["why-c-for-embedded"],
  blocks: [
    { type: "heading", text: "Why a build has stages" },
    { type: "paragraph", text: "When you write C, the processor cannot run your text directly. A chain of tools, together called the toolchain, turns your source code into machine instructions and arranges them in memory. It is worth knowing the stages, because almost every build error and many firmware bugs appear at a particular stage, and knowing which one points you straight at the cause." },
    { type: "key-terms", terms: [
      { term: "Preprocessor", meaning: "The first stage: it handles lines starting with #, such as #include and #define, producing one expanded source file." },
      { term: "Compiler", meaning: "Turns the expanded C into assembly, the human-readable form of the processor's instructions." },
      { term: "Assembler", meaning: "Turns assembly into machine code packaged in an object file (.o)." },
      { term: "Linker", meaning: "Joins all object files and libraries into one program, deciding where every function and variable lives in memory." },
      { term: "Object file (.o)", meaning: "Machine code for one source file, not yet placed at final addresses." },
      { term: "Executable (.elf)", meaning: "The complete linked program, with addresses assigned and debug information. ELF is the common format." },
      { term: "Linker script", meaning: "A file that tells the linker the chip's memory layout: where flash and RAM are and what goes in each." },
    ] },
    { type: "heading", text: "The four stages" },
    { type: "paragraph", text: "A build runs four steps in order. The gcc command is a driver: it runs the right program for each step, all from one command. In modern GCC the preprocessor is built into the compiler program cc1, but it is still a separate step you can stop after." },
    { type: "table", caption: "What each stage takes in and produces", headers: ["Stage", "Tool", "Input", "Output"], rows: [
      ["Preprocess", "cc1 (preprocessor built in)", "main.c", "expanded C (includes pasted in, macros expanded)"],
      ["Compile", "cc1", "expanded C", "assembly (.s)"],
      ["Assemble", "as", "assembly", "object file (.o)"],
      ["Link", "ld", "all .o files + libraries", "executable (.elf)"],
    ] },
    { type: "paragraph", text: "The preprocessor is pure text handling: #include pastes a header file in place, and #define replaces one piece of text with another. The compiler then checks the C and translates it to assembly. The assembler encodes that assembly as raw machine code in an object file. Finally the linker glues the object files together and resolves every reference, for example matching a call to a function with the actual code of that function in another file." },
    { type: "code", language: "c", filename: "main.c", code: "#include <stdio.h>   // preprocessor pastes the header here\n\n#define LED_COUNT 8  // preprocessor replaces LED_COUNT with 8\n\nint main(void) {\n    for (int i = 0; i < LED_COUNT; i++) {\n        printf(\"LED %d\\n\", i);\n    }\n    return 0;\n}\n", caption: "A small program. #include and #define are handled before the compiler sees the code." },
    { type: "heading", text: "Watching the stages run" },
    { type: "paragraph", text: "You can ask gcc to stop after any stage. This is a good way to build a mental model of what is happening, and it is useful when a build fails and you want to see exactly where." },
    { type: "code", language: "bash", filename: "terminal", code: "gcc -E main.c -o main.i    # stop after preprocessing (expanded source)\ngcc -S main.c -o main.s    # stop after compiling (assembly)\ngcc -c main.c -o main.o    # stop after assembling (object file)\ngcc main.o   -o main       # link into an executable\n./main                     # run it (on your PC)\n", caption: "-E, -S and -c stop after the preprocess, compile and assemble stages. With no flag, gcc does all four." },
    { type: "heading", text: "Why embedded builds have an extra step" },
    { type: "paragraph", text: "On a PC the operating system loads your executable into memory and runs it. A bare-metal microcontroller has no operating system, so the build itself must decide where the code and data sit: program code goes into flash, and variables go into RAM. That map is given by a linker script. After linking, the .elf is often converted to a plain .hex or .bin file, which is the stream of bytes written into the chip's flash." },
    { type: "code", language: "bash", filename: "terminal", code: "# Cross-compiling for an Arm Cortex-M33, the core in the Pico 2 W (no operating system):\narm-none-eabi-gcc -mcpu=cortex-m33 -mthumb -T device.ld startup.o main.o -o firmware.elf\narm-none-eabi-objcopy -O ihex firmware.elf firmware.hex   # bytes to flash\narm-none-eabi-size firmware.elf                            # how much flash and RAM it uses\n", caption: "-mcpu picks the core and -mthumb its instruction set (Cortex-M runs only Thumb code). The link uses a linker script (-T device.ld), then the ELF is converted to a hex image for flashing." },
    { type: "callout", tone: "info", title: "The map file", text: "Ask the linker for a map file (gcc option -Wl,-Map=firmware.map). It lists every function and variable and the address it was placed at, plus how much flash and RAM are used. When firmware is too big for the chip, or a variable ends up in the wrong memory, the map file shows you." },
    { type: "reasoning", title: "Why knowing the stages saves time", points: [
      { claim: "Each kind of error belongs to a stage.", explanation: "A missing header is a preprocessor or compile error; a wrong type is a compile error; an 'undefined reference' is a link error. The message names the stage if you know the vocabulary." },
      { claim: "The linker, not the compiler, places code in memory.", explanation: "So 'it compiles but does not fit' or 'the variable is at the wrong address' are linker-script questions, not compiler questions." },
    ] },
    { type: "worked-example", title: "Reading a build error", problem: "You compile two files and get: 'undefined reference to blink()'. Each file compiled to a .o with no errors. Which stage failed, and what is the likely cause?", steps: [
      "The individual files compiled, so preprocess, compile and assemble all succeeded.",
      "'undefined reference' is the linker saying it cannot find the code for a function that is called.",
      "So the failure is at the link stage: blink() is declared and called, but its definition was never compiled in, or the .o that contains it was left off the link command.",
    ], answer: "The link stage failed. Add the source file that defines blink() to the build, or fix a mismatched name, so the linker can resolve the reference." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Confusing a compile error (the code itself is wrong) with a link error (the code is fine but something is missing or duplicated). Forgetting to pass every .o file to the linker. On embedded, forgetting the linker script or the startup code, so the chip has code but does not know where to begin." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A build runs four stages: preprocess, compile, assemble, link.",
      "Object files hold machine code for one source file; the linker joins them into one program and assigns addresses.",
      "Embedded builds add a linker script for the chip's memory map and then produce a hex or bin image to flash.",
      "The map file tells you where everything landed and how much flash and RAM you used.",
    ] },
  ],
  resources: [ref.gccManual, ref.ldManual, ref.memfaultZeroToMain, ref.knr],
  assessment: {
    title: "Checkpoint: the build process",
    passingPercent: 67,
    questions: [
      { id: "stages", type: "single-choice", prompt: "Put the stages in the right order.", options: [
        { id: "a", text: "Preprocess, compile, assemble, link" },
        { id: "b", text: "Compile, preprocess, link, assemble" },
        { id: "c", text: "Link, assemble, compile, preprocess" },
      ], correctOptionId: "a", explanation: "Source is preprocessed, compiled to assembly, assembled to an object file, then linked." },
      { id: "undef", type: "single-choice", prompt: "An 'undefined reference to a function' error comes from which stage?", options: [
        { id: "pre", text: "The preprocessor" },
        { id: "comp", text: "The compiler" },
        { id: "link", text: "The linker" },
      ], correctOptionId: "link", explanation: "The linker resolves references between files; an undefined reference means it could not find the definition." },
      { id: "ld", type: "single-choice", prompt: "Why does a bare-metal embedded build need a linker script when a PC program usually does not?", options: [
        { id: "os", text: "On a PC the operating system loads and places the program; bare metal has none, so the build must set the memory layout" },
        { id: "speed", text: "It makes the program run faster" },
        { id: "size", text: "It makes the source code shorter" },
      ], correctOptionId: "os", explanation: "With no OS loader, the linker script defines where code and data live in flash and RAM." },
    ],
  },
};
