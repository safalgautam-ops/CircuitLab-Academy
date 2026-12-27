import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const pointerArithmeticAndArrays: LessonContent = {
  slug: "pointer-arithmetic-and-arrays",
  title: "Pointer arithmetic and arrays",
  summary: "Why adding 1 to a pointer moves it by the size of what it points at, why array indexing is really pointer arithmetic, and why an array forgets its length when you pass it to a function.",
  estimatedMinutes: 28,
  reviewStatus: "draft",
  objectives: [
    "Predict where p + n points for pointers of different types.",
    "Explain why a[i] and *(a + i) are the same thing in C.",
    "Explain array decay and always pass a length alongside an array pointer.",
  ],
  prerequisites: ["pointers-and-addresses"],
  blocks: [
    { type: "heading", text: "Why pointer arithmetic exists" },
    { type: "paragraph", text: "Firmware spends much of its time walking through blocks of memory: a buffer of bytes received from a UART, a table of ADC samples, a frame of pixels for a display. C lets you step through memory by adding to a pointer, and it does the size calculation for you. Arrays in C are built directly on this idea, so understanding pointer arithmetic is understanding arrays, and it explains one of C's most dangerous habits: an array does not carry its own length." },
    { type: "key-terms", terms: [
      { term: "Array", meaning: "A fixed number of elements of one type stored next to each other in memory, such as uint16_t samples[8]." },
      { term: "Element", meaning: "One item of an array. samples[0] is the first element; samples[7] is the last of eight." },
      { term: "Pointer arithmetic", meaning: "Adding or subtracting a whole number to a pointer. p + 1 means 'the next element', not 'the next byte'." },
      { term: "Array decay", meaning: "When an array is used in most expressions, including being passed to a function, it turns into a pointer to its first element and loses its length." },
      { term: "Out of bounds", meaning: "Reading or writing an index outside the array, such as samples[8] in an 8-element array. C does not check this." },
      { term: "One past the end", meaning: "The address just after the last element. It is valid to compute and compare, but not to read or write." },
    ] },
    { type: "heading", text: "p + 1 means the next element" },
    { type: "paragraph", text: "When you add 1 to a pointer, C moves it forward by the size of the type it points to. A uint8_t pointer moves 1 byte; a uint32_t pointer moves 4 bytes. This is why the type of a pointer matters so much: it controls both what * reads and how far arithmetic moves." },
    { type: "code", language: "c", filename: "arith.c", code: "#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint8_t  bytes[4] = {10, 20, 30, 40};\n    uint32_t words[4] = {100, 200, 300, 400};\n    uint8_t  *b = bytes;\n    uint32_t *w = words;\n\n    printf(\"b   = %p   w   = %p\\n\", (void *)b, (void *)w);\n    printf(\"b+1 = %p   w+1 = %p\\n\", (void *)(b + 1), (void *)(w + 1));\n    printf(\"*(b+2) = %u   bytes[2] = %u\\n\", (unsigned)*(b + 2), (unsigned)bytes[2]);\n    printf(\"*(w+2) = %u  words[2] = %u\\n\", (unsigned)*(w + 2), (unsigned)words[2]);\n    printf(\"elements between &words[3] and &words[0]: %td\\n\", &words[3] - &words[0]);\n    return 0;\n}\n", caption: "The same + 1 moves a byte pointer by 1 and a word pointer by 4." },
    { type: "code", language: "bash", filename: "terminal", code: "$ gcc -std=c11 -Wall -Wextra arith.c -o arith && ./arith\nb   = 0x7fff28db0884   w   = 0x7fff28db0870\nb+1 = 0x7fff28db0885   w+1 = 0x7fff28db0874\n*(b+2) = 30   bytes[2] = 30\n*(w+2) = 300  words[2] = 300\nelements between &words[3] and &words[0]: 3\n", caption: "A real run. b+1 is one byte further on (...884 to ...885); w+1 is four bytes further on (...870 to ...874). Subtracting two pointers gives a count of elements, not bytes." },
    { type: "heading", text: "Indexing is pointer arithmetic" },
    { type: "paragraph", text: "The C standard defines a[i] as exactly *(a + i): take the address of the first element, move forward i elements, and read what is there. The output above shows *(w+2) and words[2] giving the same 300. So an index is really a distance from the start, which is why the first element is index 0: it is zero elements from the start." },
    { type: "heading", text: "Arrays forget their length" },
    { type: "paragraph", text: "Inside the function where it is declared, sizeof an array gives its full size in bytes. But when you pass an array to a function, only a pointer to its first element is passed. The function has no idea how long the array is. Writing the parameter as uint8_t buf[] does not change this; it is still a pointer, and GCC warns if you take its sizeof." },
    { type: "code", language: "c", filename: "decay.c", code: "#include <stdio.h>\n#include <stdint.h>\n#include <stddef.h>\n\nstatic size_t wrong_count(uint8_t buf[]) {\n    return sizeof(buf);  // GCC warns here (-Wsizeof-array-argument)\n}\n\nint main(void) {\n    uint8_t data[64];\n    printf(\"in main:     sizeof(data) = %zu\\n\", sizeof(data));\n    printf(\"in function: sizeof(buf)  = %zu\\n\", wrong_count(data));\n    return 0;\n}\n", caption: "Run on x86-64 it prints 64 in main and 8 in the function: the function only received an 8-byte pointer. On a 32-bit Cortex-M it would print 4." },
    { type: "paragraph", text: "The cure is a firm habit: whenever you pass an array, pass its length too. Compute the length where the array is declared with sizeof array / sizeof array[0], which still works there because the array has not decayed yet." },
    { type: "code", language: "c", filename: "sum.c", code: "#include <stdint.h>\n#include <stddef.h>\n\n/* Pass the length with the pointer: the array's size is lost when it is passed. */\nuint32_t sum_samples(const uint16_t *samples, size_t count) {\n    uint32_t total = 0;\n    const uint16_t *end = samples + count;   /* one past the last element */\n    for (const uint16_t *p = samples; p < end; p++) {\n        total += *p;\n    }\n    return total;\n}\n\n/* Caller: uint16_t s[5] = {100, 250, 300, 50, 300};\n           sum_samples(s, sizeof s / sizeof s[0]);   returns 1000 */\n", caption: "Walking an array with a pointer up to one past the end. Tested: the five samples shown sum to 1000. const promises the function will not change the samples." },
    { type: "reasoning", title: "How to find where p + n points", points: [
      { claim: "Find the size of the pointed-to type.", explanation: "uint8_t is 1 byte, uint16_t is 2, uint32_t is 4. This is the step size." },
      { claim: "Multiply the step by n.", explanation: "p + n moves n elements, which is n times the step in bytes." },
      { claim: "Add that to the starting address.", explanation: "The result is the address of element n, the same place a[n] would read." },
    ] },
    { type: "worked-example", title: "Addresses in a register table", problem: "A uint32_t pointer regs holds the address 0x40014000. What address does regs + 3 point to, and what about a uint8_t pointer bytes at the same starting address, bytes + 3?", steps: [
      "regs points to uint32_t, which is 4 bytes, so each step is 4 bytes.",
      "regs + 3 is 3 x 4 = 12 bytes on: 0x40014000 + 12 = 0x40014000 + 0xC = 0x4001400C.",
      "bytes points to uint8_t, 1 byte per step, so bytes + 3 is 3 bytes on: 0x40014003.",
    ], answer: "regs + 3 points to 0x4001400C, but bytes + 3 points to 0x40014003. The same + 3 lands in different places because the step size comes from the type. Hardware registers are usually 4 bytes apart, which is why they are reached with 32-bit pointers." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Off-by-one loops such as for (i = 0; i <= count; i++), which touch one element past the end. Taking sizeof of an array parameter, which gives the pointer size. Forgetting that pointer subtraction counts elements, not bytes. Reading through a pointer that has walked past the end of its array." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Because C arrays carry no length and indexing is not checked, a wrong index silently reads or overwrites the memory next to the array. Out-of-bounds writes (CWE-787) are consistently among the most dangerous weakness types in real software, and firmware that parses packets is a common place for them. Passing lengths and checking every index against them is the main defence." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "p + n moves n elements, so the byte distance depends on the pointed-to type.",
      "a[i] is defined as *(a + i); index 0 is the first element.",
      "Arrays decay to pointers when passed, losing their length; always pass a count as well.",
      "Compute an array's length with sizeof array / sizeof array[0] where it is declared.",
    ] },
  ],
  resources: [ref.cRef("array declaration", "language/array"), ref.cRef("pointer declaration", "language/pointer"), ref.cwe(787, "Out-of-bounds Write"), ref.knr],
  assessment: {
    title: "Checkpoint: pointer arithmetic",
    passingPercent: 67,
    questions: [
      { id: "step", type: "numeric", prompt: "A uint16_t pointer holds address 0x1000. What address (in decimal) does p + 5 point to? (0x1000 is 4096.)", unit: "", answer: 4106, relativeTolerance: 0, explanation: "uint16_t is 2 bytes, so p + 5 is 10 bytes on: 4096 + 10 = 4106 (0x100A)." },
      { id: "index", type: "single-choice", prompt: "Which expression always means the same as samples[3]?", options: [
        { id: "a", text: "*(samples + 3)" },
        { id: "b", text: "*samples + 3" },
        { id: "c", text: "&samples + 3" },
      ], correctOptionId: "a", explanation: "C defines a[i] as *(a + i). *samples + 3 adds 3 to the first value instead." },
      { id: "decay", type: "single-choice", prompt: "A function is declared void f(uint8_t buf[]) and called with a 64-byte array. On a 32-bit Cortex-M, what does sizeof(buf) give inside f?", options: [
        { id: "a", text: "64" },
        { id: "b", text: "4, because buf is really a pointer" },
        { id: "c", text: "1" },
      ], correctOptionId: "b", explanation: "The array decays to a pointer when passed; a pointer is 4 bytes on a 32-bit Cortex-M." },
      { id: "count", type: "numeric", prompt: "uint32_t table[12]; What is sizeof table / sizeof table[0]?", unit: "", answer: 12, relativeTolerance: 0, explanation: "sizeof table is 48 bytes and sizeof table[0] is 4, so 48 / 4 = 12 elements." },
    ],
  },
};
