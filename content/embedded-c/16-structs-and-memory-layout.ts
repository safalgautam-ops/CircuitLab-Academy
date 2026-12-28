import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const structsAndMemoryLayout: LessonContent = {
  slug: "structs-and-memory-layout",
  title: "Structs, alignment and padding",
  summary: "How a struct groups related data, why the compiler inserts invisible padding between fields, how field order changes a struct's size, and when packed structs and static asserts are needed.",
  estimatedMinutes: 28,
  reviewStatus: "draft",
  objectives: [
    "Define structs and access their fields directly and through pointers.",
    "Explain alignment and predict where padding goes using sizeof and offsetof.",
    "Reduce padding by ordering fields, and know the trade-offs of packed structs.",
  ],
  prerequisites: ["const-and-function-pointers"],
  blocks: [
    { type: "heading", text: "Why structs matter in firmware" },
    { type: "paragraph", text: "Real data comes in groups: a sensor reading has an ID, a timestamp, a value and a status; a peripheral has a set of registers at fixed offsets; a radio packet has a header with several fields. A struct lets you keep such a group together under one name. But the compiler does not always lay the fields out back to back. It inserts invisible gaps, called padding, so each field sits at an address the processor can read efficiently. If you send a struct over a wire, store it in flash, or overlay it on hardware registers, those gaps suddenly matter a great deal." },
    { type: "key-terms", terms: [
      { term: "Struct", meaning: "A type that groups several named fields, possibly of different types, into one object." },
      { term: "Field (member)", meaning: "One named part of a struct, reached with a dot (r.value) or, through a pointer, an arrow (p->value)." },
      { term: "Alignment", meaning: "The rule that a value of a given type must start at an address that is a multiple of some number, usually its own size." },
      { term: "Padding", meaning: "Unused bytes the compiler adds inside or at the end of a struct so every field is correctly aligned." },
      { term: "offsetof", meaning: "A standard macro from stddef.h that gives the byte position of a field inside a struct." },
      { term: "Packed struct", meaning: "A struct the compiler is told not to pad (a GCC extension), so fields sit back to back." },
      { term: "ABI", meaning: "Application Binary Interface: the platform rules for type sizes, alignment and calling conventions. For Arm this is the AAPCS." },
    ] },
    { type: "heading", text: "Defining and using a struct" },
    { type: "paragraph", text: "Access a field with a dot when you have the struct itself, and with an arrow when you have a pointer to it. p->value is simply shorthand for (*p).value. Passing a pointer to a struct, rather than the struct itself, avoids copying all its bytes, which matters on a small chip." },
    { type: "code", language: "c", filename: "reading.c", code: "#include <stdint.h>\n\nstruct reading {\n    uint32_t timestamp;   /* milliseconds since boot */\n    uint16_t value;       /* raw ADC count */\n    uint8_t  sensor_id;\n    uint8_t  status;\n};\n\n/* Pass a pointer: no copy, and the function can fill in the caller's struct. */\nvoid record(struct reading *r, uint32_t now, uint16_t raw) {\n    r->timestamp = now;   /* same as (*r).timestamp = now */\n    r->value     = raw;\n    r->sensor_id = 3;\n    r->status    = 0;\n}\n", caption: "A struct groups related fields. -> reaches a field through a pointer." },
    { type: "heading", text: "Alignment and padding" },
    { type: "paragraph", text: "Most 32-bit processors read a 4-byte value fastest, or only, when it starts at an address divisible by 4. So the platform's ABI says a uint32_t must be 4-byte aligned, a uint16_t 2-byte aligned, and a uint8_t can go anywhere. Arm's AAPCS, which applies to Cortex-M chips like the RP2350, aligns these types to their own size, as x86 does. When a field would land at a misaligned address, the compiler skips ahead, leaving padding. It may also pad the end so that structs in an array stay aligned." },
    { type: "code", language: "c", filename: "pad.c", code: "#include <stdio.h>\n#include <stdint.h>\n#include <stddef.h>\n\nstruct reading_bad {      /* fields in a careless order */\n    uint8_t  sensor_id;\n    uint32_t timestamp;\n    uint8_t  status;\n    uint16_t value;\n};\n\nstruct reading_good {     /* same fields, largest first */\n    uint32_t timestamp;\n    uint16_t value;\n    uint8_t  sensor_id;\n    uint8_t  status;\n};\n\nint main(void) {\n    printf(\"bad:  sizeof=%zu  offsets id=%zu ts=%zu status=%zu value=%zu\\n\",\n           sizeof(struct reading_bad),\n           offsetof(struct reading_bad, sensor_id), offsetof(struct reading_bad, timestamp),\n           offsetof(struct reading_bad, status), offsetof(struct reading_bad, value));\n    printf(\"good: sizeof=%zu  offsets ts=%zu value=%zu id=%zu status=%zu\\n\",\n           sizeof(struct reading_good),\n           offsetof(struct reading_good, timestamp), offsetof(struct reading_good, value),\n           offsetof(struct reading_good, sensor_id), offsetof(struct reading_good, status));\n    return 0;\n}\n", caption: "Two structs with exactly the same fields in a different order." },
    { type: "code", language: "bash", filename: "terminal", code: "$ gcc -std=c11 -Wall -Wextra pad.c -o pad && ./pad\nbad:  sizeof=12  offsets id=0 ts=4 status=8 value=10\ngood: sizeof=8  offsets ts=0 value=4 id=6 status=7\n", caption: "A real run on x86-64; the same 12 and 8 were confirmed with static asserts for a 32-bit x86 build and for an Arm Cortex-M33 build (arm-none-eabi-gcc). In the bad order, 3 bytes are wasted after sensor_id (so timestamp starts at 4) and 1 byte after status (so value starts at 10)." },
    { type: "table", caption: "Byte layout of struct reading_bad (12 bytes, 4 of them padding)", headers: ["Offset", "0", "1-3", "4-7", "8", "9", "10-11"], rows: [
      ["Contents", "sensor_id", "padding", "timestamp", "status", "padding", "value"],
    ] },
    { type: "callout", tone: "info", title: "Check it on your own target", text: "Alignment rules come from each platform's ABI, so never assume a layout for data that leaves the chip. Put the assumption in the code with a compile-time check, for example _Static_assert(sizeof(struct reading) == 8, \"reading must be 8 bytes\"); and build with your cross-compiler. If the layout differs on that target, the build fails instead of the device misbehaving." },
    { type: "heading", text: "Packed structs" },
    { type: "paragraph", text: "Sometimes the layout is fixed by something outside your program, such as a protocol header whose fields are defined byte by byte. GCC's __attribute__((packed)) removes the padding so the struct matches exactly. It has costs: a packed field can be misaligned, so the compiler must use slower byte-by-byte access, and on processors that cannot read misaligned data, taking a pointer to such a field and using it can fault. For data you send or receive, the safer habit is to build the bytes explicitly with shifts, which the next lesson shows." },
    { type: "code", language: "c", filename: "packed.c", code: "#include <stdint.h>\n\nstruct __attribute__((packed)) frame_header {\n    uint8_t  type;\n    uint32_t length;\n    uint16_t crc;\n};\n\n/* Without packed this struct is 12 bytes; with it, exactly 7. */\n_Static_assert(sizeof(struct frame_header) == 7, \"frame_header must be exactly 7 bytes\");\n", caption: "packed is a GCC extension, not standard C. The static assert passes here; remove packed and GCC stops with: static assertion failed: \"frame_header must be exactly 7 bytes\"." },
    { type: "reasoning", title: "How to predict a struct's layout", points: [
      { claim: "Place fields in order, each at the next aligned address.", explanation: "Start at offset 0. For each field, round the current offset up to a multiple of that field's alignment, then place it there." },
      { claim: "Pad the end to the largest alignment.", explanation: "The total size is rounded up to a multiple of the largest field alignment so that arrays of the struct keep every element aligned." },
      { claim: "Largest-first ordering usually removes padding.", explanation: "Putting 4-byte fields first, then 2-byte, then 1-byte lets each field land on an aligned address naturally." },
    ] },
    { type: "worked-example", title: "Predicting padding by hand", problem: "On a platform where uint32_t aligns to 4 and uint16_t to 2, what is sizeof for struct { uint16_t a; uint32_t b; uint16_t c; }? Can reordering shrink it?", steps: [
      "a (2 bytes) goes at offset 0, filling bytes 0 and 1.",
      "b needs a multiple of 4. The next free offset is 2, so 2 bytes of padding are added and b goes at offset 4 (bytes 4 to 7).",
      "c needs a multiple of 2. Offset 8 is fine, so c fills bytes 8 and 9. That makes 10 bytes so far.",
      "The largest alignment is 4, so the size is rounded up from 10 to 12, adding 2 bytes of tail padding.",
      "Reordered as { uint32_t b; uint16_t a; uint16_t c; }: b at 0, a at 4, c at 6, total 8, already a multiple of 4.",
    ], answer: "12 bytes, of which 4 are padding. Ordering the fields largest first shrinks it to 8 bytes with no padding." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Assuming sizeof a struct is the sum of its fields. Sending a struct's raw bytes over a link or saving them to flash, so padding bytes (which may hold leftover data) and platform-specific layout leak out. Using packed everywhere instead of only where an outside format demands it. Comparing structs with memcmp, which also compares the padding." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Padding bytes are not cleared automatically. If a struct on the stack is copied out whole, for example sent in a reply packet, its padding can carry leftover bytes from earlier stack frames, which has leaked secrets in real systems. Clearing structs before filling them, or serialising field by field, avoids this information leak." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A struct groups fields; use . on a struct and -> through a pointer.",
      "The ABI requires aligned fields, so compilers insert padding; sizeof and offsetof show the real layout.",
      "Ordering fields largest first usually removes padding.",
      "packed matches outside formats exactly but is slower and can fault on misaligned access.",
      "Lock layout assumptions in with _Static_assert, checked on the real target.",
    ] },
  ],
  resources: [ref.cRef("struct declaration", "language/struct"), ref.cRef("offsetof", "types/offsetof"), ref.cRef("objects and alignment", "language/object"), ref.gccManual, ref.knr],
  assessment: {
    title: "Checkpoint: structs and padding",
    passingPercent: 67,
    questions: [
      { id: "arrow", type: "single-choice", prompt: "struct reading *p points to a reading. Which expression reads its value field?", options: [
        { id: "a", text: "p.value" },
        { id: "b", text: "p->value" },
        { id: "c", text: "*p.value" },
      ], correctOptionId: "b", explanation: "-> reaches a field through a pointer; it is shorthand for (*p).value." },
      { id: "size", type: "numeric", prompt: "With 4-byte alignment for uint32_t, what is sizeof struct { uint8_t a; uint32_t b; }?", unit: "bytes", answer: 8, relativeTolerance: 0, explanation: "a at offset 0, 3 bytes of padding, b at offset 4 to 7: 8 bytes in total." },
      { id: "reorder", type: "single-choice", prompt: "What usually reduces padding in a struct?", options: [
        { id: "a", text: "Ordering fields from largest to smallest" },
        { id: "b", text: "Adding more uint8_t fields" },
        { id: "c", text: "Making every field const" },
      ], correctOptionId: "a", explanation: "Largest-first ordering lets each field fall on an aligned address without gaps." },
      { id: "packed", type: "single-choice", prompt: "What is a risk of packed structs?", options: [
        { id: "a", text: "Fields can be misaligned, so access is slower and a pointer to such a field can fault on some processors" },
        { id: "b", text: "They always use more memory" },
        { id: "c", text: "They cannot contain integers" },
      ], correctOptionId: "a", explanation: "Removing padding can leave fields at misaligned addresses." },
    ],
  },
};
