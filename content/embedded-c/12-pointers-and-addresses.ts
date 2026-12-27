import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const pointersAndAddresses: LessonContent = {
  slug: "pointers-and-addresses",
  title: "Pointers: addresses and dereferencing",
  summary: "What a pointer really is (a variable holding a memory address), how & and * work, what NULL means, and why pointers are how C talks to hardware.",
  estimatedMinutes: 28,
  reviewStatus: "draft",
  objectives: [
    "Explain a pointer as a variable that stores a memory address.",
    "Use & to take an address and * to read or write through a pointer.",
    "Explain NULL, pointer size on a 32-bit chip, and why pointers let functions change their caller's data.",
  ],
  prerequisites: ["memory-map-of-a-c-program"],
  blocks: [
    { type: "heading", text: "Why pointers exist" },
    { type: "paragraph", text: "Memory is one long row of numbered byte cells. Every variable sits at some position in that row, and the position number is its address. A pointer is simply a variable whose value is an address. That sounds abstract, but it is the single most important idea in embedded C, because microcontroller hardware is controlled by reading and writing particular addresses. In the register course, turning on an LED will come down to writing a number through a pointer to a fixed address. Pointers also let one function change another function's variables, and let you pass large data without copying it." },
    { type: "key-terms", terms: [
      { term: "Address", meaning: "The number that identifies a byte's position in memory, usually written in hexadecimal such as 0x20000010." },
      { term: "Pointer", meaning: "A variable that holds an address. Its type says what kind of value lives at that address, e.g. uint32_t *." },
      { term: "& (address-of)", meaning: "An operator that gives the address of a variable. &reading is 'the address where reading lives'." },
      { term: "* (dereference)", meaning: "An operator that follows a pointer to the value it points at. *p is 'the value at the address in p'." },
      { term: "NULL", meaning: "A special pointer value meaning 'points to nothing'. Dereferencing it is a bug." },
      { term: "Pass by pointer", meaning: "Giving a function the address of a variable so the function can change the caller's variable." },
    ] },
    { type: "heading", text: "& and * in action" },
    { type: "paragraph", text: "The two operators are opposites. & goes from a variable to its address; * goes from an address back to the value stored there. Writing through *p changes the original variable, because p holds that variable's address." },
    { type: "code", language: "c", filename: "ptr.c", code: "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t reading = 1234;\n    uint32_t *p = &reading;   /* p holds the address of reading */\n\n    printf(\"reading=%u  &reading=%p  p=%p  *p=%u\\n\",\n           (unsigned)reading, (void *)&reading, (void *)p, (unsigned)*p);\n\n    *p = 99;                  /* write 99 to the address in p */\n    printf(\"after *p = 99: reading=%u\\n\", (unsigned)reading);\n\n    printf(\"sizeof(p)=%zu sizeof(*p)=%zu\\n\", sizeof p, sizeof *p);\n    return 0;\n}\n", caption: "p and &reading print the same address, and writing through *p changes reading itself." },
    { type: "code", language: "bash", filename: "terminal", code: "$ gcc -std=c11 -Wall -Wextra ptr.c -o ptr && ./ptr\nreading=1234  &reading=0x7ffde174fcb4  p=0x7ffde174fcb4  *p=1234\nafter *p = 99: reading=99\nsizeof(p)=8 sizeof(*p)=4\n", caption: "A real run on x86-64. The pointer is 8 bytes here because the PC uses 64-bit addresses; on a 32-bit Cortex-M like the RP2350 a pointer is 4 bytes. The value it points to is a 4-byte uint32_t on both." },
    { type: "heading", text: "The pointer's type matters" },
    { type: "paragraph", text: "A pointer's type tells the compiler how many bytes to read or write when you dereference it, and how to interpret them. A uint8_t * reads one byte; a uint32_t * reads four. The address can be identical, but *p means something different. This is exactly how hardware registers are accessed: a 32-bit register is reached through a pointer to a 32-bit type at the register's address." },
    { type: "heading", text: "Letting a function change your variable" },
    { type: "paragraph", text: "C passes function arguments by value: the function gets a copy. So a function cannot change your variable unless you give it the variable's address. This is how one function can return several results, and how drivers fill in buffers you supply." },
    { type: "code", language: "c", filename: "minmax.c", code: "#include <stdint.h>\n#include <stddef.h>\n\n/* Returns two results through pointers. Returns 0 on success, -1 on bad input. */\nint find_min_max(const uint16_t *values, size_t count, uint16_t *min_out, uint16_t *max_out) {\n    if (values == NULL || min_out == NULL || max_out == NULL || count == 0) {\n        return -1;            /* never dereference a NULL pointer */\n    }\n    uint16_t lo = values[0];\n    uint16_t hi = values[0];\n    for (size_t i = 1; i < count; i++) {\n        if (values[i] < lo) lo = values[i];\n        if (values[i] > hi) hi = values[i];\n    }\n    *min_out = lo;            /* write into the caller's variables */\n    *max_out = hi;\n    return 0;\n}\n", caption: "The caller passes &low and &high; the function writes the answers through the pointers. Checking for NULL first protects against bad input." },
    { type: "callout", tone: "info", title: "Reading pointer declarations", text: "Read declarations from the name outwards: uint32_t *p is 'p is a pointer to a uint32_t'. The * belongs to the variable, so uint32_t *a, b; makes a a pointer but b a plain uint32_t. Declare one pointer per line to avoid that trap." },
    { type: "reasoning", title: "Why writing through *p changes the original", points: [
      { claim: "p holds an address, not a copy of the value.", explanation: "After p = &reading, the number stored in p is the location of reading itself." },
      { claim: "* goes to that location.", explanation: "*p = 99 writes 99 into the bytes at that location, which are the bytes of reading." },
      { claim: "The function receives a copy of the address.", explanation: "Copying an address still points at the same place, so the function can reach the caller's variable even though C passes by value." },
    ] },
    { type: "worked-example", title: "Tracing pointer operations", problem: "Trace this code and give the final values of a and b: uint8_t a = 10; uint8_t b = 20; uint8_t *p = &a; *p = *p + 5; p = &b; *p = *p * 2;", steps: [
      "Start: a = 10, b = 20, p points at a.",
      "*p = *p + 5 reads a (10), adds 5 and writes 15 back into a. Now a = 15.",
      "p = &b changes where p points; a is not affected.",
      "*p = *p * 2 reads b (20), doubles it and writes 40 into b. Now b = 40.",
    ], answer: "a = 15 and b = 40. Assigning to p moves the pointer; assigning to *p changes whatever p currently points at." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Using a pointer before giving it an address (an uninitialised pointer points somewhere random). Dereferencing NULL. Confusing p = q (point at the same place) with *p = *q (copy the value). Forgetting the & when passing a variable to a function that expects a pointer, which GCC usually warns about." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Many firmware vulnerabilities are pointer bugs: a NULL pointer dereference that crashes a device (CWE-476), or a pointer that an attacker can influence so the program writes where it should not. Validating pointers and sizes at every function boundary, as find_min_max does, is basic defensive practice." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A pointer is a variable that stores an address; & gives an address, * follows one.",
      "The pointer's type decides how many bytes * reads or writes.",
      "On a 32-bit Cortex-M a pointer is 4 bytes; on a 64-bit PC it is 8.",
      "Pass a pointer when a function must change the caller's data, and check pointers for NULL.",
    ] },
  ],
  resources: [ref.cRef("pointer declaration", "language/pointer"), ref.knr, ref.cwe(476, "NULL Pointer Dereference")],
  assessment: {
    title: "Checkpoint: pointers",
    passingPercent: 67,
    questions: [
      { id: "deref", type: "single-choice", prompt: "After uint16_t x = 7; uint16_t *p = &x; *p = 30; what is x?", options: [
        { id: "a", text: "7" },
        { id: "b", text: "30" },
        { id: "c", text: "The address of x" },
      ], correctOptionId: "b", explanation: "p holds x's address, so *p = 30 writes 30 into x." },
      { id: "size", type: "numeric", prompt: "How many bytes is a pointer on a 32-bit Cortex-M microcontroller such as the RP2350?", unit: "bytes", answer: 4, relativeTolerance: 0, explanation: "32-bit addresses take 4 bytes, so pointers are 4 bytes on a 32-bit Cortex-M." },
      { id: "byval", type: "single-choice", prompt: "Why must you pass &count, not count, to a function that should increase your count variable?", options: [
        { id: "a", text: "C passes arguments by value, so the function only gets a copy unless it has the address" },
        { id: "b", text: "Because & makes the program faster" },
        { id: "c", text: "Because integers cannot be passed to functions" },
      ], correctOptionId: "a", explanation: "With the address, the function can write to the caller's variable." },
      { id: "move", type: "single-choice", prompt: "What does p = &b do, compared with *p = b?", options: [
        { id: "a", text: "p = &b makes p point at b; *p = b copies b's value into whatever p points at" },
        { id: "b", text: "They do the same thing" },
        { id: "c", text: "p = &b deletes b" },
      ], correctOptionId: "a", explanation: "Assigning to p moves the pointer; assigning to *p changes the target's value." },
    ],
  },
};
