import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const protocolDecodersInPractice: LessonContent = {
  slug: "protocol-decoders-in-practice",
  title: "Protocol decoders in practice",
  summary: "How a decoder turns sampled levels into bytes, why every decoder setting must match the bus, and how to read a decoded I2C or SPI transaction without trusting it blindly.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Configure a UART, SPI or I2C decoder correctly for a capture.",
    "Read a decoded transaction and check it against the waveform.",
    "Recognise the settings and wiring errors that produce plausible but wrong decodes.",
  ],
  prerequisites: ["logic-analyser-basics", "i2c-addressing-and-pull-ups"],
  blocks: [
    { type: "heading", text: "From edges to meaning" },
    {
      type: "key-terms",
      terms: [
        { term: "Decoder", meaning: "Software that interprets sampled digital lines according to a bus specification." },
        { term: "Annotation", meaning: "The bytes, fields and addresses the decoder draws over the waveform." },
        { term: "Clock edge", meaning: "The edge a synchronous decoder uses to sample each bit." },
        { term: "Chip-select framing", meaning: "Using the CS line to mark where an SPI transaction starts and ends." },
        { term: "Start and stop conditions", meaning: "The SDA transitions while SCL is high that frame an I2C transaction." },
        { term: "Decode error", meaning: "A frame the decoder flags as malformed, such as a missing ACK or a bad stop bit." },
      ],
    },
    {
      type: "paragraph",
      text: "A decoder is a convenience built on assumptions. A UART decoder assumes a baud rate and frame format. An SPI decoder assumes a clock mode, a bit order and an active chip-select level. An I2C decoder assumes the two lines are wired to the right channels and that the bus is idle high. When those assumptions match the bus, the decode is a fast way to read a transaction. When they do not, the decoder still produces bytes, and they can look convincing.",
    },
    {
      type: "table",
      caption: "The settings each decoder needs",
      headers: ["Bus", "Settings", "Typical mistake"],
      rows: [
        ["UART", "Baud rate, data bits, parity, stop bits, idle level", "Wrong rate produces framing errors on nearly every byte"],
        ["SPI", "Clock channel, MOSI, MISO, CS, clock edge, bit order", "CS not assigned, so commands run together"],
        ["I2C", "SDA and SCL channels, address display convention", "Address shown as 8-bit while the datasheet uses 7-bit"],
      ],
    },
    {
      type: "paragraph",
      text: "The first check on any decode is the wiring, because a decoder cannot fix crossed channels. On I2C, SDA and SCL swapped still produces edges and a decode, but the start conditions appear in the wrong places. On SPI, MOSI and MISO swapped makes the controller's commands appear on the target's output. Verify the channel labels against the board's schematic or a continuity check before adjusting decoder settings.",
    },
    {
      type: "paragraph",
      text: "The second check is the transaction shape. In I2C, every transaction begins with a start, then an address byte with a read/write bit, then an acknowledge, and ends with a stop or a repeated start. A decoded transaction that starts without a start condition, or ends without a stop, is a sign that the decoder is framing on the wrong edges. In SPI, the chip-select line should be low for exactly one transaction; if it stays low across several commands, the decoder treats them as one long transfer, and the bytes after the first command are misaligned.",
    },
    {
      type: "callout",
      tone: "info",
      title: "The address convention trap",
      text: "I2C addresses are usually quoted as seven bits, but the bus sends eight with the read/write bit. A decoder may display 0x3C or 0x78 for the same device. Neither is wrong; they are different conventions. Decide which one your code and your notes use, and convert only at the boundary.",
    },
    {
      type: "paragraph",
      text: "The third check is the data itself. A sensor read should return values that make physical sense: a temperature register near room temperature, a status register with only defined bits set, a device identity byte that matches the datasheet. A decoded stream of plausible-looking addresses with no acknowledgements usually means nothing is answering, not that the decoder is broken. Read the decoder's error markers before reading the bytes.",
    },
    {
      type: "reasoning",
      title: "Reading a decoded I2C transaction",
      points: [
        { claim: "Find the start condition and the first byte.", explanation: "The first byte is the address plus the read/write bit." },
        { claim: "Check each acknowledge.", explanation: "Every byte should be followed by an ACK unless the controller is ending a read." },
        { claim: "Follow the repeated start to the data phase.", explanation: "The register pointer set in the write phase controls what the read phase returns." },
      ],
    },
    {
      type: "worked-example",
      title: "Decoding a sensor read",
      problem: "A capture shows: start, byte 0x78 with ACK, byte 0x3B with ACK, repeated start, byte 0x79 with ACK, three data bytes 0x1A, 0x00, 0x00 with ACK, ACK, NACK, stop. What did the controller do?",
      steps: [
        "0x78 is the 7-bit address 0x3C with the write bit set, so the controller is writing to the device at 0x3C.",
        "0x3B is the register pointer, so the next read will start at register 0x3B.",
        "The repeated start followed by 0x79 is the same address with the read bit set.",
        "Three data bytes follow, so the controller read registers 0x3B, 0x3C and 0x3D; the NACK after the last byte ends the read and the stop releases the bus.",
      ],
      answer: "The controller wrote register pointer 0x3B to the device at 7-bit address 0x3C and read three bytes from it: 0x1A, 0x00, 0x00. The pattern is a normal register read with a repeated start.",
    },
    {
      type: "callout",
      tone: "application",
      title: "Keep the raw capture",
      text: "An exported decode is a summary. If a transaction looks wrong, go back to the waveform and measure a bit width and an edge position. The decoder may be right, but the evidence that convinces someone else is the samples, not the annotation.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "A decoder applies assumptions; every setting must match the bus.",
        "Check the channel wiring before changing decoder settings.",
        "Check the transaction shape: starts, stops, acknowledges and chip-select framing.",
        "Confirm the address convention and keep the raw capture as evidence.",
      ],
    },
  ],
  resources: [ref.sigrok, ref.saleaeSupport, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: protocol decoders",
    passingPercent: 67,
    questions: [
      {
        id: "settings",
        type: "single-choice",
        prompt: "Which UART setting must a decoder know to split the stream into bytes?",
        options: [
          { id: "a", text: "The baud rate and frame format, such as 115200 8N1" },
          { id: "b", text: "The supply voltage only" },
          { id: "c", text: "The number of channels on the analyser" },
        ],
        correctOptionId: "a",
        explanation: "The bit time and frame layout come from the baud rate and the data, parity and stop settings.",
      },
      {
        id: "address",
        type: "numeric",
        prompt: "A decoded I2C write shows 0x78. What is the 7-bit device address in decimal?",
        unit: "decimal",
        answer: 60,
        relativeTolerance: 0,
        explanation: "0x78 is 120 decimal; shifting right by one bit gives 60, which is 0x3C.",
      },
      {
        id: "cs",
        type: "single-choice",
        prompt: "An SPI decode shows several commands merged into one transfer. What is the likely cause?",
        options: [
          { id: "a", text: "The chip-select line is not assigned or stays low between commands" },
          { id: "b", text: "The clock is too slow" },
          { id: "c", text: "The analyser has too many channels" },
        ],
        correctOptionId: "a",
        explanation: "CS frames each SPI transaction, so the decoder needs it to know where one ends and the next begins.",
      },
      {
        id: "ack",
        type: "single-choice",
        prompt: "Every address byte in a capture is followed by a NACK. What does that suggest?",
        options: [
          { id: "a", text: "No device is answering at those addresses" },
          { id: "b", text: "The data bytes are encrypted" },
          { id: "c", text: "The analyser's clock is too fast" },
        ],
        correctOptionId: "a",
        explanation: "A NACK after an address means the addressed device did not acknowledge, so nothing is there or it is not ready.",
      },
    ],
  },
};
