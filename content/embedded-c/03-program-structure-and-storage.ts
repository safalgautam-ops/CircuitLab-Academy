import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const programStructureAndStorage: LessonContent = {
  slug: "program-structure-and-storage",
  title: "Functions, files, scope and storage duration",
  summary: "How a C program is split across files, how headers share declarations, and what static, extern and local really mean for where variables live and how long they last.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Split a program into source files and headers with include guards.",
    "Explain the difference between a declaration and a definition.",
    "Use static and extern correctly, and explain scope and storage duration.",
  ],
  prerequisites: ["the-build-process"],
  blocks: [
    { type: "heading", text: "Why programs are split into files" },
    { type: "paragraph", text: "A real firmware project is not one giant file. It is split into modules: a file for the display, a file for the sensor, a file for the motor. Each is compiled on its own and then linked together, which keeps builds fast and lets you reason about one part at a time. To make this work you need to know how C shares names between files, and how it decides where a variable lives and how long it survives. These rules are the cause of many beginner bugs, so they are worth getting right early." },
    { type: "key-terms", terms: [
      { term: "Translation unit", meaning: "One source file plus everything it includes, compiled as a single piece into one object file." },
      { term: "Declaration", meaning: "Tells the compiler a name exists and what type it is, without creating it. Example: extern int count;" },
      { term: "Definition", meaning: "Actually creates the thing (reserves memory for a variable, or gives a function its body). There must be exactly one." },
      { term: "Scope", meaning: "Where in the code a name can be seen: block scope (inside { }) or file scope (the whole file)." },
      { term: "Storage duration", meaning: "How long a variable lives: automatic (while its block runs), static (the whole program) or dynamic (until freed)." },
      { term: "Header file (.h)", meaning: "A file of declarations shared between source files with #include, so they agree on names and types." },
      { term: "Linkage", meaning: "Whether a file-scope name is visible to other files (external) or private to its file (internal, from static)." },
    ] },
    { type: "heading", text: "Declaration versus definition" },
    { type: "paragraph", text: "A declaration says 'this name exists somewhere'. A definition is the one place that actually creates it. A function can be declared many times (every file that calls it needs to know its shape) but defined once (its body lives in one file). Mixing these up produces the two most common link errors: 'undefined reference' (declared and used, never defined) and 'multiple definition' (defined in more than one file)." },
    { type: "heading", text: "Headers share declarations" },
    { type: "paragraph", text: "You put declarations in a header and include it wherever needed. The header promises what exists; one source file provides the definition. An include guard stops the header being pasted in twice in the same translation unit, which would be a redefinition error." },
    { type: "code", language: "c", filename: "led.h", code: "#ifndef LED_H          // include guard: skip if already included\n#define LED_H\n\nvoid led_on(void);     // declarations: these exist somewhere\nvoid led_off(void);\nextern int led_errors; // a variable defined in exactly one .c file\n\n#endif // LED_H\n", caption: "A header declares the module's public functions and shared variables. The include guard prevents double inclusion." },
    { type: "code", language: "c", filename: "led.c", code: "#include \"led.h\"\n\nint led_errors = 0;    // the one definition of the variable\n\nvoid led_on(void) {    // the definition (body) of the function\n    // ... write to the hardware ...\n}\n\nvoid led_off(void) {\n    // ...\n}\n", caption: "The matching source file defines once what the header declared. Other files include led.h and call these functions." },
    { type: "heading", text: "static and extern" },
    { type: "paragraph", text: "These two keywords confuse almost everyone because static means two different things depending on where it is used. The table makes the cases clear." },
    { type: "table", caption: "What static and extern mean in each place", headers: ["Written as", "Where", "Meaning"], rows: [
      ["static int x;", "file scope (outside functions)", "Private to this file: other files cannot see it (internal linkage)."],
      ["static int x;", "inside a function", "Keeps its value between calls and lives for the whole program, but is only visible in that function."],
      ["extern int x;", "file scope", "A declaration: x is defined in another file; do not create it here."],
      ["int x;", "file scope", "A definition with external linkage: other files can reach it with extern."],
      ["int x;", "inside a function", "A normal local: created each call, destroyed when the function returns (automatic)."],
    ] },
    { type: "code", language: "c", filename: "counter.c", code: "int call_count(void) {\n    static int calls = 0;  // created once, survives between calls\n    calls = calls + 1;\n    return calls;\n}\n// First call returns 1, second returns 2, third returns 3, ...\n", caption: "A static local variable keeps its value across calls, unlike a normal local which starts fresh each time." },
    { type: "callout", tone: "info", title: "Why static is good style in firmware", text: "Marking a file-scope variable or helper function static keeps it private to its module. That stops another file accidentally depending on it, and it lets the compiler optimise more. A common rule is: make everything static unless it is meant to be shared, and share the rest only through a header." },
    { type: "reasoning", title: "Why the one-definition rule matters", points: [
      { claim: "Each translation unit is compiled alone.", explanation: "A file only knows about a name in another file through a declaration, which is why shared names go in headers that both files include." },
      { claim: "The linker needs exactly one definition.", explanation: "Zero definitions gives 'undefined reference'; two or more give 'multiple definition'. Headers must declare, not define, shared variables." },
    ] },
    { type: "worked-example", title: "Fixing a 'multiple definition' error", problem: "Two files include config.h, which contains the line: int baud_rate = 9600;. The build fails with 'multiple definition of baud_rate'. Why, and how do you fix it?", steps: [
      "config.h is pasted into both files, so int baud_rate = 9600; becomes a definition in both translation units.",
      "The linker now sees two definitions of the same external variable, which is not allowed.",
      "Put only a declaration in the header: extern int baud_rate; and move the definition int baud_rate = 9600; into one .c file.",
    ], answer: "The header defined the variable instead of declaring it. Use extern in the header and define it once in a single source file." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Defining a variable in a header (put extern there instead). Forgetting the include guard, causing redefinition errors. Expecting a normal local variable to remember its value between calls (use static for that). Hiding a variable with static and then wondering why another file cannot link to it." },
    { type: "callout", tone: "security", title: "Why this matters later", text: "Where a variable lives decides whether it survives a reset, whether it sits in RAM or flash, and whether it is shared. When you reverse engineer firmware, global and static variables appear at fixed addresses, which is often how configuration and keys are located. The storage rules here are the same ones that shape the firmware's memory map." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Split code into modules: a header of declarations plus a source file that defines them once.",
      "Declaration says a name exists; definition creates it; there must be exactly one definition.",
      "static at file scope means private; static inside a function means it lives for the whole program.",
      "extern declares something defined in another file; put extern, not a definition, in headers.",
    ] },
  ],
  resources: [ref.knr, ref.cRef("storage duration and linkage", "language/storage_duration"), ref.gccManual],
  assessment: {
    title: "Checkpoint: structure and storage",
    passingPercent: 67,
    questions: [
      { id: "guard", type: "single-choice", prompt: "What does an include guard (#ifndef / #define / #endif) prevent?", options: [
        { id: "a", text: "The header being pasted in more than once in the same translation unit" },
        { id: "b", text: "The program running too fast" },
        { id: "c", text: "Variables going out of scope" },
      ], correctOptionId: "a", explanation: "The guard stops a second inclusion, which would redefine everything in the header." },
      { id: "static-local", type: "single-choice", prompt: "A static variable declared inside a function...", options: [
        { id: "a", text: "is created fresh on every call" },
        { id: "b", text: "keeps its value between calls and lives for the whole program" },
        { id: "c", text: "can be read from other files" },
      ], correctOptionId: "b", explanation: "A static local has static storage duration but is only visible inside that function." },
      { id: "header", type: "single-choice", prompt: "What should a header contain for a variable shared between files?", options: [
        { id: "def", text: "The definition, e.g. int baud = 9600;" },
        { id: "decl", text: "Only a declaration, e.g. extern int baud;" },
        { id: "both", text: "Both, to be safe" },
      ], correctOptionId: "decl", explanation: "Headers declare with extern; the single definition goes in one source file." },
    ],
  },
};
