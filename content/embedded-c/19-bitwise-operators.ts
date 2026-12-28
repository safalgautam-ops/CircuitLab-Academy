import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const bitwiseOperators: LessonContent = {
  slug: "bitwise-operators",
  title: "Bitwise operators",
  summary: "The six operators that work on individual bits (AND, OR, XOR, NOT and the two shifts), why firmware is full of them, and the precedence and signed-shift traps that catch everyone.",
  estimatedMinutes: 26,
  reviewStatus: "draft",
  objectives: [
    "Apply &, |, ^, ~, << and >> to binary values and predict the results.",
    "Explain why hardware registers make bitwise operations essential in firmware.",
    "Avoid the precedence trap with & and the undefined signed shift.",
  ],
  prerequisites: ["binary-and-hex", "fixed-width-integer-types"],
  blocks: [
    { type: "heading", text: "Why firmware works with single bits" },
    { type: "paragraph", text: "A microcontroller controls its hardware through registers: 32-bit words where each bit, or small group of bits, switches one feature on or off. Bit 3 of a pad register might enable a pull-up resistor; bit 6 might enable the input; bits 5 and 4 together might choose the drive strength. To change one feature without disturbing the others you must work on individual bits, and C's bitwise operators are how you do it. You met binary and hexadecimal in Electronics Foundations; this course puts them to work." },
    { type: "key-terms", terms: [
      { term: "Bit position", meaning: "The place of a bit in a value, counted from 0 at the right (least significant). Bit 7 is the leftmost bit of a byte." },
      { term: "AND (&)", meaning: "Result bit is 1 only if both input bits are 1. Used to clear bits and to test them." },
      { term: "OR (|)", meaning: "Result bit is 1 if either input bit is 1. Used to set bits." },
      { term: "XOR (^)", meaning: "Result bit is 1 if the input bits differ. Used to toggle bits." },
      { term: "NOT (~)", meaning: "Flips every bit: 1 becomes 0 and 0 becomes 1." },
      { term: "Shift (<< and >>)", meaning: "Moves all bits left or right by a number of places; bits shifted out are lost, zeros come in (for unsigned values)." },
    ] },
    { type: "heading", text: "The six operators side by side" },
    { type: "paragraph", text: "Bitwise operators act on each bit position separately, like a row of tiny logic gates: & is an AND gate per bit, | an OR gate, ^ an XOR gate, and ~ a NOT gate. The program below prints each result in hexadecimal and binary." },
    { type: "code", language: "c", filename: "bits.c", code: "#include <stdio.h>\n#include <stdint.h>\n\nstatic void bin8(const char *label, uint8_t v) {\n    printf(\"%-10s 0x%02X  \", label, (unsigned)v);\n    for (int i = 7; i >= 0; i--) putchar((v >> i) & 1u ? '1' : '0');\n    putchar('\\n');\n}\n\nint main(void) {\n    uint8_t a = 0xCA;   /* 1100 1010 */\n    uint8_t b = 0x0F;   /* 0000 1111 */\n    bin8(\"a\", a);\n    bin8(\"b\", b);\n    bin8(\"a & b\", (uint8_t)(a & b));\n    bin8(\"a | b\", (uint8_t)(a | b));\n    bin8(\"a ^ b\", (uint8_t)(a ^ b));\n    bin8(\"~a\", (uint8_t)~a);\n    bin8(\"a << 2\", (uint8_t)(a << 2));\n    bin8(\"a >> 2\", (uint8_t)(a >> 2));\n    return 0;\n}\n", caption: "Each result is cast back to uint8_t because integer promotion does the work in int." },
    { type: "code", language: "bash", filename: "terminal", code: "$ gcc -std=c11 -Wall -Wextra bits.c -o bits && ./bits\na          0xCA  11001010\nb          0x0F  00001111\na & b      0x0A  00001010\na | b      0xCF  11001111\na ^ b      0xC5  11000101\n~a         0x35  00110101\na << 2     0x28  00101000\na >> 2     0x32  00110010\n", caption: "A real run. AND kept only the low four bits of a, OR forced them to 1, XOR flipped them, and the shifts moved every bit two places." },
    { type: "heading", text: "Shifts build masks" },
    { type: "paragraph", text: "Shifting 1 left by n places gives a value with only bit n set: 1u << 3 is 0b1000, which is 8. This is how firmware names bits: #define PAD_PUE (1u << 3) reads as 'the bit at position 3'. Shifting right divides an unsigned value by a power of two and is also used to move a field of bits down to position 0 so you can read it as a number." },
    { type: "callout", tone: "warning", title: "Always shift unsigned values", text: "1 << 31 shifts a signed int into its sign bit, which is undefined behaviour in C. Compiled with -fsanitize=undefined it reports: left shift of 1 by 31 places cannot be represented in type 'int'. Write 1u << 31 instead; the u makes it unsigned and the result is the well-defined 0x80000000. The same applies to right shifts: shifting a negative signed value right is implementation-defined, so use unsigned types for bit work." },
    { type: "heading", text: "The precedence trap" },
    { type: "paragraph", text: "In C, the comparison operators bind more tightly than &, ^ and |. So x & 1 == 0 means x & (1 == 0), which is x & 0, which is always 0. It looks like an even-number test but never returns true. GCC warns about it with -Wall: suggest parentheses around comparison in operand of '&'. The cure is to always bracket bitwise expressions." },
    { type: "code", language: "c", filename: "prec.c", code: "#include <stdint.h>\n\nint is_even_wrong(uint32_t x) {\n    return x & 1 == 0;   // GCC warns here (-Wparentheses)\n}\n\nint is_even_right(uint32_t x) {\n    return (x & 1u) == 0;\n}\n/* Tested: is_even_wrong(4) returns 0, is_even_right(4) returns 1. */\n", caption: "Brackets around every bitwise expression avoid the trap entirely." },
    { type: "reasoning", title: "How to work out a bitwise result by hand", points: [
      { claim: "Write both values in binary, lined up.", explanation: "Hexadecimal converts four bits per digit, so 0xCA is 1100 1010 and 0x0F is 0000 1111." },
      { claim: "Apply the operator to each column separately.", explanation: "There are no carries between columns: each bit position is its own small logic gate." },
      { claim: "Convert the result back to hexadecimal.", explanation: "Group the result bits in fours and translate each group into one hex digit." },
    ] },
    { type: "worked-example", title: "Combining two status bytes", problem: "A sensor reports status = 0x5C (0101 1100). Bit 2 means 'data ready' and bit 6 means 'error'. What are status & 0x04, status & 0x40, status | 0x01 and status ^ 0xFF?", steps: [
      "status & 0x04: 0101 1100 AND 0000 0100 = 0000 0100 = 0x04, which is non-zero, so 'data ready' is set.",
      "status & 0x40: 0101 1100 AND 0100 0000 = 0100 0000 = 0x40, non-zero, so 'error' is also set.",
      "status | 0x01: 0101 1100 OR 0000 0001 = 0101 1101 = 0x5D (bit 0 is now set).",
      "status ^ 0xFF: flipping every bit of 0101 1100 gives 1010 0011 = 0xA3, the same as ~status for a byte.",
    ], answer: "0x04 (data ready), 0x40 (error), 0x5D and 0xA3. AND with a one-bit mask tests that bit; OR sets bits; XOR with all ones inverts every bit." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Security settings in chips are often single bits: a bit that disables debug access, a bit that locks a flash region, a bit that turns on secure boot. Reading datasheets and firmware in later paths means reading exactly these masks and shifts, and a single wrong bit can leave a protection switched off." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "& clears and tests bits, | sets them, ^ toggles them, ~ inverts all of them.",
      "1u << n makes a mask with only bit n set; shifts also move fields to position 0.",
      "Shift unsigned values only: 1 << 31 on a signed int is undefined behaviour.",
      "Bracket bitwise expressions: comparisons bind tighter than &, ^ and |.",
    ] },
  ],
  resources: [ref.cRef("arithmetic and bitwise operators", "language/operator_arithmetic"), ref.cRef("operator precedence", "language/operator_precedence"), ref.knr, ref.gccInstrumentation],
  assessment: {
    title: "Checkpoint: bitwise operators",
    passingPercent: 67,
    questions: [
      { id: "and", type: "single-choice", prompt: "What is 0xF0 & 0x3C?", options: [
        { id: "a", text: "0x30" },
        { id: "b", text: "0xFC" },
        { id: "c", text: "0xCC" },
      ], correctOptionId: "a", explanation: "1111 0000 AND 0011 1100 = 0011 0000 = 0x30." },
      { id: "shift", type: "numeric", prompt: "What is the decimal value of 1u << 5?", unit: "", answer: 32, relativeTolerance: 0, explanation: "Shifting 1 left by 5 places gives 0b100000, which is 32." },
      { id: "xor", type: "single-choice", prompt: "Which operator toggles bits that are set in a mask, leaving the others unchanged?", options: [
        { id: "a", text: "&" },
        { id: "b", text: "|" },
        { id: "c", text: "^" },
      ], correctOptionId: "c", explanation: "XOR with a 1 flips a bit; XOR with a 0 leaves it unchanged." },
      { id: "prec", type: "single-choice", prompt: "What does x & 1 == 0 actually compute in C?", options: [
        { id: "a", text: "(x & 1) == 0, an even test" },
        { id: "b", text: "x & (1 == 0), which is always 0" },
        { id: "c", text: "A compile error" },
      ], correctOptionId: "b", explanation: "== binds tighter than &, so the comparison happens first. Bracket bitwise expressions." },
    ],
  },
};
