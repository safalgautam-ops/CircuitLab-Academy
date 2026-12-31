import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const usbDeviceBasics: LessonContent = {
  slug: "usb-device-basics",
  title: "USB device basics",
  summary: "How a USB device is enumerated, what endpoints and descriptors are, and how the host and device actually move bytes, including the limits that shape real designs.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Describe how a USB host discovers and configures a device.",
    "Explain endpoints, transfer types and descriptors.",
    "Estimate the throughput of an interrupt or bulk endpoint and choose a suitable class.",
  ],
  prerequisites: ["usb-to-ttl-adapters"],
  blocks: [
    { type: "heading", text: "One host, many devices" },
    {
      type: "key-terms",
      terms: [
        { term: "Host", meaning: "The device that controls the bus, usually a computer; it polls endpoints and schedules all traffic." },
        { term: "Device", meaning: "A peripheral that answers the host, such as a keyboard, serial adapter or mass storage device." },
        { term: "Endpoint", meaning: "A numbered buffer on a device, the address for one direction of a data stream." },
        { term: "Descriptor", meaning: "A structured block of bytes that describes the device, its configuration, an interface or an endpoint." },
        { term: "Enumeration", meaning: "The process in which the host detects a device, reads its descriptors and assigns an address and driver." },
        { term: "Transfer type", meaning: "Control, interrupt, bulk or isochronous, each with different guarantees." },
        { term: "Class", meaning: "A standard device behaviour such as HID, CDC or mass storage, so one driver works with many devices." },
      ],
    },
    {
      type: "paragraph",
      text: "USB is a polled bus with a single host. Devices never speak unless the host asks them to. When a device is plugged in, the host detects it on a port, resets it, and talks to it at address zero using the control endpoint. It reads the device descriptor, assigns a unique address, reads the configuration and interface descriptors, and then loads a driver that matches the device's class or vendor and product identifiers. This is enumeration, and it happens in a fraction of a second.",
    },
    {
      type: "table",
      caption: "USB speeds and what they mean in practice",
      headers: ["Speed", "Signalling rate", "Typical use"],
      rows: [
        ["Low speed", "1.5 Mbit/s", "Keyboards and mice"],
        ["Full speed", "12 Mbit/s", "Serial adapters, audio, HID, older flash drives"],
        ["High speed", "480 Mbit/s", "Storage, cameras, faster serial and network"],
        ["SuperSpeed", "5 Gbit/s and above", "Modern storage and displays"],
      ],
    },
    {
      type: "paragraph",
      text: "The signalling rate is not the data rate. Every transfer carries protocol overhead, and the host schedules many devices on one bus. A full-speed bulk endpoint can reach roughly a megabyte per second in good conditions, while an interrupt endpoint that moves 64 bytes every millisecond delivers 64 kB/s by design. Those numbers, not the 12 Mbit/s headline, decide whether a design meets its deadline.",
    },
    { type: "heading", text: "Endpoints and transfer types" },
    {
      type: "paragraph",
      text: "An endpoint is a one-directional buffer with a number and a type. Endpoint zero is always the control endpoint, used for enumeration and standard requests. Other endpoints carry the device's data. Each endpoint descriptor declares its maximum packet size and its polling interval, and the host uses those to schedule the bus.",
    },
    {
      type: "table",
      caption: "The four transfer types",
      headers: ["Type", "Guarantee", "Typical use"],
      rows: [
        ["Control", "Delivered, with acknowledgements and retries", "Enumeration, configuration, small commands"],
        ["Interrupt", "Bounded latency, polled at a fixed interval", "Keyboards, mice, status reports"],
        ["Bulk", "Delivered, but no timing guarantee; uses spare bandwidth", "Storage, serial data, firmware updates"],
        ["Isochronous", "Timing guarantee, but errors are not retried", "Audio and video streaming"],
      ],
    },
    {
      type: "paragraph",
      text: "Choosing a transfer type is choosing what the application needs. A temperature reading every 100 ms suits an interrupt endpoint, because the host guarantees the poll. A firmware image suits bulk, because correctness matters more than latency. Audio suits isochronous, because a late sample is useless and a retry would only make it later. A device can mix types across different endpoints.",
    },
    {
      type: "callout",
      tone: "info",
      title: "Classes save drivers",
      text: "A device that implements the HID class works with the operating system's HID driver without a vendor driver. CDC makes it appear as a serial port. Mass storage makes it appear as a disk. Vendor-specific devices need their own driver, which is a much higher cost for the user. The class is declared in the interface descriptor, and the host picks a driver from it.",
    },
    { type: "heading", text: "Power and identity" },
    {
      type: "paragraph",
      text: "A USB device may draw up to 100 mA before it is configured and up to 500 mA after, on a standard full-speed or high-speed port; a bus-powered device that needs more must ask for it in its configuration descriptor or use its own supply. Inrush current when a device is plugged in can also trip a port, which is why a large capacitor on the input is paired with a controlled start-up. The host may remove power at any time, so a device must tolerate an unexpected loss of the bus.",
    },
    {
      type: "paragraph",
      text: "Every device has a vendor ID and a product ID. The vendor ID is assigned by the USB Implementers Forum; using someone else's is a licensing and driver problem, and a product without one can collide with an unrelated device. For a hobby project, a microcontroller vendor's shared vendor ID with a unique product ID is a common route. The identifiers appear in the device descriptor and are how the host matches a driver.",
    },
    {
      type: "reasoning",
      title: "Estimating endpoint throughput",
      points: [
        { claim: "Start from the packet size and the polling interval.", explanation: "An interrupt endpoint moves at most one packet per interval." },
        { claim: "Multiply to get bytes per second.", explanation: "64 bytes every 1 ms is 64 bytes per 0.001 s, so 64000 bytes per second." },
        { claim: "Compare with the data you must move.", explanation: "If a log produces more than the endpoint can carry, the device must buffer or drop data." },
      ],
    },
    {
      type: "worked-example",
      title: "Sending a 1 MB log through an interrupt endpoint",
      problem: "A device sends log data through a full-speed interrupt endpoint with a 64-byte maximum packet and a 1 ms polling interval. How long does 1 MB take, at best?",
      steps: [
        "Bytes per second = 64 bytes / 0.001 s = 64000 B/s.",
        "1 MB = 1048576 bytes.",
        "Time = 1048576 / 64000 s = 16.384 s.",
        "That is the theoretical best; protocol overhead and missed polls make it slower in practice.",
      ],
      answer: "At least 16.4 seconds. A bulk endpoint, or a larger packet on a high-speed device, is the right choice for a log of that size.",
    },
    {
      type: "callout",
      tone: "security",
      title: "USB is a trust boundary",
      text: "A device controls the descriptors it presents, and a malicious device can claim to be a keyboard or a network adapter. That is why operating systems ask before trusting a new device and why hardware security work treats an unknown USB device as untrusted until proven otherwise.",
    },
    { type: "heading", text: "Key takeaways" },
    {
      type: "list",
      style: "bullet",
      items: [
        "USB has one host that polls; devices answer when asked.",
        "Enumeration reads descriptors and assigns an address and driver.",
        "Endpoints are directional buffers, and the four transfer types trade latency, reliability and bandwidth.",
        "Throughput comes from packet size and polling interval, not the headline signalling rate.",
      ],
    },
  ],
  resources: [ref.usbDocuments, ref.kernelSerial, ref.rp2350Datasheet],
  assessment: {
    title: "Checkpoint: USB devices",
    passingPercent: 67,
    questions: [
      {
        id: "enumeration",
        type: "single-choice",
        prompt: "What happens during enumeration?",
        options: [
          { id: "a", text: "The host reads the device's descriptors and assigns it an address and driver" },
          { id: "b", text: "The device erases its firmware" },
          { id: "c", text: "The host sets the device's baud rate" },
        ],
        correctOptionId: "a",
        explanation: "Enumeration is discovery: descriptors, address assignment and driver binding.",
      },
      {
        id: "endpoint",
        type: "single-choice",
        prompt: "Which endpoint number is always the control endpoint?",
        options: [
          { id: "a", text: "Endpoint 0" },
          { id: "b", text: "Endpoint 1" },
          { id: "c", text: "Endpoint 15" },
        ],
        correctOptionId: "a",
        explanation: "Endpoint zero is defined as the control endpoint used for standard requests.",
      },
      {
        id: "throughput",
        type: "numeric",
        prompt: "A full-speed interrupt endpoint carries 64 bytes every 1 ms. How many kilobytes per second is that?",
        unit: "kB/s",
        answer: 64,
        relativeTolerance: 0,
        explanation: "64 bytes per 0.001 s is 64000 bytes per second, or 64 kB/s.",
      },
      {
        id: "bulk",
        type: "single-choice",
        prompt: "Which transfer type is best for a firmware image?",
        options: [
          { id: "a", text: "Bulk, because delivery matters more than timing" },
          { id: "b", text: "Isochronous, because it guarantees timing" },
          { id: "c", text: "Interrupt, because it is polled" },
        ],
        correctOptionId: "a",
        explanation: "Bulk transfers retry until the data arrives, which suits a file that must be correct.",
      },
    ],
  },
};
