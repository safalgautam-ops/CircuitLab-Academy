import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const findingASerialConsole: LessonContent = {
  slug: "finding-a-serial-console",
  title: "Finding a serial console on a board",
  summary: "How to locate a board's debug UART from headers, test points and silkscreen, confirm it with a meter and a scope, and capture the boot log at the right baud rate.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Identify likely UART pins on an unknown board.",
    "Confirm transmit, receive and ground pins with simple measurements.",
    "Determine the baud rate of a console from a captured waveform.",
  ],
  prerequisites: ["uart-frame-format-and-settings", "usb-to-ttl-adapters"],
  blocks: [
    { type: "heading", text: "Where consoles hide" },
    {
      type: "key-terms",
      terms: [
        { term: "Debug UART", meaning: "A serial port left on a board for logs, a shell or bootloader access, often on a header or test pads." },
        { term: "Test pad", meaning: "A small exposed copper area for a probe, sometimes with no hole and no label." },
        { term: "Silkscreen", meaning: "The printed labels on a circuit board." },
        { term: "Idle level", meaning: "The voltage a UART line rests at, high for a normal UART." },
        { term: "Boot log", meaning: "The text a device prints while starting, often revealing the firmware and its version." },
        { term: "Baud sweep", meaning: "Trying a list of common baud rates until the output becomes readable." },
      ],
    },
    {
      type: "paragraph",
      text: "A serial console is the cheapest and most useful debugging interface a board can expose. Manufacturers leave one on development boards, and often on consumer devices for factory testing. It is usually three or four pins: ground, transmit, receive and sometimes a supply. They may be a labelled header, a row of unpopulated holes, or bare pads near the main chip. Finding one starts with looking, not with guessing.",
    },
    {
      type: "list",
      style: "bullet",
      items: [
        "Look for a header or pad group near the main processor, the USB connector or the power input.",
        "Read the silkscreen for TX, RX, UART, DBG, CON or GND, and for a pin labelled 3V3 or 5V next to them.",
        "Check for a 4-pin unpopulated footprint with 2.54 mm or 1.27 mm spacing, a common console header.",
        "Look for test points with a label such as TP12, and follow the trace visually toward the processor.",
        "Search the board's model and 'UART' or 'serial console' in a search engine; someone may have documented it.",
      ],
    },
    {
      type: "paragraph",
      text: "A multimeter answers the first questions with the board powered and idle. Ground is continuous with the metal shield, the USB shell or a known ground point. A UART transmit line sits at the idle level, normally the logic supply (3.3 V or 1.8 V), and it twitches while the board boots. A receive line is an input, so it usually sits at the same idle level but shows no activity. A supply pin reads a steady voltage and does not twitch.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Probe before you connect",
      text: "Do not connect an adapter to an unknown pad until you know its voltage and function. Feeding 5 V into a 1.8 V test point, or grounding a supply rail, can destroy the board. Measure every candidate pin against ground first, and keep the probe's ground clip on a known ground.",
    },
    { type: "heading", text: "Confirming with a capture" },
    {
      type: "paragraph",
      text: "The definitive test is to watch the pin during boot. A logic analyser or an oscilloscope on the suspected transmit pin shows a burst of activity at power-up, while the receive pin stays quiet. If the analyser can decode UART, it may print the first line at the correct rate even before you know the rate. If not, measure the shortest pulse in the burst: a single bit is often the shortest high or low interval, so the bit time gives the baud rate directly.",
    },
    {
      type: "paragraph",
      text: "When the rate is unknown and no waveform tool is available, sweep the common rates. Start at 115200, then 9600, 57600, 38400, 230400 and 921600. Readable output at one rate and garbage at the rest is a strong confirmation. A boot log that is readable but has occasional wrong characters suggests a small rate error or a poor ground rather than the wrong rate entirely.",
    },
    {
      type: "reasoning",
      title: "Turning a pulse width into a baud rate",
      points: [
        { claim: "Find the shortest clean pulse in the capture.", explanation: "The shortest interval is usually one bit, because a longer run of the same level lasts several bit times." },
        { claim: "Measure that interval in seconds.", explanation: "The analyser's time cursors give microseconds directly." },
        { claim: "Invert it to get the rate.", explanation: "Bits per second is one divided by the bit time in seconds." },
      ],
    },
    {
      type: "worked-example",
      title: "Reading the rate from a scope trace",
      problem: "A capture of an unknown console shows that the shortest pulse lasts 8.68 microseconds. What baud rate is the board using?",
      steps: [
        "Assume the shortest pulse is one bit, which is true for most console traffic.",
        "Bit time = 8.68 us = 8.68 x 10^-6 s.",
        "Baud rate = 1 / (8.68 x 10^-6 s) = 115207 bit/s.",
        "The nearest standard rate is 115200, and the 0.006 percent difference is within measurement error.",
      ],
      answer: "115200 baud. A pulse of about 4.34 us would indicate 230400, and about 104 us would indicate 9600.",
    },
    {
      type: "callout",
      tone: "security",
      title: "A console is a door",
      text: "An exposed UART that drops into a bootloader or a shell is one of the most common hardware findings on consumer devices. In this course you use it to read logs and learn how boards start; the Hardware Cybersecurity path covers why manufacturers lock it down, and how defenders should treat it.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Consoles appear as headers, unpopulated holes and test pads near the processor.",
        "Ground is continuous with the shield; transmit idles at the logic level and twitches during boot.",
        "Measure a pin's voltage and activity before connecting anything to it.",
        "The shortest pulse gives the bit time, and the bit time gives the baud rate.",
      ],
    },
  ],
  resources: [ref.sparkfunSerial, ref.kernelSerial, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: finding a console",
    passingPercent: 67,
    questions: [
      {
        id: "idle",
        type: "single-choice",
        prompt: "What does a UART transmit pin do when the board is powered but idle?",
        options: [
          { id: "a", text: "It rests at the logic high level" },
          { id: "b", text: "It rests at 0 V" },
          { id: "c", text: "It oscillates at the baud rate" },
        ],
        correctOptionId: "a",
        explanation: "An idle UART line is high; the start bit is the first low level of a frame.",
      },
      {
        id: "ground",
        type: "single-choice",
        prompt: "How can you confirm a candidate ground pad with a multimeter?",
        options: [
          { id: "a", text: "Check continuity to the USB shell or another known ground" },
          { id: "b", text: "Check that it reads 3.3 V" },
          { id: "c", text: "Check that it twitches during boot" },
        ],
        correctOptionId: "a",
        explanation: "Ground has continuity with the board's ground plane and shield.",
      },
      {
        id: "baud",
        type: "numeric",
        prompt: "A captured pulse lasts 4.34 microseconds. Assuming it is one bit, what baud rate does that indicate?",
        unit: "baud",
        answer: 230400,
        relativeTolerance: 0.02,
        explanation: "1 / (4.34 us) is about 230415 bit/s, which is the 230400 standard rate.",
      },
      {
        id: "order",
        type: "multiple-choice",
        prompt: "Which checks should come before connecting an adapter to an unknown pad?",
        options: [
          { id: "a", text: "Measure the pad's voltage against ground" },
          { id: "b", text: "Confirm which pads are ground" },
          { id: "c", text: "Connect VCC to see whether the board powers up" },
        ],
        correctOptionIds: ["a", "b"],
        explanation: "Voltage and ground checks prevent damage; connecting VCC to an unknown pad is exactly what you must not do.",
      },
    ],
  },
};
