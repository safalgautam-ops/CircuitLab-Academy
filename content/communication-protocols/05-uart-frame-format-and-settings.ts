import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const uartFrameFormatAndSettings: LessonContent = {
  slug: "uart-frame-format-and-settings",
  title: "UART frame format and common settings",
  summary: "The settings every UART link must share, what happens when they do not match, and how flow control and breaks fit into the frame.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Read and write UART settings in the usual shorthand, such as 115200 8N1.",
    "Choose parity and stop bits for a given link and explain the cost.",
    "Recognise framing, parity and overrun errors from their symptoms.",
  ],
  prerequisites: ["baud-rate-and-framing"],
  blocks: [
    { type: "heading", text: "One line of settings" },
    {
      type: "key-terms",
      terms: [
        { term: "8N1", meaning: "Eight data bits, no parity, one stop bit. The most common UART setting." },
        { term: "Framing error", meaning: "The stop bit was not high when the receiver expected it, usually because the rates or settings differ." },
        { term: "Parity error", meaning: "The received parity bit does not match the data, so a bit changed in transit." },
        { term: "Overrun", meaning: "A new byte arrived before the receiver read the previous one, so data was lost." },
        { term: "Flow control", meaning: "A way for the receiver to tell the sender to pause, using RTS and CTS wires or special characters." },
        { term: "Break", meaning: "The line held low for longer than a frame, used as a signal rather than as data." },
      ],
    },
    {
      type: "paragraph",
      text: "Two UARTs can exchange bytes only if they agree on four things: the bit rate, the number of data bits, the parity setting and the number of stop bits. Engineers write the last three as a short code. 8N1 means eight data bits, no parity and one stop bit. 8E1 means eight data bits, even parity and one stop bit. 7E1 was common with old terminals, which used seven bits for ASCII and one for parity.",
    },
    {
      type: "table",
      caption: "Common UART settings and their cost per byte",
      headers: ["Setting", "Data bits", "Parity bit", "Stop bits", "Bits per frame", "Byte rate at 115200"],
      rows: [
        ["8N1", "8", "0", "1", "10", "11520 B/s"],
        ["8E1", "8", "1", "1", "11", "10472 B/s"],
        ["8N2", "8", "0", "2", "11", "10472 B/s"],
        ["8E2", "8", "1", "2", "12", "9600 B/s"],
        ["7E1", "7", "1", "1", "10", "11520 frames/s, 7 data bits each"],
      ],
    },
    {
      type: "paragraph",
      text: "Adding parity or a second stop bit costs bandwidth. At 115200 baud, moving from 8N1 to 8E2 cuts the useful byte rate from 11520 to 9600 bytes per second, a loss of about 17 percent. Parity catches single-bit errors but cannot correct them, so a link that needs real protection uses a CRC in software or a protocol with a checksum, such as the packet formats used by bootloaders.",
    },
    { type: "heading", text: "When the settings do not match" },
    {
      type: "paragraph",
      text: "A mismatch produces characteristic symptoms. If the sender uses 115200 and the receiver 9600, the receiver sees the fast start bit and then samples the same bit many times, so it usually reports framing errors and prints nothing readable. If the data bits differ, for example 7E1 against 8N1, the receiver may print plausible but wrong characters, because the parity bit lands where a data bit was expected. If only the parity setting differs, a receiver with parity checking enabled reports parity errors on roughly half the bytes, while a receiver with parity disabled may appear to work.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Idle high, start low",
      text: "Between frames the line is high. The falling edge of the start bit begins the frame, and the receiver restarts its bit timing from that edge. This is why an unplugged or idle link reads as a constant high level, and why a short to ground makes the receiver see endless start bits and framing errors.",
    },
    {
      type: "paragraph",
      text: "Flow control exists because a microcontroller can receive bytes faster than its software can process them. Hardware flow control uses two extra wires: the receiver lowers RTS to say it is ready, and the sender waits for CTS before transmitting. Software flow control sends XON and XOFF characters inside the data stream, which is simpler but can collide with binary data. Many small links use neither and instead keep messages short enough that the receive buffer never overflows.",
    },
    {
      type: "reasoning",
      title: "Choosing frame settings",
      points: [
        { claim: "Start from what both ends support.", explanation: "Most microcontrollers and USB adapters support 8N1 at any common rate; parity and two stop bits are less consistently supported." },
        { claim: "Add protection only where it buys something.", explanation: "Parity catches single-bit errors on a noisy wire, but a CRC in the protocol catches far more and costs less bandwidth." },
        { claim: "Count the bits before promising a transfer time.", explanation: "Every added bit slows every byte, and the effect is easy to underestimate at high volume." },
      ],
    },
    {
      type: "worked-example",
      title: "The cost of 8E2",
      problem: "A firmware update sends 8192 bytes over a 115200 baud link. Compare the transfer time with 8N1 and with 8E2 framing.",
      steps: [
        "8N1 uses 1 start + 8 data + 1 stop = 10 bits per byte, so 8192 x 10 = 81920 bits.",
        "Time with 8N1 = 81920 / 115200 s = 0.711 s.",
        "8E2 uses 1 start + 8 data + 1 parity + 2 stop = 12 bits per byte, so 8192 x 12 = 98304 bits.",
        "Time with 8E2 = 98304 / 115200 s = 0.853 s.",
        "The difference is 0.142 s, about 20 percent longer, for protection that a CRC would provide more strongly.",
      ],
      answer: "8N1 takes about 0.71 s and 8E2 about 0.85 s. The extra parity and stop bit make the update 20 percent slower.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Reading a boot log",
      text: "A boot log that appears as garbage at every baud rate is often wired to the wrong pin, not set to the wrong rate. A log that is readable but has occasional wrong characters usually points to a marginal ground or a rate error; a log that is completely absent points to the wiring, the pin function or the adapter.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Both ends must agree on rate, data bits, parity and stop bits.",
        "8N1 is the default; parity and extra stop bits add overhead without correcting errors.",
        "Framing errors usually mean a rate or setting mismatch; overruns mean the software was too slow.",
        "Hardware flow control prevents overruns but needs two more wires.",
      ],
    },
  ],
  resources: [ref.sparkfunSerial, ref.kernelSerial, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: UART settings",
    passingPercent: 67,
    questions: [
      {
        id: "shorthand",
        type: "single-choice",
        prompt: "What does 8E1 mean?",
        options: [
          { id: "a", text: "Eight data bits, even parity, one stop bit" },
          { id: "b", text: "Eight data bits, no parity, one stop bit" },
          { id: "c", text: "Eight data bits, even parity, one start bit" },
        ],
        correctOptionId: "a",
        explanation: "The letters give the parity (E for even) and the digit gives the stop bits.",
      },
      {
        id: "bits",
        type: "numeric",
        prompt: "How many bits are in one 8E2 frame?",
        unit: "bits",
        answer: 12,
        relativeTolerance: 0,
        explanation: "1 start + 8 data + 1 parity + 2 stop = 12 bits.",
      },
      {
        id: "framing",
        type: "single-choice",
        prompt: "A receiver reports framing errors on most bytes. What is the most likely cause?",
        options: [
          { id: "a", text: "The bit rate or frame settings differ between the two ends" },
          { id: "b", text: "The data contains too many 1 bits" },
          { id: "c", text: "The receive buffer is too large" },
        ],
        correctOptionId: "a",
        explanation: "A stop bit in the wrong place is what a rate or framing mismatch produces.",
      },
      {
        id: "time",
        type: "numeric",
        prompt: "How long does 1000 bytes take at 115200 baud with 8E1 framing? Give your answer in milliseconds.",
        unit: "ms",
        answer: 95.5,
        relativeTolerance: 0.02,
        explanation: "11 bits per byte gives 11000 bits; 11000 / 115200 s = 0.0955 s = 95.5 ms.",
      },
    ],
  },
};
