import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const clockAndResetLab: LessonContent = {
  slug: "clock-and-reset-lab",
  title: "Lab: measure the clocks and read the reset reason",
  summary: "Use the RP2350's built-in frequency counter to measure every clock, route the system clock out to a pin and measure it with the logic analyzer, change the system clock and watch what follows it, and print why the chip last reset.",
  estimatedMinutes: 50,
  reviewStatus: "draft",
  objectives: [
    "Measure on-chip clocks with the frequency counter and confirm one with an external instrument.",
    "Change the system clock and explain which parts of the chip change speed and which do not.",
    "Trigger different resets and identify each from the CHIP_RESET register.",
  ],
  prerequisites: ["reset-sources-and-brown-out", "clock-sources-and-plls"],
  blocks: [
    { type: "heading", text: "Lab objective" },
    { type: "paragraph", text: "The last two lessons described the clock tree and the reset sources. Now you will see them on your own board. The RP2350 contains a frequency counter (FC0) that can measure any of its clocks against clk_ref, and clock outputs that can put a divided clock on a GPIO for an external instrument. You will use both, then reset the board in different ways and read back the cause." },
    { type: "key-terms", terms: [
      { term: "Frequency counter (FC0)", meaning: "An RP2350 block that counts edges of a chosen clock over a known time to measure its frequency." },
      { term: "clk_gpout0", meaning: "A clock generator whose output can be routed to a GPIO pin, such as GP21." },
      { term: "set_sys_clock_khz()", meaning: "SDK function that reprograms PLL_SYS and clk_sys to a new frequency." },
      { term: "CHIP_RESET", meaning: "The power manager register recording which chip-level source caused the last reset." },
    ] },
    { type: "heading", text: "Wiring" },
    { type: "table", caption: "Connections", headers: ["From", "To", "Notes"], rows: [
      ["GP21 (physical pin 27)", "Logic analyzer CH0", "clk_sys divided by 1500"],
      ["GND (physical pin 28)", "Logic analyzer GND", "Connect ground first"],
      ["RUN (physical pin 30)", "One side of a push button", "The reset input"],
      ["Other side of the button", "GND (pin 28)", "Pressing it resets the chip"],
    ] },
    { type: "heading", text: "The program" },
    { type: "code", language: "c", filename: "main.c", code: "#include <stdio.h>\n#include \"pico/stdlib.h\"\n#include \"hardware/clocks.h\"\n#include \"hardware/structs/powman.h\"\n\n#define GPOUT_PIN  21    /* GP21 (physical pin 27) can output clk_gpout0 */\n\nstatic void print_reset_reason(void) {\n    uint32_t r = powman_hw->chip_reset;   /* POWMAN CHIP_RESET: why we last reset */\n    printf(\"Reset reason bits: 0x%08lx\\n\", (unsigned long)r);\n    if (r & POWMAN_CHIP_RESET_HAD_POR_BITS)     printf(\"  power-on reset\\n\");\n    if (r & POWMAN_CHIP_RESET_HAD_BOR_BITS)     printf(\"  brown-out reset\\n\");\n    if (r & POWMAN_CHIP_RESET_HAD_RUN_LOW_BITS) printf(\"  RUN pin pulled low\\n\");\n    if (r & POWMAN_CHIP_RESET_HAD_DP_RESET_REQ_BITS) printf(\"  debugger reset request\\n\");\n    if (r & POWMAN_CHIP_RESET_HAD_GLITCH_DETECT_BITS) printf(\"  glitch detector\\n\");\n    if (r & (POWMAN_CHIP_RESET_HAD_WATCHDOG_RESET_RSM_BITS |\n             POWMAN_CHIP_RESET_HAD_WATCHDOG_RESET_SWCORE_BITS |\n             POWMAN_CHIP_RESET_HAD_WATCHDOG_RESET_POWMAN_BITS |\n             POWMAN_CHIP_RESET_HAD_WATCHDOG_RESET_POWMAN_ASYNC_BITS))\n        printf(\"  watchdog\\n\");\n}\n\nstatic void print_clocks(void) {\n    /* The frequency counter (FC0) measures each clock against clk_ref. */\n    printf(\"  pll_sys  %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_PLL_SYS_CLKSRC_PRIMARY));\n    printf(\"  pll_usb  %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_PLL_USB_CLKSRC_PRIMARY));\n    printf(\"  xosc     %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_XOSC_CLKSRC));\n    printf(\"  rosc     %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_ROSC_CLKSRC));\n    printf(\"  clk_sys  %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_CLK_SYS));\n    printf(\"  clk_ref  %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_CLK_REF));\n    printf(\"  clk_peri %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_CLK_PERI));\n    printf(\"  clk_usb  %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_CLK_USB));\n    printf(\"  clk_adc  %7lu kHz\\n\", (unsigned long)frequency_count_khz(CLOCKS_FC0_SRC_VALUE_CLK_ADC));\n}\n\nint main(void) {\n    stdio_init_all();\n    sleep_ms(3000);                       /* time to open the serial monitor */\n\n    print_reset_reason();\n\n    /* Put clk_sys / 1500 on GP21 so the logic analyzer can measure it. */\n    clock_gpio_init(GPOUT_PIN, CLOCKS_CLK_GPOUT0_CTRL_AUXSRC_VALUE_CLK_SYS, 1500);\n\n    printf(\"Clocks as the SDK set them up:\\n\");\n    print_clocks();\n    sleep_ms(10000);                      /* measure GP21 now: expect 100 kHz */\n\n    /* Slow the system clock to 48 MHz. The USB clock has its own PLL. */\n    set_sys_clock_khz(48000, true);\n    printf(\"After set_sys_clock_khz(48000):\\n\");\n    print_clocks();                       /* GP21 should now be 32 kHz */\n\n    while (true) {\n        sleep_ms(1000);\n    }\n}\n", caption: "Built with Pico SDK 2.2.0 for pico2_w with -Wall -Wextra and no warnings. powman_hw->chip_reset reads the CHIP_RESET register described in the reset lesson." },
    { type: "code", language: "makefile", filename: "CMakeLists.txt", code: "cmake_minimum_required(VERSION 3.13)\ninclude(pico_sdk_import.cmake)\nproject(lab_clocks C CXX ASM)\npico_sdk_init()\n\nadd_executable(lab_clocks main.c)\ntarget_compile_options(lab_clocks PRIVATE -Wall -Wextra)\ntarget_link_libraries(lab_clocks pico_stdlib hardware_clocks)\n\npico_enable_stdio_usb(lab_clocks 1)\npico_enable_stdio_uart(lab_clocks 0)\n\npico_add_extra_outputs(lab_clocks)\n", caption: "hardware_clocks provides frequency_count_khz(), clock_gpio_init() and set_sys_clock_khz()." },
    { type: "heading", text: "Part 1: measure the clocks" },
    { type: "list", style: "numbered", items: [
      "Build, load and open tio /dev/ttyACM0 within three seconds of the board starting.",
      "Record the reset reason and every clock frequency printed. Compare them with the SDK's configuration from the clocks lesson: 150 MHz for PLL_SYS and clk_sys, 48 MHz for PLL_USB, clk_usb and clk_adc, 12 MHz for the crystal and clk_ref.",
      "During the 10-second pause, capture GP21 with the logic analyzer at 2 MHz or more and measure its frequency. It should be clk_sys / 1500 = 100 kHz.",
      "After the pause the program switches clk_sys to 48 MHz. Record the new readings and measure GP21 again: 48 MHz / 1500 = 32 kHz.",
    ] },
    { type: "paragraph", text: "Notice which clocks changed. clk_usb and clk_adc stay at 48 MHz because they come from PLL_USB, so the USB serial connection keeps working. clk_ref stays at 12 MHz, so sleep_ms() still lasts exactly as long as before. Note whether clk_peri followed clk_sys on your board. A clock that is switched off reads as 0 kHz in the frequency counter: record whether the ring oscillator is still running after the SDK has moved to the crystal." },
    { type: "heading", text: "Part 2: read the reset reason" },
    { type: "list", style: "numbered", items: [
      "Unplug the USB cable and plug it back in. Reopen tio quickly. Expect the power-on reset flag.",
      "Press the button on RUN. Expect the RUN pin flag.",
      "Optional: load the watchdog lab from the Embedded C path, let it reset, then load this program again by holding BOOTSEL. Compare what you see; loading a UF2 restarts the chip through the bootrom, which also leaves its own mark.",
    ] },
    { type: "reasoning", title: "Measured values versus expected values", points: [
      { claim: "The frequency counter measures against clk_ref.", explanation: "Its accuracy is only as good as clk_ref, which comes from the crystal once the SDK has started." },
      { claim: "The logic analyzer has its own crystal.", explanation: "Agreement between the two independent measurements is good evidence that both are right." },
      { claim: "Small differences are normal.", explanation: "A 24 MHz analyzer can only time edges to about 42 ns, and both crystals have small errors measured in parts per million." },
    ] },
    { type: "worked-example", title: "What can the analyzer resolve?", problem: "Your logic analyzer samples at 24 MHz. You measure the 100 kHz GP21 signal over 1000 periods. What is the time resolution of one sample, and roughly how precise is a frequency measured over 1000 periods?", steps: [
      "One sample period = 1 / 24000000 s = 41.7 ns.",
      "1000 periods of 100 kHz last 1000 x 10 microseconds = 10 ms.",
      "The start and end edges can each be off by up to one sample, so the error is about 2 x 41.7 ns = 83 ns in 10 ms.",
      "Relative precision = 83 ns / 10 ms = 0.0000083, about 8 parts per million, or 0.8 Hz at 100 kHz.",
    ], answer: "41.7 ns per sample, and about 8 parts per million over 1000 periods. Measuring over many periods averages away the sampling resolution." },
    { type: "callout", tone: "warning", title: "Troubleshooting", text: "No serial output: the program waits three seconds at start-up, so open tio quickly, or press the RUN button once tio is open. GP21 shows nothing: check you are on physical pin 27 and the analyzer ground is connected. Frequencies read 0: that clock is switched off, which is a valid result to record." },
    { type: "callout", tone: "info", title: "Expected learning outcome", text: "You have measured the clock tree from inside and outside the chip, seen which clocks follow a change to clk_sys, and identified real reset causes from a register. These are routine checks when bringing up a new board." },
    { type: "callout", tone: "safety", title: "Safety", text: "Only connect the RUN pin to GND through the button; never to a voltage source. Keep everything at 3.3 V from USB." },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, ref.picoSdkGuide],
  assessment: {
    title: "Checkpoint: clock and reset lab",
    passingPercent: 67,
    questions: [
      { id: "gpout", type: "numeric", prompt: "clk_sys is 150 MHz and clk_gpout0 divides it by 1500. What frequency appears on GP21, in kHz?", unit: "kHz", answer: 100, relativeTolerance: 0, explanation: "150000 kHz / 1500 = 100 kHz." },
      { id: "after", type: "numeric", prompt: "After set_sys_clock_khz(48000) with the same divider of 1500, what frequency appears on GP21, in kHz?", unit: "kHz", answer: 32, relativeTolerance: 0, explanation: "48000 kHz / 1500 = 32 kHz." },
      { id: "res", type: "numeric", prompt: "A logic analyzer samples at 16 MHz. What is its time resolution in nanoseconds?", unit: "ns", answer: 62.5, relativeTolerance: 0, explanation: "1 / 16000000 s = 62.5 ns." },
      { id: "usb", type: "single-choice", prompt: "Why does USB serial keep working after clk_sys is changed to 48 MHz?", options: [
        { id: "a", text: "clk_usb comes from PLL_USB, which was not changed" },
        { id: "b", text: "USB does not need a clock" },
        { id: "c", text: "The SDK switches USB off" },
      ], correctOptionId: "a", explanation: "Separate PLLs keep USB's required 48 MHz independent of the system clock." },
    ],
  },
};
