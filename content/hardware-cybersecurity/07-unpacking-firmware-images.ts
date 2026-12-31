import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const unpackingFirmwareImages: LessonContent = {
  slug: "unpacking-firmware-images",
  title: "Unpacking firmware images",
  summary: "How to go from a raw dump to something analysable: identify the format, find compressed sections and filesystems, locate the code, and avoid the traps in a misleading image.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Identify a firmware image's format and architecture from its contents.",
    "Find compressed sections and embedded filesystems.",
    "Explain why a dump may not match the processor's view of memory.",
  ],
  prerequisites: ["reading-firmware-over-debug"],
  blocks: [
    { type: "heading", text: "From bytes to structure" },
    {
      type: "key-terms",
      terms: [
        { term: "Firmware image", meaning: "The file containing a device's code and data, often with headers, padding and compressed sections." },
        { term: "Entropy", meaning: "A measure of how random data looks; compressed or encrypted regions have high entropy." },
        { term: "Filesystem", meaning: "A structured way of storing files inside the image, such as SquashFS or JFFS2." },
        { term: "Vector table", meaning: "The table of initial stack pointer and exception addresses at the start of a Cortex-M image." },
        { term: "Load address", meaning: "The address at which the image expects to be executed." },
        { term: "Unpacking", meaning: "Extracting the compressed or structured parts of an image into separate files." },
        { term: "Disassembly", meaning: "Turning machine code back into processor instructions." },
      ],
    },
    {
      type: "paragraph",
      text: "A dump is usually not one clean program. It may start with a bootloader, continue with an application, contain a compressed filesystem and end with configuration or padding. The first pass is to find the boundaries. A file-type tool, a hex dump of the first few hundred bytes and a search for printable strings reveal a lot: a Cortex-M image often has a plausible stack pointer and reset vector in its first eight bytes, a Linux image may contain a kernel header, and a filesystem may have a magic number at a known offset.",
    },
    {
      type: "table",
      caption: "First-pass checks on an unknown image",
      headers: ["Check", "What it shows", "Tool"],
      rows: [
        ["File type and size", "Raw binary, ELF, archive or something else", "file, a hex editor"],
        ["First bytes", "Headers, magic numbers, vector table", "hexdump"],
        ["Strings", "Filenames, URLs, version numbers, messages", "strings"],
        ["Entropy by region", "Compressed or encrypted blocks against plain code", "binwalk, a plotting tool"],
        ["Embedded signatures", "Filesystems, compression streams, bootloader headers", "binwalk"],
        ["Architecture", "Instruction set and endianness", "Ghidra, objdump"],
      ],
    },
    {
      type: "paragraph",
      text: "Entropy is a quick way to segment an image. Code and text have moderate entropy, padding is very low, and compressed or encrypted data is close to random. A plot of entropy across the file shows the boundaries between sections, which tells you where to look for a compression header and where to start disassembling. High entropy is not proof of encryption; a compressed filesystem looks the same, and only extracting it tells you which it was.",
    },
    {
      type: "callout",
      tone: "info",
      title: "The image may not be the memory map",
      text: "A flash dump is a copy of the chip's address space, but the processor may remap, decrypt or decompress parts of it at boot. Code that appears at one offset in the dump can run from a different address. The vector table and the bootloader's load addresses are what tell you where the code expects to be, not the file offset.",
    },
    { type: "heading", text: "Finding the code" },
    {
      type: "paragraph",
      text: "On a Cortex-M device, the first word of the vector table is the initial stack pointer and the second is the reset handler address. Both are usually in SRAM and flash respectively, and the reset address has its least significant bit set to indicate Thumb mode. Reading those two words tells you the load address even when the file has no header. On a Linux-based device, the bootloader and kernel have their own headers, and the filesystem is usually a separate compressed image that must be extracted before its files are visible.",
    },
    {
      type: "paragraph",
      text: "Once the code's load address is known, a disassembler can be pointed at it. Loading the image at the wrong base produces nonsense instructions, so check the first few functions against expected patterns: a reset handler usually sets up the stack, enables a clock and calls a main function. Cross-references from strings to code often locate the interesting functions faster than reading from the entry point, especially in a large image.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not run what you unpack",
      text: "Extracted binaries, scripts and installers may be malicious or may target your analysis machine. Open them in a disassembler, a hex editor or an isolated environment, never by double-clicking. Firmware from an unknown device is untrusted code.",
    },
    {
      type: "reasoning",
      title: "Reading a Cortex-M vector table",
      points: [
        { claim: "Read the first 32-bit word.", explanation: "It is the initial stack pointer, which usually points into SRAM." },
        { claim: "Read the second word.", explanation: "It is the reset handler address, usually in flash, with bit 0 set for Thumb mode." },
        { claim: "Clear bit 0 to get the instruction address.", explanation: "The processor uses the bit as a mode flag, not as part of the address." },
      ],
    },
    {
      type: "worked-example",
      title: "Finding the reset handler",
      problem: "A dump starts with the words 0x20001000 and 0x08000101. What do they mean, and where is the reset handler?",
      steps: [
        "The first word, 0x20001000, is the initial stack pointer, pointing 4096 bytes into SRAM.",
        "The second word, 0x08000101, is the reset vector with the Thumb bit set.",
        "Clear bit 0: 0x08000101 & ~1 = 0x08000100.",
        "The reset handler is at 0x08000100, in the flash region that starts at 0x08000000.",
      ],
      answer: "The stack starts at 0x20001000 and the reset handler runs from 0x08000100. The file offset of that address depends on where the flash window begins in the dump.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Unpacking is analysis, not authorisation",
      text: "Extracting a filesystem or disassembling code is within the scope only if the device and the data are authorised. Keep extracted files with the original evidence, record the tools and versions used, and handle anything sensitive as you would the firmware itself.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Firmware images mix code, headers, compressed data and padding.",
        "Use file type, strings, entropy and signature scanning to find the structure.",
        "The file offset is not the load address; the vector table or headers give the real one.",
        "Treat extracted code as untrusted and analyse it in a disassembler, not by running it.",
      ],
    },
  ],
  resources: [ref.binwalk, ref.ghidra, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: unpacking firmware",
    passingPercent: 67,
    questions: [
      {
        id: "entropy",
        type: "single-choice",
        prompt: "What does a region of very high entropy usually indicate?",
        options: [
          { id: "a", text: "Compressed or encrypted data" },
          { id: "b", text: "Erased flash" },
          { id: "c", text: "Plain text strings" },
        ],
        correctOptionId: "a",
        explanation: "Compression and encryption both produce near-random data, unlike code or padding.",
      },
      {
        id: "vector",
        type: "numeric",
        prompt: "A Cortex-M reset vector reads 0x08000101. What address does the reset handler start at, in hexadecimal? Answer with the decimal value of that address.",
        unit: "address",
        answer: 134217984,
        relativeTolerance: 0,
        explanation: "Clear bit 0 to get 0x08000100, which is 134217984 in decimal.",
      },
      {
        id: "offset",
        type: "single-choice",
        prompt: "Why can a file offset differ from the address code runs at?",
        options: [
          { id: "a", text: "The bootloader may copy or remap sections before execution" },
          { id: "b", text: "Files always start at address zero" },
          { id: "c", text: "The processor ignores addresses" },
        ],
        correctOptionId: "a",
        explanation: "Loading, remapping and decompression change where code ends up in the address space.",
      },
      {
        id: "safety",
        type: "single-choice",
        prompt: "How should an extracted binary be examined?",
        options: [
          { id: "a", text: "In a disassembler or isolated environment, never by running it normally" },
          { id: "b", text: "By double-clicking it to see what happens" },
          { id: "c", text: "By installing it on the analysis laptop" },
        ],
        correctOptionId: "a",
        explanation: "Firmware from an unknown device is untrusted and may be malicious.",
      },
    ],
  },
};
