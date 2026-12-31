import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const locatingDebugHeadersAndUnpopulatedPads: LessonContent = {
  slug: "locating-debug-headers-and-unpopulated-pads",
  title: "Locating debug headers and unpopulated pads",
  summary: "How to spot a console, JTAG or SWD port that the product does not advertise, tell the common pinouts apart, and check a candidate safely before connecting anything.",
  estimatedMinutes: 30,
  reviewStatus: "draft",
  objectives: [
    "Recognise likely debug and expansion pads on a board.",
    "Distinguish UART, SWD and JTAG candidates by pad count and layout.",
    "Verify a candidate port with measurements before attaching an adapter.",
  ],
  prerequisites: ["silkscreen-reference-designators-and-test-points", "finding-a-serial-console"],
  blocks: [
    { type: "heading", text: "Ports the product does not mention" },
    {
      type: "key-terms",
      terms: [
        { term: "Unpopulated footprint", meaning: "A set of pads for a connector that was not fitted in production." },
        { term: "Debug header", meaning: "A connector or pad group intended for a debug tool." },
        { term: "Boot strap", meaning: "A pin sampled at reset to choose a boot mode or interface." },
        { term: "Test pad", meaning: "A bare copper area for a probe, often with no hole." },
        { term: "Pogo pin", meaning: "A spring-loaded contact used to press onto test pads without soldering." },
        { term: "Pin pitch", meaning: "The spacing between adjacent pads or pins." },
      ],
    },
    {
      type: "paragraph",
      text: "Manufacturers leave ports on boards for testing, programming and support. They may be labelled, unlabelled, unpopulated, or hidden under a shield or a sticker. A row of four pads near the processor is often a UART: ground, transmit, receive and sometimes a supply. A two-by-five grid at 1.27 mm is often the Arm 10-pin debug header. A larger two-row header is often JTAG. Finding them is a matter of looking at the copper, not only at the silkscreen.",
    },
    {
      type: "table",
      caption: "Common candidates and their shapes",
      headers: ["Port", "Typical shape", "Signals to expect"],
      rows: [
        ["UART console", "3 or 4 pads in a row, 2.54 mm or 1.27 mm", "Ground, TX, RX, sometimes 3.3 V"],
        ["Arm SWD", "2 by 5 pads at 1.27 mm", "VTref, SWDIO, SWCLK, ground, reset, SWO"],
        ["JTAG", "2 by 10 pads at 1.27 mm, or 2 by 5 at 2.54 mm", "TCK, TMS, TDI, TDO, ground, reset, VTref"],
        ["Boot mode jumper", "2 or 3 pads close together", "A pin pulled high or low at reset"],
        ["Expansion header", "A row of 6 to 20 pads", "Power, ground and interface signals"],
      ],
    },
    {
      type: "paragraph",
      text: "Pad count and pitch narrow the possibilities, but they do not prove anything. A four-pad row could be a UART, an I2C header, a speaker connector or a programming interface. Confirm with a meter: ground is continuous with the board's ground, a supply pad holds a steady voltage, a transmit pad idles at the logic level and may twitch during boot, and a reset pad may be pulled high and pulse low at power-up. Only then connect an adapter, and start with ground and the data lines, not the supply.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "A candidate pad can be a supply",
      text: "Some unpopulated connectors include a battery or a rail on one pin. Connecting an adapter's supply to that pin, or grounding it, can destroy the board. Measure every pad against ground before attaching anything, and never connect an adapter's VCC until you know what the board expects.",
    },
    { type: "heading", text: "Reading the grid" },
    {
      type: "paragraph",
      text: "The 10-pin Arm debug connector uses two rows of five pads at 1.27 mm pitch. The key is pin one, marked by a square pad or a dot, and the numbering runs down one row and back up the other. SWDIO and SWCLK are on pins 2 and 4, ground on 3 and 5, VTref on 1, and reset on 10. A board may omit the reset and trace pins, leaving only the four essential connections. The layout is compact enough to fit beside a small microcontroller, which is why it is so common.",
    },
    {
      type: "paragraph",
      text: "Boot straps are a different kind of port. They are usually one or two pads connected to a pin that the chip samples at reset, sometimes through a resistor. Holding the pad high or low during power-up selects a bootloader or a recovery mode. They are not data ports, and they are easy to mistake for a serial header. A strap pad usually has a resistor to a rail nearby and no trace running off to a connector, while a UART pad has traces running toward the processor's dedicated pins.",
    },
    {
      type: "reasoning",
      title: "Classifying a pad group",
      points: [
        { claim: "Count the pads and measure the pitch.", explanation: "Four pads in a row and a 2 by 5 grid suggest different standard ports." },
        { claim: "Find ground and identify any steady supply.", explanation: "Ground and supply pins define the connector's orientation and its safe connections." },
        { claim: "Watch the remaining pads during boot.", explanation: "A line that idles high and twitches is a transmit line; a quiet input may be receive or reset." },
      ],
    },
    {
      type: "worked-example",
      title: "Measuring a 10-pad candidate",
      problem: "A board has two rows of five pads. The pads are 1.27 mm apart, centre to centre, and the rows are 1.27 mm apart. What standard connector is this likely to be, and how wide is the pad group?",
      steps: [
        "Two rows of five at 1.27 mm is the Arm 10-pin Cortex debug layout.",
        "Four gaps along a row give 4 x 1.27 mm = 5.08 mm between the first and last pad centres.",
        "Add the pad width on each side to get the physical footprint; a typical pad is about 1 mm wide, so the group is roughly 6 mm across.",
        "Confirm by finding ground on pins 3 and 5 and VTref on pin 1 before connecting a probe.",
      ],
      answer: "It is most likely the Arm 10-pin debug connector, about 5.08 mm between the outer pad centres and roughly 6 mm overall. Verify the pin functions before attaching a probe.",
    },
    {
      type: "callout",
      tone: "security",
      title: "Finding a port is not permission to use it",
      text: "A debug or console port can expose logs, memory and bootloader commands. Only probe devices you own or are authorised to test, and treat an exposed port on a product as a finding to report to its owner, not as an invitation.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Debug ports are often unlabelled or unpopulated, so inspect the copper as well as the silkscreen.",
        "Pad count and pitch suggest a port, but measurements confirm it.",
        "Identify ground, supply and transmit lines before connecting an adapter.",
        "The Arm 10-pin header is two rows of five at 1.27 mm pitch.",
      ],
    },
  ],
  resources: [ref.rp2350Datasheet, ref.sparkfunMultimeter, ref.kicadDocs],
  assessment: {
    title: "Checkpoint: finding debug ports",
    passingPercent: 67,
    questions: [
      {
        id: "shape",
        type: "single-choice",
        prompt: "Two rows of five pads at 1.27 mm pitch most likely form which connector?",
        options: [
          { id: "a", text: "The Arm 10-pin debug header" },
          { id: "b", text: "A UART console" },
          { id: "c", text: "A power connector" },
        ],
        correctOptionId: "a",
        explanation: "That layout is the standard Arm Cortex debug connector.",
      },
      {
        id: "span",
        type: "numeric",
        prompt: "Five pads in a row at 1.27 mm pitch span how many millimetres between the first and last pad centres?",
        unit: "mm",
        answer: 5.08,
        relativeTolerance: 0,
        explanation: "Five pads have four gaps: 4 x 1.27 = 5.08 mm.",
      },
      {
        id: "safe",
        type: "single-choice",
        prompt: "What must you do before connecting an adapter to an unknown pad group?",
        options: [
          { id: "a", text: "Measure each pad against ground and identify any supply" },
          { id: "b", text: "Connect VCC first to see if the board powers up" },
          { id: "c", text: "Short all the pads together" },
        ],
        correctOptionId: "a",
        explanation: "Voltage and ground checks prevent connecting a supply or ground to the wrong pad.",
      },
      {
        id: "strap",
        type: "single-choice",
        prompt: "What is a boot strap pad?",
        options: [
          { id: "a", text: "A pin sampled at reset to select a boot mode" },
          { id: "b", text: "A pad that carries the main supply" },
          { id: "c", text: "A test point for the crystal" },
        ],
        correctOptionId: "a",
        explanation: "Boot straps are read at reset to choose where the chip boots from.",
      },
    ],
  },
};
