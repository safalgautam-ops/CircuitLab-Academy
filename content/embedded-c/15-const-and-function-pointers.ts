import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const constAndFunctionPointers: LessonContent = {
  slug: "const-and-function-pointers",
  title: "const pointers and function pointers",
  summary: "How const protects data through pointers (and the difference between a pointer to const and a const pointer), and how function pointers give firmware callbacks and command tables.",
  estimatedMinutes: 28,
  reviewStatus: "draft",
  objectives: [
    "Tell apart const uint8_t *p and uint8_t *const p, and use const to protect data.",
    "Declare, assign and call a function pointer, using typedef to keep it readable.",
    "Build a bounds-checked dispatch table and a callback, and explain where a const table is stored.",
  ],
  prerequisites: ["strings-and-buffers"],
  blocks: [
    { type: "heading", text: "Why these two ideas belong together" },
    { type: "paragraph", text: "const and function pointers are both about making firmware safer and more flexible. const lets you promise, and have the compiler enforce, that some data will not change: a lookup table, a received message you only read, a configuration block. Function pointers let code choose at run time which function to call, which is how drivers report events through callbacks and how command interpreters map a command number to the code that handles it. Both appear constantly in vendor SDKs, such as the Raspberry Pi Pico SDK and Espressif's ESP-IDF, so you need to read them fluently." },
    { type: "key-terms", terms: [
      { term: "const", meaning: "A promise that a value will not be changed through this name. The compiler refuses code that breaks the promise." },
      { term: "Pointer to const", meaning: "const uint8_t *p: you cannot change the data through p, but p can point somewhere else." },
      { term: "Const pointer", meaning: "uint8_t *const p: p always points to the same place, but the data there can change." },
      { term: "Function pointer", meaning: "A variable holding the address of a function, so the function can be called through it." },
      { term: "typedef", meaning: "Gives a type a new, shorter name. Used to make function pointer types readable." },
      { term: "Callback", meaning: "A function you hand to other code (such as a driver) so it can call you back when something happens." },
      { term: "Dispatch table", meaning: "An array of function pointers indexed by a number, used to pick the handler for a command." },
    ] },
    { type: "heading", text: "Where const goes changes what it protects" },
    { type: "paragraph", text: "Read the declaration from the variable name outwards. In const uint8_t *p1, the thing pointed to is const: you may move p1, but not write through it. In uint8_t *const p2, p2 itself is const: it can never point elsewhere, but you may write through it. The compiler enforces both." },
    { type: "code", language: "c", filename: "const_demo.nocompile.c", code: "#include <stdint.h>\n\nvoid const_demo(void) {\n    uint8_t a = 1, b = 2;\n    const uint8_t *p1 = &a;   /* pointer to const: cannot change *p1 */\n    uint8_t *const p2 = &a;   /* const pointer: cannot change p2 itself */\n    p1 = &b;                  /* allowed */\n    *p2 = 5;                  /* allowed */\n    *p1 = 3;                  /* error: assignment of read-only location '*p1' */\n    p2 = &b;                  /* error: assignment of read-only variable 'p2' */\n}\n", caption: "The last two lines are rejected. The error messages in the comments are GCC's real output. This block deliberately does not compile." },
    { type: "paragraph", text: "In practice, the most useful form is pointer to const in function parameters. A function declared as uint32_t checksum(const uint8_t *data, size_t len) promises its caller that it will only read the data. That documents intent, lets the compiler catch accidental writes, and allows callers to pass data that really is read-only, such as a table in flash." },
    { type: "heading", text: "Function pointers" },
    { type: "paragraph", text: "A function's name, used without brackets, is its address. You can store that address in a variable and call the function through it. The raw syntax is awkward, so firmware almost always wraps it in a typedef: typedef void (*command_fn)(void); defines command_fn as 'pointer to a function that takes nothing and returns nothing'." },
    { type: "code", language: "c", filename: "dispatch.c", code: "#include <stdio.h>\n#include <stdint.h>\n#include <stddef.h>\n\ntypedef void (*command_fn)(void);    /* a pointer to a function taking nothing, returning nothing */\n\nstatic void led_on(void)  { puts(\"led on\"); }\nstatic void led_off(void) { puts(\"led off\"); }\nstatic void report(void)  { puts(\"report\"); }\n\n/* const: the table cannot be changed at run time. */\nstatic const command_fn commands[] = { led_on, led_off, report };\n#define COMMAND_COUNT (sizeof commands / sizeof commands[0])\n\nvoid dispatch(uint8_t code) {\n    if (code < COMMAND_COUNT) {      /* never call through an unchecked index */\n        commands[code]();\n    } else {\n        puts(\"unknown command\");\n    }\n}\n", caption: "A dispatch table: command code 0, 1 or 2 selects a handler. Tested with codes 0, 2 and 7, it prints led on, report and unknown command." },
    { type: "callout", tone: "info", title: "Where does a const table live?", text: "Built the way bare-metal firmware normally is (not position-independent), GCC puts this const table in .rodata, so it can stay in flash and an accidental write cannot change it. We checked with gcc -fno-pic and objdump: commands is in .rodata. On a Linux PC, programs are usually built position-independent, and the same table lands in .data.rel.ro, a section the loader fixes up and then makes read-only. Same promise, different section, because a table of addresses must be adjusted when a position-independent program loads." },
    { type: "heading", text: "Callbacks" },
    { type: "paragraph", text: "A callback turns the call direction around. A UART driver does not know what your application wants to do with each received byte, so it lets you register a function, and it calls that function whenever a byte arrives. The driver stays generic; your code supplies the behaviour." },
    { type: "code", language: "c", filename: "callback.c", code: "#include <stdint.h>\n#include <stddef.h>\n\ntypedef void (*rx_callback)(uint8_t byte);\n\nstatic rx_callback on_byte = NULL;      /* nothing registered yet */\n\nvoid uart_set_callback(rx_callback cb) {\n    on_byte = cb;\n}\n\n/* Called by the driver when a byte has arrived. */\nvoid uart_byte_received(uint8_t byte) {\n    if (on_byte != NULL) {              /* calling a NULL function pointer crashes */\n        on_byte(byte);\n    }\n}\n", caption: "A minimal callback registration. Your application calls uart_set_callback(my_handler); the driver calls it back for every byte." },
    { type: "reasoning", title: "Why a dispatch table must check its index", points: [
      { claim: "The index often comes from outside.", explanation: "A command code read from a UART or radio packet can be any value the sender chooses, not just 0, 1 or 2." },
      { claim: "An out-of-range index reads past the table.", explanation: "commands[7] reads whatever bytes follow the table and treats them as a function address." },
      { claim: "Calling a garbage address runs garbage code.", explanation: "Jumping to an unintended address crashes the device at best; at worst it runs code the sender chose. The bounds check removes that possibility." },
    ] },
    { type: "worked-example", title: "Tracing a dispatch", problem: "Using the dispatch table above (led_on, led_off, report), what happens for dispatch(1), dispatch(3) and dispatch(255)?", steps: [
      "COMMAND_COUNT is sizeof commands / sizeof commands[0] = 3, so valid codes are 0, 1 and 2.",
      "dispatch(1): 1 < 3, so commands[1]() runs led_off and prints led off.",
      "dispatch(3): 3 is not less than 3, so the else branch prints unknown command. Index 3 would be one past the end.",
      "dispatch(255): also fails the check and prints unknown command, instead of jumping to whatever lies 255 entries past the table.",
    ], answer: "led off, then unknown command twice. The single comparison code < COMMAND_COUNT is what keeps an untrusted command byte from turning into a jump to an arbitrary address." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Putting const in the wrong place and protecting the pointer instead of the data. Casting const away to write to data that really is read-only (in flash this fails or faults). Calling a function pointer that is still NULL. Indexing a function table with an unchecked number. Writing the raw function pointer syntax without a typedef and getting the brackets wrong." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Function pointers stored in writable memory are attractive targets: if a memory bug lets an attacker overwrite one, the next call jumps where the attacker wants. Keeping tables const so they sit in read-only memory, checking every index, and checking callbacks for NULL are simple habits that shut down a whole class of control-flow attacks on firmware." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "const uint8_t *p protects the data; uint8_t *const p protects the pointer.",
      "Use pointer-to-const parameters for data a function only reads.",
      "A function pointer holds a function's address; typedef keeps the syntax readable.",
      "Dispatch tables and callbacks are common firmware patterns; always bounds-check indexes and NULL-check callbacks.",
      "A const table is placed in read-only memory: .rodata in typical firmware builds.",
    ] },
  ],
  resources: [ref.cRef("const type qualifier", "language/const"), ref.cRef("pointer declaration", "language/pointer"), ref.certC, ref.knr],
  assessment: {
    title: "Checkpoint: const and function pointers",
    passingPercent: 67,
    questions: [
      { id: "ptr-const", type: "single-choice", prompt: "Given const uint16_t *p; which statement is allowed?", options: [
        { id: "a", text: "*p = 10;" },
        { id: "b", text: "p = &other;" },
        { id: "c", text: "Neither" },
      ], correctOptionId: "b", explanation: "p points to const data, so writing *p is rejected, but p itself can be moved to point elsewhere." },
      { id: "const-ptr", type: "single-choice", prompt: "Given uint8_t *const q = &a; which statement is rejected by the compiler?", options: [
        { id: "a", text: "*q = 4;" },
        { id: "b", text: "q = &b;" },
        { id: "c", text: "Both are allowed" },
      ], correctOptionId: "b", explanation: "q is a const pointer: it must always point to a, but the data at a can change." },
      { id: "count", type: "numeric", prompt: "A dispatch table holds 6 function pointers. What is the largest command code that passes the check code < COMMAND_COUNT?", unit: "", answer: 5, relativeTolerance: 0, explanation: "Valid indexes are 0 to 5, so 5 is the largest code that passes." },
      { id: "callback", type: "single-choice", prompt: "Why does uart_byte_received check on_byte != NULL before calling it?", options: [
        { id: "a", text: "Calling a NULL function pointer jumps to address 0 and crashes the program" },
        { id: "b", text: "It makes the call faster" },
        { id: "c", text: "C does not allow calling function pointers otherwise" },
      ], correctOptionId: "a", explanation: "If no callback has been registered, calling through NULL is undefined behaviour and usually a crash." },
    ],
  },
};
