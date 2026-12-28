import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const unionsEndiannessAndSerialisation: LessonContent = {
  slug: "unions-endianness-and-serialisation",
  title: "Unions, byte order and turning data into bytes",
  summary: "What a union is, how processors differ in the order they store the bytes of a number, and how to pack and unpack multi-byte values portably with shifts when talking to sensors, flash and other devices.",
  estimatedMinutes: 28,
  reviewStatus: "draft",
  objectives: [
    "Explain what a union is and how it differs from a struct.",
    "Explain little-endian and big-endian byte order and identify a CPU's order.",
    "Serialise and deserialise multi-byte values portably using shifts and masks.",
  ],
  prerequisites: ["structs-and-memory-layout"],
  blocks: [
    { type: "heading", text: "Why byte order matters" },
    { type: "paragraph", text: "Memory is made of bytes, but most numbers are bigger than a byte. A 32-bit value takes four bytes, and processors must decide which byte goes first. Inside one chip this never matters, because the same chip always reads its own values back the same way. It matters the moment data leaves the chip: a sensor sends its reading as two bytes, a network protocol defines its fields in a particular order, a file format or flash layout must be read by different hardware. Get the order wrong and 300 becomes 11265. This lesson shows how to handle it correctly every time." },
    { type: "key-terms", terms: [
      { term: "Union", meaning: "A type whose members all share the same memory. Writing one member overwrites the others; its size is that of the largest member." },
      { term: "Endianness (byte order)", meaning: "The order in which a processor stores the bytes of a multi-byte value in memory." },
      { term: "Little-endian", meaning: "The least significant byte is stored first, at the lowest address. x86 PCs and the RP2350's cores are little-endian." },
      { term: "Big-endian", meaning: "The most significant byte is stored first. Common in network protocols, where it is called network byte order." },
      { term: "Serialise", meaning: "Turn a value into a defined sequence of bytes to send or store. Deserialising turns the bytes back into the value." },
      { term: "MSB and LSB", meaning: "Most significant byte (the 'big end', 0x12 in 0x12345678) and least significant byte (0x78)." },
    ] },
    { type: "heading", text: "Unions: one memory, several views" },
    { type: "paragraph", text: "A struct gives each member its own space; a union gives all members the same space. A union of a uint32_t and a uint8_t[4] is just four bytes, which you can read either as one 32-bit word or as four separate bytes. C allows reading a different member from the one last written, but the result depends on how the platform represents values, including its byte order. That makes unions handy for looking inside values on one known chip, and the wrong tool for data that travels between devices." },
    { type: "heading", text: "Little-endian and big-endian" },
    { type: "paragraph", text: "Take the value 0x12345678. A little-endian processor stores its bytes as 78 56 34 12, lowest byte at the lowest address. A big-endian processor stores 12 34 56 78. The RP2350 datasheet states that its Arm Cortex-M33 cores use little-endian data accesses and that its RISC-V Hazard3 cores are always little-endian, so the Pico 2 W is little-endian whichever core you use, just like an x86 PC." },
    { type: "code", language: "c", filename: "endian.c", code: "#include <stdio.h>\n#include <stdint.h>\n#include <string.h>\n\n/* Write a 32-bit value as 4 bytes, most significant first (big-endian, \"network order\").\n   Shifts work the same on every CPU, whatever its own byte order. */\nvoid put_u32_be(uint8_t out[4], uint32_t v) {\n    out[0] = (uint8_t)(v >> 24);\n    out[1] = (uint8_t)(v >> 16);\n    out[2] = (uint8_t)(v >> 8);\n    out[3] = (uint8_t)v;\n}\n\nuint32_t get_u32_be(const uint8_t in[4]) {\n    return ((uint32_t)in[0] << 24) | ((uint32_t)in[1] << 16) |\n           ((uint32_t)in[2] << 8)  |  (uint32_t)in[3];\n}\n\nint main(void) {\n    uint32_t value = 0x12345678;\n    uint8_t mem[4];\n    memcpy(mem, &value, sizeof value);           /* how THIS CPU stores it */\n    printf(\"in memory: %02X %02X %02X %02X\\n\", mem[0], mem[1], mem[2], mem[3]);\n\n    uint8_t wire[4];\n    put_u32_be(wire, value);\n    printf(\"big-endian on the wire: %02X %02X %02X %02X\\n\", wire[0], wire[1], wire[2], wire[3]);\n    printf(\"read back: 0x%08X\\n\", (unsigned)get_u32_be(wire));\n\n    union { uint32_t word; uint8_t bytes[4]; } u = { .word = 0x12345678 };\n    printf(\"union bytes: %02X %02X %02X %02X\\n\", u.bytes[0], u.bytes[1], u.bytes[2], u.bytes[3]);\n    return 0;\n}\n", caption: "Shows the CPU's own byte order (memcpy and union) next to an explicitly defined big-endian byte stream built with shifts." },
    { type: "code", language: "bash", filename: "terminal", code: "$ gcc -std=c11 -Wall -Wextra endian.c -o endian && ./endian\nin memory: 78 56 34 12\nbig-endian on the wire: 12 34 56 78\nread back: 0x12345678\nunion bytes: 78 56 34 12\n", caption: "A real run on a little-endian x86-64 PC. The shift version produces 12 34 56 78 no matter which CPU runs it, which is why it is the portable way to build byte streams." },
    { type: "heading", text: "Why shifts are portable" },
    { type: "paragraph", text: "v >> 24 means 'the top 8 bits of the value', defined by arithmetic, not by how the bytes sit in memory. So put_u32_be produces the same four bytes on a little-endian Pico and on a big-endian machine. memcpy-ing the variable, or reading a union, instead exposes the local byte order, which is exactly what you do not want in a protocol. The rule is simple: when bytes leave the chip, build them with shifts in the order the format defines." },
    { type: "callout", tone: "info", title: "Read the datasheet's byte order", text: "Every device datasheet says which byte comes first. Many I2C sensors send a 16-bit reading as the high byte then the low byte, but some do the opposite, and some registers are spread over several addresses. Always check the register description before combining bytes, then write the combination with shifts that match it." },
    { type: "reasoning", title: "How to combine received bytes into a number", points: [
      { claim: "Find which byte is most significant.", explanation: "The datasheet or protocol says whether the high byte or the low byte arrives first." },
      { claim: "Shift the high byte up and OR in the low byte.", explanation: "For 16 bits: value = (high << 8) | low. Each byte moves to its place by arithmetic, independent of the CPU." },
      { claim: "Widen before shifting.", explanation: "Cast bytes to the result type, e.g. (uint32_t)in[0] << 24, so the shift happens in a type wide enough to hold the result." },
    ] },
    { type: "worked-example", title: "Decoding a 16-bit sensor reading", problem: "A temperature sensor's datasheet says its 16-bit result is sent high byte first. You receive the bytes 0x01 then 0x2C. What is the value? What would you get if you wrongly assumed low byte first?", steps: [
      "High byte first means 0x01 is the most significant byte and 0x2C the least.",
      "value = (0x01 << 8) | 0x2C = 0x0100 | 0x002C = 0x012C.",
      "0x012C in decimal is 1 x 256 + 44 = 300.",
      "Wrong order: (0x2C << 8) | 0x01 = 0x2C01 = 44 x 256 + 1 = 11265.",
    ], answer: "The correct value is 300 (0x012C). Swapping the byte order gives 11265, a typical sign of an endianness bug: the number is wildly wrong but not random." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Casting a byte buffer to a uint32_t pointer and reading it: this depends on byte order and can also fault on misalignment. Sending a struct or union's raw bytes to another device. Forgetting to widen bytes before shifting, so (in[0] << 24) shifts a promoted int and can overflow. Assuming every sensor uses the same byte order." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Parsers that read lengths and counts from packets are a frequent source of firmware vulnerabilities, and byte-order mistakes there turn a small length into a huge one. When you later analyse firmware images and protocol captures, recognising little-endian values in a hex dump (an address like 0x10000234 appearing as 34 02 00 10) is an everyday skill." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A union's members share one block of memory; it shows the CPU's own representation.",
      "Little-endian stores the least significant byte first; x86 and the RP2350 are little-endian.",
      "Build and parse byte streams with shifts in the order the format defines; this works on any CPU.",
      "Check each datasheet for byte order, and widen bytes before shifting.",
    ] },
  ],
  resources: [ref.cRef("union declaration", "language/union"), ref.rp2350Datasheet, ref.cRef("implicit conversions", "language/conversion"), ref.knr],
  assessment: {
    title: "Checkpoint: unions and byte order",
    passingPercent: 67,
    questions: [
      { id: "union-size", type: "numeric", prompt: "What is sizeof a union containing a uint8_t, a uint16_t and a uint32_t member?", unit: "bytes", answer: 4, relativeTolerance: 0, explanation: "All members share the same memory, so the union is as big as its largest member: 4 bytes." },
      { id: "little", type: "single-choice", prompt: "How does a little-endian CPU store 0xAABBCCDD in memory, lowest address first?", options: [
        { id: "a", text: "AA BB CC DD" },
        { id: "b", text: "DD CC BB AA" },
        { id: "c", text: "BB AA DD CC" },
      ], correctOptionId: "b", explanation: "Little-endian stores the least significant byte (DD) at the lowest address." },
      { id: "combine", type: "numeric", prompt: "A sensor sends a 16-bit value high byte first: 0x02 then 0x58. What is the value in decimal?", unit: "", answer: 600, relativeTolerance: 0, explanation: "(0x02 << 8) | 0x58 = 0x0258 = 2 x 256 + 88 = 600." },
      { id: "portable", type: "single-choice", prompt: "What is the portable way to put a uint32_t into a big-endian byte stream?", options: [
        { id: "a", text: "memcpy the variable into the buffer" },
        { id: "b", text: "Shift each byte out explicitly: v >> 24, v >> 16, v >> 8, v" },
        { id: "c", text: "Cast the buffer to uint32_t * and assign" },
      ], correctOptionId: "b", explanation: "Shifts are defined by arithmetic, so they give the same bytes on every CPU." },
    ],
  },
};
