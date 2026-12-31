import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const canBusFramesAndArbitration: LessonContent = {
  slug: "can-bus-frames-and-arbitration",
  title: "CAN bus frames and arbitration",
  summary: "How CAN shares a two-wire bus without a controller, why lower identifiers win arbitration, and what a frame's fields and timing cost.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Describe a CAN frame and the purpose of each field.",
    "Explain non-destructive arbitration with dominant and recessive bits.",
    "Estimate bus load from frame length, bit rate and message rate.",
  ],
  prerequisites: ["baud-rate-and-framing", "logic-levels-and-shared-ground"],
  blocks: [
    { type: "heading", text: "A bus for machines that must cooperate" },
    {
      type: "key-terms",
      terms: [
        { term: "CAN", meaning: "Controller Area Network, a differential bus designed for reliable messages between embedded nodes." },
        { term: "Dominant bit", meaning: "A 0, which wins against a recessive 1 when two nodes transmit at once." },
        { term: "Recessive bit", meaning: "A 1, the idle level, which loses arbitration to a dominant bit." },
        { term: "Arbitration", meaning: "The process that decides which node may transmit when several start at once, without losing data." },
        { term: "Identifier", meaning: "The 11-bit (standard) or 29-bit (extended) field that labels a message and sets its priority." },
        { term: "Bit stuffing", meaning: "Inserting an opposite bit after five identical bits to keep the receivers synchronised." },
        { term: "Termination", meaning: "The 120 ohm resistors at each end of the bus that absorb reflections." },
      ],
    },
    {
      type: "paragraph",
      text: "CAN was created for cars, where dozens of controllers share one pair of wires and must keep working when a message is lost. It is a multi-controller bus: any node may start transmitting when the bus is idle. Two wires, CANH and CANL, carry a differential signal, so noise that appears on both wires cancels out. A dominant bit drives the pair apart; a recessive bit leaves them close together. The differential design and the twisted pair are why CAN survives the electrical noise of a vehicle.",
    },
    {
      type: "table",
      caption: "Fields of a standard CAN data frame",
      headers: ["Field", "Length", "Purpose"],
      rows: [
        ["Start of frame", "1 bit, dominant", "Marks the beginning of a frame"],
        ["Identifier", "11 bits", "Names the message and sets its priority"],
        ["RTR", "1 bit", "Distinguishes a data frame from a remote request"],
        ["Control", "6 bits", "Includes the 4-bit data length code"],
        ["Data", "0 to 8 bytes", "The payload"],
        ["CRC", "15 bits", "Cyclic redundancy check over the frame"],
        ["ACK", "2 bits", "Receivers pull the ACK slot dominant to confirm reception"],
        ["End of frame", "7 bits, recessive", "Closes the frame"],
      ],
    },
    { type: "heading", text: "Arbitration without losing messages" },
    {
      type: "paragraph",
      text: "Suppose two nodes start transmitting at the same moment. Each sends its identifier bit by bit while watching the bus. If one sends a recessive 1 and another sends a dominant 0, the bus reads 0, and the node that sent 1 sees the mismatch and stops transmitting, becoming a receiver. The node with the lower numeric identifier, which has more leading dominant bits, keeps going. No message is corrupted and no time is wasted, which is why this is called non-destructive arbitration. Priority is therefore part of the identifier's value: 0x080 beats 0x100.",
    },
    {
      type: "paragraph",
      text: "The identifier is not an address. It labels a message, and any node may listen to any identifier it cares about. That publish and subscribe model is why adding a node to a CAN bus does not require changing the others, and why a diagnostic tool can observe traffic without being addressed. Filters in the controller decide which identifiers wake the software.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Acknowledge is everybody's job",
      text: "The transmitter sends a recessive bit in the ACK slot. Every receiver that has seen a valid frame pulls that slot dominant. If no receiver does, the transmitter sees a recessive ACK slot and knows nobody received the frame, so it retries. A node that is alone on the bus therefore cannot send successfully, which is a common surprise on a bench.",
    },
    {
      type: "paragraph",
      text: "CAN also protects itself. Every node checks the CRC and the frame format, and a node that finds an error sends an error frame of six dominant bits, which deliberately violates the bit-stuffing rule so every other node notices. The transmitter then retries. A faulty node that keeps injecting errors is disconnected by its own error counters after enough failures, a behaviour called bus-off.",
    },
    { type: "heading", text: "Timing and bus load" },
    {
      type: "paragraph",
      text: "Classic CAN runs at up to 1 Mbit/s, with 500 kbit/s and 250 kbit/s common in vehicles. CAN FD keeps the arbitration phase at the classic rate and switches to a faster data phase, up to 8 Mbit/s, with payloads up to 64 bytes. Both need 120 ohm termination at each end of the bus; missing termination causes reflections that corrupt bits at higher rates, and extra termination overloads the transceivers.",
    },
    {
      type: "paragraph",
      text: "Bus load is the fraction of time the bus is carrying frames. A standard data frame with 8 data bytes is about 111 bits before stuffing, and bit stuffing can add roughly 20 percent in the worst case, so plan with about 130 bits. At 500 kbit/s, that is 260 microseconds per frame. One thousand such frames per second would use 26 percent of the bus, which leaves room but shows how quickly load grows with message rate.",
    },
    {
      type: "reasoning",
      title: "Working out bus load",
      points: [
        { claim: "Estimate the bits in one frame.", explanation: "Add the fields and allow for stuffing; about 130 bits for a standard 8-byte frame is a safe planning figure." },
        { claim: "Divide by the bit rate to get the frame time.", explanation: "Bits divided by bits per second gives seconds per frame." },
        { claim: "Multiply by the frame rate and divide by one second.", explanation: "That fraction is the bus load, and it should stay well below 100 percent to leave room for retries and high-priority traffic." },
      ],
    },
    {
      type: "worked-example",
      title: "Load from 1000 frames per second",
      problem: "A 500 kbit/s CAN bus carries 1000 standard frames per second, each with 8 data bytes. Using 130 bits per frame including stuffing, what is the bus load?",
      steps: [
        "Time per frame = 130 bits / 500000 bit/s = 0.00026 s = 260 us.",
        "Total time per second = 1000 x 260 us = 260000 us = 0.26 s.",
        "Bus load = 0.26 s / 1 s = 0.26, or 26 percent.",
        "The remaining 74 percent is available for other messages, retries and error frames.",
      ],
      answer: "About 26 percent. A design that reaches 70 or 80 percent has little headroom for retransmission when the bus becomes noisy.",
    },
    {
      type: "callout",
      tone: "security",
      title: "CAN has no authentication",
      text: "Classic CAN frames carry no sender identity, no signature and no encryption. Any node that can access the bus can send any identifier, including one that another node treats as a command. That property is why automotive security work focuses on gateways, intrusion detection and message authentication at a higher layer.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "CAN is a differential two-wire bus shared by many nodes, with dominant 0 and recessive 1.",
        "Lower identifiers win arbitration, and the losing node retries later without corrupting the frame.",
        "Receivers acknowledge every valid frame, so a lone node cannot transmit successfully.",
        "Termination and bus load decide whether a CAN network is reliable.",
      ],
    },
  ],
  resources: [ref.canKnowledge, ref.canController, ref.harrisDigital],
  assessment: {
    title: "Checkpoint: CAN",
    passingPercent: 67,
    questions: [
      {
        id: "dominant",
        type: "single-choice",
        prompt: "Which bit wins when two nodes transmit different levels at the same time?",
        options: [
          { id: "a", text: "The dominant 0" },
          { id: "b", text: "The recessive 1" },
          { id: "c", text: "Neither; the frame is destroyed" },
        ],
        correctOptionId: "a",
        explanation: "The bus is a wired-AND: any dominant bit pulls it low, so the dominant sender continues.",
      },
      {
        id: "priority",
        type: "single-choice",
        prompt: "Which identifier has the higher priority?",
        options: [
          { id: "a", text: "0x080" },
          { id: "b", text: "0x100" },
          { id: "c", text: "They are equal" },
        ],
        correctOptionId: "a",
        explanation: "The lower numeric identifier has more leading dominant bits and wins arbitration.",
      },
      {
        id: "frame-time",
        type: "numeric",
        prompt: "A frame is 130 bits long and the bus runs at 500 kbit/s. How long does the frame take, in microseconds?",
        unit: "us",
        answer: 260,
        relativeTolerance: 0,
        explanation: "130 / 500000 s = 0.00026 s = 260 us.",
      },
      {
        id: "termination",
        type: "single-choice",
        prompt: "What is the standard termination for a CAN bus?",
        options: [
          { id: "a", text: "120 ohms at each end of the bus" },
          { id: "b", text: "10 kOhm pull-ups on both wires" },
          { id: "c", text: "No termination below 1 Mbit/s" },
        ],
        correctOptionId: "a",
        explanation: "Each end of the differential pair needs a 120 ohm resistor to absorb reflections.",
      },
    ],
  },
};
