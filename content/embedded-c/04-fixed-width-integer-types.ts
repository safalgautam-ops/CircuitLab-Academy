import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const fixedWidthIntegerTypes: LessonContent = {
  slug: "fixed-width-integer-types",
  title: "Integer types and stdint.h",
  summary: "Why the size of int is not fixed, how to use uint8_t and friends from stdint.h, and how signedness and overflow bite in firmware.",
  estimatedMinutes: 25,
  reviewStatus: "draft",
  objectives: [
    "Explain why plain int can be a different size on different chips.",
    "Choose the right fixed-width type (uint8_t, int32_t, and so on) for a job.",
    "Predict what happens when an unsigned integer overflows or wraps.",
  ],
  prerequisites: ["program-structure-and-storage"],
  blocks: [
    { type: "heading", text: "Why integer sizes matter on hardware" },
    { type: "paragraph", text: "On a PC you rarely think about how many bytes an int takes. On a microcontroller you must, because memory is scarce, because hardware registers are an exact width, and because sending a number to another chip means sending an exact number of bytes. C's built-in types like int and long do not have fixed sizes, so firmware uses the fixed-width types from stdint.h instead. Getting this wrong leads to values that silently wrap around or get truncated, which are some of the hardest bugs to find." },
    { type: "key-terms", terms: [
      { term: "Bit and byte", meaning: "A bit is a single 0 or 1. A byte is 8 bits and can hold 256 different values (0 to 255 unsigned)." },
      { term: "Width", meaning: "How many bits a number uses: 8, 16, 32 or 64. Width sets the range of values it can hold." },
      { term: "Signed", meaning: "Can be negative or positive. One bit is spent on the sign, so the positive range is smaller." },
      { term: "Unsigned", meaning: "Zero or positive only. All bits count toward the value, so the top value is larger." },
      { term: "stdint.h", meaning: "A standard header giving exact-width types: uint8_t, int16_t, uint32_t, and so on." },
      { term: "Overflow / wrap", meaning: "What happens when a value goes past the top (or bottom) of its range." },
    ] },
    { type: "heading", text: "Plain int is not a fixed size" },
    { type: "paragraph", text: "The C standard only promises minimum sizes: int is at least 16 bits, long at least 32. On a small 8-bit AVR an int is 16 bits; on an Arm Cortex-M it is 32 bits. So code that assumes int holds a 20-bit sensor reading works on Arm and quietly fails on AVR. The fix is to say exactly what you mean with stdint.h." },
    { type: "code", language: "c", filename: "sizes.c", code: "#include <stdint.h>\n\nuint8_t  brightness;   // exactly 8 bits,  0 .. 255\nint16_t  temperature;  // exactly 16 bits, -32768 .. 32767\nuint32_t tick_count;   // exactly 32 bits, 0 .. 4294967295\n\nvoid light_all(void) {\n    // Plain int is fine for a small loop counter where the size does not matter:\n    for (int i = 0; i < 8; i++) {\n        brightness = (uint8_t)(brightness + 1);\n    }\n}\n", caption: "stdint.h types state the width and signedness exactly, so the code behaves the same on every chip." },
    { type: "table", caption: "Common fixed-width types and their ranges", headers: ["Type", "Bits", "Range"], rows: [
      ["uint8_t", "8", "0 to 255"],
      ["int8_t", "8", "-128 to 127"],
      ["uint16_t", "16", "0 to 65,535"],
      ["int16_t", "16", "-32,768 to 32,767"],
      ["uint32_t", "32", "0 to 4,294,967,295"],
      ["int32_t", "32", "-2,147,483,648 to 2,147,483,647"],
    ] },
    { type: "heading", text: "Signedness and the char trap" },
    { type: "paragraph", text: "Whether plain char is signed or unsigned is up to the compiler. On many Arm toolchains char is unsigned; on x86 it is usually signed. So a byte read from a sensor and stored in a plain char can read as 200 on one chip and as -56 on another. For raw bytes, use uint8_t. Reserve char for actual text." },
    { type: "heading", text: "Overflow: unsigned wraps, signed is undefined" },
    { type: "paragraph", text: "An unsigned integer that goes above its top value wraps around to zero, by a clear rule (arithmetic is done modulo 2 to the power of its width). This is predictable and sometimes useful, for example a free-running timer counter. A signed integer that overflows is different: the C standard calls it undefined behaviour, so you must never rely on it. Keep counters and bit work unsigned." },
    { type: "code", language: "c", filename: "overflow.c", code: "#include <stdint.h>\n\nvoid wrap_demo(void) {\n    uint8_t x = 250;\n    x = x + 10;        // 260 does not fit in 8 bits; x wraps to 260 - 256 = 4\n\n    uint8_t count = 0;\n    count = count - 1; // unsigned underflow wraps to 255\n    (void)x;\n    (void)count;\n}\n", caption: "Unsigned overflow and underflow wrap around in a defined way: modulo 256 for an 8-bit value." },
    { type: "reasoning", title: "Why width and signedness must be chosen on purpose", points: [
      { claim: "The range must fit the data.", explanation: "A value stored in a type too small silently loses its top bits, so a 300 stored in a uint8_t becomes 44." },
      { claim: "Hardware registers have an exact width.", explanation: "A 32-bit peripheral register must be read and written as a 32-bit value, so the type has to match the hardware." },
      { claim: "Signed overflow is undefined, unsigned wrap is defined.", explanation: "So counting, masking and timer maths use unsigned types, where the behaviour is specified." },
    ] },
    { type: "worked-example", title: "A sensor reading that goes wrong", problem: "A 10-bit ADC gives values 0 to 1023. A beginner stores the reading in a uint8_t. The real reading is 900, but the program sees 132. What happened, and what type should be used?", steps: [
      "A uint8_t holds only 0 to 255, so 900 does not fit.",
      "The value is kept modulo 256: 900 - 3 times 256 = 900 - 768 = 132.",
      "The top bits were thrown away, turning 900 into 132.",
    ], answer: "The reading was truncated to 8 bits. Store a 10-bit reading in a uint16_t, which holds up to 65,535, so 900 fits exactly." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Using plain int or char where the width matters. Storing a value that is too big for the type and losing the top bits. Using a signed type for a counter and hitting undefined overflow. Comparing a signed and an unsigned value, where the signed one is converted to unsigned and a negative number becomes huge." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Integer overflow and truncation are a classic source of firmware vulnerabilities. A length field that overflows, or a size truncated into a smaller type, can make a program allocate too little memory and then write past it. Choosing correct widths and checking arithmetic is a security control, not just tidiness." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Plain int and char do not have fixed sizes; use stdint.h types when the width matters.",
      "Pick a type whose range fits the data and whose width matches any hardware register.",
      "Unsigned overflow wraps in a defined way; signed overflow is undefined, so keep counters and bit work unsigned.",
      "Use uint8_t for raw bytes; keep char for text.",
    ] },
  ],
  resources: [ref.cRef("integer types (stdint.h)", "types/integer"), ref.knr, ref.gccManual],
  assessment: {
    title: "Checkpoint: integer types",
    passingPercent: 67,
    questions: [
      { id: "trunc", type: "numeric", prompt: "A uint8_t holds the value 200 and you add 100. What value does it hold afterwards? (It wraps modulo 256.)", unit: "", answer: 44, relativeTolerance: 0, explanation: "300 does not fit in 8 bits, so it wraps: 300 - 256 = 44." },
      { id: "why-stdint", type: "single-choice", prompt: "Why do firmware projects prefer uint32_t over plain int?", options: [
        { id: "a", text: "int can be a different number of bits on different chips, while uint32_t is always 32 bits" },
        { id: "b", text: "int cannot store positive numbers" },
        { id: "c", text: "uint32_t runs faster on every processor" },
      ], correctOptionId: "a", explanation: "The width of int varies by platform; the stdint.h types fix the width so behaviour is portable." },
      { id: "signed", type: "single-choice", prompt: "Which statement is true about overflow?", options: [
        { id: "a", text: "Signed overflow wraps safely; unsigned overflow is undefined" },
        { id: "b", text: "Unsigned overflow wraps in a defined way; signed overflow is undefined behaviour" },
        { id: "c", text: "Both are always safe" },
      ], correctOptionId: "b", explanation: "Unsigned arithmetic is modulo 2^width; signed overflow is undefined, so keep counters unsigned." },
    ],
  },
};
