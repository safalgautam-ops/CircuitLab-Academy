import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const readingAnSpiFlashChip: LessonContent = {
  slug: "reading-an-spi-flash-chip",
  title: "Reading an SPI flash chip",
  summary: "How a serial flash chip such as the W25Q32 is read and written: its command set, its status register, its erase blocks and the timing that sets the pace.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Read the JEDEC identity of an SPI flash chip.",
    "Explain why flash must be erased before it is written and what a page program does.",
    "Estimate the time to read, program and erase a region from the datasheet timings.",
  ],
  prerequisites: ["spi-basics-and-clock-modes"],
  blocks: [
    { type: "heading", text: "The chip that holds the firmware" },
    {
      type: "key-terms",
      terms: [
        { term: "Serial flash", meaning: "A flash memory chip that is read and written over SPI rather than a parallel bus." },
        { term: "JEDEC ID", meaning: "A three-byte identity code that names the manufacturer and the device." },
        { term: "Page", meaning: "The largest unit that can be programmed in one operation, commonly 256 bytes." },
        { term: "Sector", meaning: "The smallest unit that can be erased, commonly 4 kB." },
        { term: "Write enable", meaning: "A command that must precede every program or erase, cleared automatically afterwards." },
        { term: "Status register", meaning: "A register whose busy bit tells you when an erase or program has finished." },
        { term: "XIP", meaning: "Execute in place: the processor fetches instructions directly from flash through a cache." },
      ],
    },
    {
      type: "paragraph",
      text: "Almost every small board carries a serial flash chip holding its firmware. It is a simple device from the outside: a handful of SPI commands, a 24-bit address space and a status register. From the inside it has the awkward rules of all flash memory. Bits can be changed from 1 to 0 by programming, but a 0 cannot be turned back into a 1 without erasing a whole sector. That single rule shapes every firmware update and settings scheme in the rest of this path.",
    },
    {
      type: "table",
      caption: "Core commands of a W25Q32JV-class flash chip (check the exact datasheet for yours)",
      headers: ["Command", "Code", "What it does", "Notes"],
      rows: [
        ["Read JEDEC ID", "0x9F", "Returns manufacturer and device bytes", "Works without unlocking"],
        ["Read status", "0x05", "Returns the status register", "Bit 0 is busy"],
        ["Write enable", "0x06", "Sets the write-enable latch", "Needed before every program or erase"],
        ["Read data", "0x03", "Reads bytes from an address", "Slower clock than fast read"],
        ["Fast read", "0x0B", "Reads with a dummy byte", "Supports higher clocks"],
        ["Page program", "0x02", "Writes up to 256 bytes", "Can only clear bits"],
        ["Sector erase", "0x20", "Erases one 4 kB sector", "Sets all bits to 1"],
        ["Chip erase", "0xC7", "Erases the whole chip", "Slow; rarely what you want"],
      ],
    },
    {
      type: "paragraph",
      text: "The bus is mode 0 or mode 3, and almost every transaction follows the same shape. Pull CS low, send one command byte, then the address bytes (usually three, most significant first) and then data. CS must stay low for the whole transaction. Some commands need a dummy byte before data comes back, which gives the chip time to fetch the first byte. The read command sends data from the address onward, wrapping at the end of the chip, so the controller can stream until it raises CS.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Three address bytes reach 16 MB",
      text: "A 24-bit address covers 16 MB (16 x 1024 x 1024 bytes). Larger serial flash parts need a fourth address byte, either as a separate command set or with a mode bit that switches the chip to 32-bit addressing. If a chip larger than 16 MB returns the same data for two different high addresses, check which addressing mode it expects.",
    },
    {
      type: "paragraph",
      text: "Programming is where the rules bite. A page program can set at most 256 bytes and cannot cross a page boundary: if the address is not page-aligned, the write wraps around to the start of the same page. Before programming, the region must have been erased, because programming can only change 1s to 0s. Sending a new value over a byte that was not erased ANDs the two values together, which produces data that is neither the old nor the new value. Every program and erase must be preceded by write enable, and a status read must confirm that the busy bit has cleared before the next command.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Do not judge a program by the clock",
      text: "A page program looks instant on the SPI bus, but the chip is still working internally after CS rises. Issuing the next command too early is ignored. Poll the status register's busy bit, or wait the datasheet's maximum time, before touching the chip again.",
    },
    { type: "heading", text: "Timing" },
    {
      type: "paragraph",
      text: "Reads are limited by the SPI clock. Erases and programs are limited by the flash cells. On a typical 32 Mbit part, a 4 kB sector erase takes tens of milliseconds and a chip erase takes seconds, while a 256-byte page program takes under a millisecond. These numbers are orders of magnitude apart, and they are why firmware update code erases sectors ahead of time and why a settings store writes one small page rather than rewriting a region.",
    },
    {
      type: "paragraph",
      text: "The identity command is the first thing to send to an unknown chip. It requires no address, no write enable and no erase, and it returns the manufacturer and device codes even on a chip whose contents are unreadable. Reading it successfully also proves the wiring, the mode and the clock are right, which separates a bus problem from a content problem.",
    },
    {
      type: "reasoning",
      title: "Estimating an erase and program cycle",
      points: [
        { claim: "Divide the region by the erase block size.", explanation: "A 1 MB region divided into 4 kB sectors is 256 erase operations." },
        { claim: "Multiply by the typical sector erase time.", explanation: "Use the datasheet's typical value for an estimate and its maximum for a worst-case guarantee." },
        { claim: "Add the programming time per page.", explanation: "The same region holds 4096 pages of 256 bytes, each with its own program time." },
      ],
    },
    {
      type: "worked-example",
      title: "How long to rewrite 1 MB",
      problem: "A 1 MB region must be erased and rewritten. The flash uses 4 kB sectors and 256-byte pages. A sector erase takes 45 ms typical and a page program 0.7 ms typical. What is the total time, ignoring SPI transfer time and status polling overhead?",
      steps: [
        "Number of sectors = 1 MB / 4 kB = 1048576 / 4096 = 256 sectors.",
        "Erase time = 256 x 45 ms = 11520 ms = 11.52 s.",
        "Number of pages = 1048576 / 256 = 4096 pages.",
        "Program time = 4096 x 0.7 ms = 2867 ms = 2.87 s.",
        "Total = 11.52 s + 2.87 s = 14.39 s, before any SPI transfer time.",
      ],
      answer: "About 14.4 seconds in the typical case. A worst-case design must use the maximum timings instead, which can multiply the erase time several times over.",
    },
    {
      type: "callout",
      tone: "security",
      title: "The flash is the firmware",
      text: "If you can read the flash chip, you can usually read the device's firmware, and if you can write it, you can change what the device runs. Chip-off and in-circuit dumps of serial flash are the starting point of most hardware security work, which is why read-out protection and encrypted firmware exist.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Serial flash is read and written over SPI with a small command set and a 24-bit address.",
        "Read the JEDEC ID first to prove the bus and identify the part.",
        "Erase sets bits to 1, programming clears bits to 0, so erase before write.",
        "Page programs must not cross page boundaries, and the busy bit must be polled.",
      ],
    },
  ],
  resources: [ref.w25q32, ref.sparkfunSpi, ref.kernelSpi],
  assessment: {
    title: "Checkpoint: SPI flash",
    passingPercent: 67,
    questions: [
      {
        id: "jedec",
        type: "single-choice",
        prompt: "Which command returns the manufacturer and device identity?",
        options: [
          { id: "a", text: "0x9F, read JEDEC ID" },
          { id: "b", text: "0x03, read data" },
          { id: "c", text: "0x06, write enable" },
        ],
        correctOptionId: "a",
        explanation: "0x9F returns three identity bytes without needing an address or an erase.",
      },
      {
        id: "erase",
        type: "single-choice",
        prompt: "Why must a sector be erased before it is programmed?",
        options: [
          { id: "a", text: "Programming can only change 1 bits to 0; erasing sets them back to 1" },
          { id: "b", text: "Erasing makes the chip run faster" },
          { id: "c", text: "Programming sets every bit to 1" },
        ],
        correctOptionId: "a",
        explanation: "Flash programming is a one-way change per bit until the sector is erased.",
      },
      {
        id: "sectors",
        type: "numeric",
        prompt: "How many 4 kB sectors are in a 1 MB region?",
        unit: "sectors",
        answer: 256,
        relativeTolerance: 0,
        explanation: "1048576 / 4096 = 256.",
      },
      {
        id: "busy",
        type: "single-choice",
        prompt: "What should you do after issuing a sector erase?",
        options: [
          { id: "a", text: "Poll the status register until the busy bit clears" },
          { id: "b", text: "Send the next erase immediately" },
          { id: "c", text: "Raise the SPI clock to finish sooner" },
        ],
        correctOptionId: "a",
        explanation: "The chip ignores commands while it is busy, so the controller must wait for the status bit.",
      },
    ],
  },
};
