import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const dmaFundamentals: LessonContent = {
  slug: "dma-fundamentals",
  title: "DMA: moving data without the processor",
  summary: "What a direct memory access (DMA) controller is, how an RP2350 DMA channel is described by four registers, how transfers are paced by peripherals, and a first memory-to-memory copy that you time and check yourself.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Explain what a DMA channel does and why it frees the processor.",
    "Describe a channel's read address, write address, transfer count and control settings, including increments, transfer size and DREQ pacing.",
    "Configure and run a DMA copy with the Pico SDK and verify the result.",
  ],
  prerequisites: ["adc-light-sensor-lab", "pointer-arithmetic-and-arrays"],
  blocks: [
    { type: "heading", text: "A helper that only moves data" },
    { type: "paragraph", text: "A lot of firmware time is spent just moving data: from the ADC into an array, from a buffer out to a serial port, from one part of memory to another. The processor can do it with a loop, but then it can do nothing else, and every interrupt makes the timing uneven. A DMA controller is a separate piece of hardware whose only job is to copy data. You tell it where to read, where to write and how many items to move, start it, and get on with other work; it can raise an interrupt when it has finished." },
    { type: "key-terms", terms: [
      { term: "DMA", meaning: "Direct memory access: hardware that copies data between memory and peripherals without the processor doing each step." },
      { term: "Channel", meaning: "One independent DMA job with its own settings. The RP2350 has 16." },
      { term: "Transfer", meaning: "Moving one item of 8, 16 or 32 bits from the read address to the write address." },
      { term: "Transfer count", meaning: "How many transfers the channel makes before it stops." },
      { term: "Increment", meaning: "Whether an address moves on after each transfer (for arrays) or stays put (for a peripheral's data register)." },
      { term: "DREQ", meaning: "Data request: a signal from a peripheral that says 'I have data' or 'I have room', so the DMA goes at the peripheral's pace." },
    ] },
    { type: "heading", text: "The RP2350 DMA controller" },
    { type: "paragraph", text: "The RP2350's DMA (datasheet section 12.6) has 16 independent channels. It can perform one read and one write of up to 32 bits on every system clock cycle, which is more data movement than a processor core can manage with loads and stores. When several channels are busy at once, it shares its time between them in turn. The datasheet lists three typical uses: memory to peripheral (sending), peripheral to memory (receiving) and memory to memory (copying)." },
    { type: "table", caption: "The four registers that describe a channel's job", headers: ["Register", "Meaning"], rows: [
      ["READ_ADDR", "Where the next item is read from"],
      ["WRITE_ADDR", "Where the next item is written to"],
      ["TRANS_COUNT", "How many transfers are left. On the RP2350 the top four bits are a MODE field, so up to 2 to the power 28 minus 1 transfers fit in one go"],
      ["CTRL", "Settings: enable, transfer size (8, 16 or 32 bits), read and write increment, which DREQ paces it, which channel to start when finished (CHAIN_TO), and status flags"],
    ] },
    { type: "paragraph", text: "Each register also appears at several alias addresses. Writing to the alias marked as a trigger starts the channel immediately after setting that register, so a single write can both finish the setup and start the job. The SDK's dma_channel_configure() uses this when its last argument is true." },
    { type: "heading", text: "Pacing: DREQ" },
    { type: "paragraph", text: "In a memory-to-memory copy the DMA runs flat out. A peripheral is different: the ADC produces one sample every so often, and a UART can only send one byte at a time. Each such peripheral has a DREQ signal. Set a channel's TREQ_SEL to that DREQ and it makes one transfer each time the peripheral asks, never faster. The next lesson uses DREQ_ADC to collect samples at an exact rate." },
    { type: "heading", text: "A first copy" },
    { type: "code", language: "c", filename: "main.c", code: "#include <stdio.h>\n#include <string.h>\n#include \"pico/stdlib.h\"\n#include \"hardware/dma.h\"\n\n#define WORDS 4096u                 /* 16 KiB per buffer */\n\nstatic uint32_t src[WORDS];\nstatic uint32_t dst_dma[WORDS];\nstatic uint32_t dst_cpu[WORDS];\n\nint main(void) {\n    stdio_init_all();\n    sleep_ms(2000);                 /* time to open the serial monitor */\n\n    for (uint32_t i = 0; i < WORDS; i++) {\n        src[i] = i * 2654435761u;   /* a pattern that is easy to check */\n    }\n\n    int chan = dma_claim_unused_channel(true);\n    dma_channel_config_t cfg = dma_channel_get_default_config((uint)chan);\n    channel_config_set_transfer_data_size(&cfg, DMA_SIZE_32);\n    channel_config_set_read_increment(&cfg, true);   /* walk through src */\n    channel_config_set_write_increment(&cfg, true);  /* walk through dst */\n\n    uint32_t t0 = time_us_32();\n    dma_channel_configure((uint)chan, &cfg,\n                          dst_dma,      /* write address */\n                          src,          /* read address */\n                          WORDS,        /* transfer count */\n                          true);        /* start now */\n    /* The processor is free here. This program simply waits. */\n    dma_channel_wait_for_finish_blocking((uint)chan);\n    uint32_t t_dma = time_us_32() - t0;\n\n    t0 = time_us_32();\n    memcpy(dst_cpu, src, sizeof src);\n    uint32_t t_cpu = time_us_32() - t0;\n\n    bool ok = memcmp(dst_dma, src, sizeof src) == 0;\n    printf(\"DMA copy of %u bytes: %s, %lu us\\n\", (unsigned)sizeof src,\n           ok ? \"correct\" : \"WRONG\", (unsigned long)t_dma);\n    printf(\"memcpy of the same:  %lu us\\n\", (unsigned long)t_cpu);\n\n    while (true) {\n        tight_loop_contents();\n    }\n}\n", caption: "Copies 16 KiB with DMA and with memcpy, checks the copy and prints both times over USB. Built with Pico SDK 2.2.0 for pico2_w with -Wall -Wextra and no warnings." },
    { type: "code", language: "makefile", filename: "CMakeLists.txt", code: "cmake_minimum_required(VERSION 3.13)\ninclude(pico_sdk_import.cmake)\nproject(lab_dmacopy C CXX ASM)\npico_sdk_init()\n\nadd_executable(lab_dmacopy main.c)\ntarget_compile_options(lab_dmacopy PRIVATE -Wall -Wextra)\ntarget_link_libraries(lab_dmacopy pico_stdlib hardware_dma)\n\n# printf over the USB cable.\npico_enable_stdio_usb(lab_dmacopy 1)\npico_enable_stdio_uart(lab_dmacopy 0)\n\npico_add_extra_outputs(lab_dmacopy)\n", caption: "hardware_dma is the SDK's DMA library. Build and load as in the ADC lab, then watch with tio /dev/ttyACM0." },
    { type: "paragraph", text: "Run it and note the two times your board prints. Which is faster depends on the sizes involved and on how well memcpy is optimised, and both are fast for 16 KiB. The real gain from DMA is not raw speed but that the processor is free during the copy: it could be running other code, or sleeping to save power, instead of waiting. Treat the printed times as your measurement; they will be slightly different on each run because the USB stack's interrupts also need time." },
    { type: "reasoning", title: "How to estimate the fastest possible DMA copy", points: [
      { claim: "Count the transfers.", explanation: "16384 bytes in 32-bit words is 16384 / 4 = 4096 transfers." },
      { claim: "Use the hardware's best rate.", explanation: "The datasheet says one read and one write per clock cycle, so at best one transfer per cycle." },
      { claim: "Convert cycles to time.", explanation: "Divide by the system clock frequency, 150 MHz with the SDK's defaults." },
    ] },
    { type: "worked-example", title: "Lower bound for the 16 KiB copy", problem: "What is the shortest time the DMA could take to copy 16384 bytes with 32-bit transfers at 150 MHz?", steps: [
      "Transfers = 16384 / 4 = 4096.",
      "At one transfer per cycle, 4096 cycles.",
      "Time = 4096 / 150000000 s = 27.3 microseconds.",
      "Your measured time includes starting the channel, waiting in software and any interrupts, so it will be somewhat longer.",
    ], answer: "About 27.3 microseconds at the very best. Compare it with what your board prints." },
    { type: "callout", tone: "warning", title: "Keep DMA buffers safe", text: "The DMA writes to memory behind the compiler's back. Read a buffer it fills only after the channel has finished: the SDK's dma_channel_wait_for_finish_blocking() ends with a compiler memory barrier, so the compiler cannot move your reads of the buffer to before the DMA completed. Also never let a DMA write past the end of a buffer: the transfer count is the only limit, and the DMA will happily overwrite whatever comes next." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "A DMA controller can read and write memory without the processor checking each access, which makes it powerful and worth controlling. The RP2350 adds a memory protection unit inside the DMA and lets each channel be assigned to the Secure or Non-secure domain (datasheet section 12.6.1), so Non-secure code cannot use the DMA to reach Secure memory. A wrong transfer count is also a classic way to overflow a buffer." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A DMA channel copies data on its own: read address, write address, transfer count and control settings describe the job.",
      "Increments decide whether each address walks through an array or stays on a peripheral register.",
      "DREQ pacing makes the DMA go at a peripheral's speed.",
      "The main benefit is a free processor; always bound transfers to the buffer size.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, { title: "Raspberry Pi Pico-series C/C++ SDK", publisher: "Raspberry Pi Ltd", url: "https://datasheets.raspberrypi.com/pico/raspberry-pi-pico-c-sdk.pdf", kind: "reference" }, ref.cwe(787, "Out-of-bounds Write")],
  assessment: {
    title: "Checkpoint: DMA",
    passingPercent: 67,
    questions: [
      { id: "count", type: "numeric", prompt: "How many 16-bit transfers move a 3000-byte buffer?", unit: "transfers", answer: 1500, relativeTolerance: 0, explanation: "3000 bytes / 2 bytes per transfer = 1500." },
      { id: "time", type: "numeric", prompt: "At one transfer per cycle and 150 MHz, how many microseconds do 30000 transfers take at best?", unit: "us", answer: 200, relativeTolerance: 0, explanation: "30000 / 150000000 s = 0.0002 s = 200 microseconds." },
      { id: "incr", type: "single-choice", prompt: "Reading samples from the ADC's FIFO register into an array, which increments should be set?", options: [
        { id: "a", text: "Read increment off, write increment on" },
        { id: "b", text: "Both on" },
        { id: "c", text: "Read increment on, write increment off" },
      ], correctOptionId: "a", explanation: "The FIFO is one fixed register; the array is walked through." },
      { id: "dreq", type: "single-choice", prompt: "What does a DREQ do?", options: [
        { id: "a", text: "Lets a peripheral pace the DMA so it transfers only when the peripheral is ready" },
        { id: "b", text: "Speeds up the DMA" },
        { id: "c", text: "Raises an interrupt when the copy finishes" },
      ], correctOptionId: "a", explanation: "Without pacing the DMA would read an empty FIFO or overrun a transmitter." },
    ],
  },
};
