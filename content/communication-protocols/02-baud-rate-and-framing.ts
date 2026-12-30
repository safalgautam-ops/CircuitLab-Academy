import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const baudRateAndFraming: LessonContent = {
  slug: "baud-rate-and-framing",
  title: "Baud rate, bit time and framing",
  summary: "How fast an asynchronous link runs, what one bit costs in time, how a UART frame is built, and how to work out how long a transfer will take.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Convert between baud rate and bit time.",
    "Describe the bits in a UART frame and explain what each one is for.",
    "Calculate the time to send a block of bytes at a given baud rate and framing.",
  ],
  prerequisites: ["synchronous-and-asynchronous-links"],
  blocks: [
    { type: "heading", text: "Bits per second" },
    {
      type: "key-terms",
      terms: [
        { term: "Baud rate", meaning: "The number of signal changes per second on the line. For a UART each symbol is one bit, so the baud rate equals the bit rate." },
        { term: "Bit time", meaning: "How long one bit lasts on the wire, the reciprocal of the bit rate." },
        { term: "Frame", meaning: "One complete unit of transmission: start bit, data bits, optional parity and stop bits." },
        { term: "Start bit", meaning: "A low level that marks the beginning of a frame and lets the receiver restart its timing." },
        { term: "Stop bit", meaning: "A high level that marks the end of a frame and gives the receiver time to prepare for the next start bit." },
        { term: "Parity", meaning: "One extra bit that makes the number of 1s in the data even or odd, so a single flipped bit can be detected." },
        { term: "Overhead", meaning: "Bits sent that carry no data, such as the start, parity and stop bits." },
      ],
    },
    {
      type: "paragraph",
      text: "The baud rate fixes the width of every bit. At 115200 baud one bit lasts 1 / 115200 seconds, about 8.68 microseconds. Both ends must generate that rate within a few percent, because the receiver's sampling point drifts away from the middle of each bit as a frame goes on. Microcontrollers usually generate the rate by dividing a peripheral clock, so the achievable rates are not exact and the error is quoted in the datasheet; a common rule is to stay below about 2 percent total error.",
    },
    {
      type: "paragraph",
      text: "Strictly, baud counts signal changes per second and bit rate counts bits per second. They are the same number on a UART because each change carries exactly one bit. A modem that sends four bits at a time as sixteen different tones can have a baud rate well below its bit rate. When someone says a UART runs at 115200 baud, they mean 115200 bits per second, and every bit occupies the same time slot on the wire.",
    },
    {
      type: "equation",
      expression: "t_bit = 1 / baud",
      description: "The duration of one bit is the reciprocal of the baud rate.",
      inWords: "One divided by the number of bits per second gives the number of seconds each bit lasts.",
      variables: [
        { symbol: "t_bit", meaning: "Duration of one bit", unit: "s" },
        { symbol: "baud", meaning: "Baud rate in bits per second", unit: "bit/s" },
      ],
    },
    {
      type: "table",
      caption: "Bit time at common baud rates",
      headers: ["Baud rate", "Bit time", "Bytes per second, 8N1"],
      rows: [
        ["9600", "104.17 us", "960"],
        ["19200", "52.08 us", "1920"],
        ["38400", "26.04 us", "3840"],
        ["57600", "17.36 us", "5760"],
        ["115200", "8.68 us", "11520"],
        ["921600", "1.09 us", "92160"],
      ],
    },
    {
      type: "paragraph",
      text: "The last column is not the baud rate divided by eight. Each byte travels in a frame of ten bits in the usual 8N1 setting: one start bit, eight data bits and one stop bit. The two extra bits are overhead, so the useful byte rate is 80 percent of the bit rate. At 115200 baud that is 11520 bytes per second, not 14400.",
    },
    { type: "heading", text: "Anatomy of a frame" },
    {
      type: "table",
      caption: "An 8N1 frame, transmitted left to right",
      headers: ["Part", "Level", "Bits", "Purpose"],
      rows: [
        ["Idle", "High", "any", "The line rests high between frames."],
        ["Start", "Low", "1", "Marks the frame start; its falling edge starts the receiver's timing."],
        ["Data", "Either", "8", "The byte, least significant bit first."],
        ["Parity", "Either", "0 or 1", "Optional error check; 8N1 has none."],
        ["Stop", "High", "1 or 2", "Returns the line to idle and gives the receiver time to prepare."],
      ],
    },
    {
      type: "paragraph",
      text: "Data is sent least significant bit first, which surprises many people reading a logic analyser for the first time. An idle line is high, so a break in the cable looks like a permanent idle rather than a stream of zeros. The receiver waits for the falling edge of the start bit, waits one and a half bit times, samples the data bits once per bit time and then checks that the stop bit is high. A low stop bit is a framing error, which usually means the rates differ or the sender was reset in the middle of a frame.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Parity detects, it does not correct",
      text: "Even parity makes the total number of 1s in the data plus parity even; odd parity makes it odd. It catches any single flipped bit and all odd numbers of flipped bits, but it cannot tell which bit was wrong, and two flipped bits cancel out. Protocols that need real integrity use a CRC instead.",
    },
    {
      type: "reasoning",
      title: "From baud rate to transfer time",
      points: [
        { claim: "Count the bits in one frame, not just the data.", explanation: "A frame carries the data bits plus the start, optional parity and stop bits." },
        { claim: "Multiply by the number of frames.", explanation: "Every byte is sent in its own frame." },
        { claim: "Divide the total bits by the bit rate.", explanation: "Bits divided by bits per second gives seconds." },
      ],
    },
    {
      type: "worked-example",
      title: "Sending a 4 kB settings blob",
      problem: "A bootloader sends 4096 bytes over a UART at 115200 baud with 8N1 framing. How long does the transfer take, ignoring gaps between bytes?",
      steps: [
        "Each byte uses 1 start bit + 8 data bits + 1 stop bit = 10 bits.",
        "Total bits = 4096 x 10 = 40960 bits.",
        "Bit time = 1 / 115200 s = 8.68 us, so total time = 40960 / 115200 s = 0.3556 s.",
        "Multiply by 1000 to read it in milliseconds: about 356 ms.",
      ],
      answer: "About 0.356 seconds, or 356 ms. If the sender leaves a gap between bytes, the real time is longer.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Choosing a baud rate",
      text: "Use the fastest rate both ends support with an acceptable error, but remember that a long or noisy cable, an opto-isolator or a slow level shifter can make a high rate unreliable. When a link works at 9600 but not at 115200, suspect the wiring and the clock error before suspecting the software.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Bit time is the reciprocal of the baud rate.",
        "An 8N1 frame uses 10 bits for 8 bits of data, so the byte rate is 80 percent of the bit rate.",
        "The receiver re-synchronises on each start bit and samples in the middle of each bit.",
        "Parity detects some errors; it cannot repair them.",
      ],
    },
  ],
  resources: [ref.sparkfunSerial, ref.harrisDigital, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: baud rate and framing",
    passingPercent: 67,
    questions: [
      {
        id: "bit-time",
        type: "numeric",
        prompt: "What is the bit time at 9600 baud, in microseconds? Give your answer to one decimal place.",
        unit: "us",
        answer: 104.2,
        relativeTolerance: 0.01,
        explanation: "1 / 9600 s = 104.17 us, which rounds to 104.2 us.",
      },
      {
        id: "frame-bits",
        type: "numeric",
        prompt: "How many bits does one 8N1 frame contain in total?",
        unit: "bits",
        answer: 10,
        relativeTolerance: 0,
        explanation: "One start bit, eight data bits and one stop bit, so 10 bits.",
      },
      {
        id: "order",
        type: "single-choice",
        prompt: "In which order are the data bits of a UART frame sent?",
        options: [
          { id: "a", text: "Least significant bit first" },
          { id: "b", text: "Most significant bit first" },
          { id: "c", text: "In two interleaved nibbles" },
        ],
        correctOptionId: "a",
        explanation: "A standard UART sends the least significant data bit first, right after the start bit.",
      },
      {
        id: "transfer",
        type: "numeric",
        prompt: "How long does it take to send 1000 bytes at 115200 baud with 8N1 framing? Give your answer in milliseconds.",
        unit: "ms",
        answer: 86.8,
        relativeTolerance: 0.02,
        explanation: "1000 x 10 = 10000 bits; 10000 / 115200 s = 0.0868 s = 86.8 ms.",
      },
    ],
  },
};
