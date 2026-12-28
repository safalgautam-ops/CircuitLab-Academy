import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const blinkWithRegistersLab: LessonContent = {
  slug: "blink-with-registers-lab",
  title: "Lab: blink and read a button with registers on the Pico 2 W",
  summary: "Wire an LED and a button to the Pico 2 W, then control them with nothing but RP2350 register writes, measuring time with the TIMER0 microsecond counter.",
  estimatedMinutes: 50,
  reviewStatus: "draft",
  objectives: [
    "Set up the Pico SDK on Arch Linux and build a program for the Pico 2 W.",
    "Drive an output and read an input using only RP2350 registers.",
    "Use the TIMER0 microsecond counter for an accurate delay that survives counter wraparound.",
  ],
  prerequisites: ["rp2350-gpio-registers", "toolchain-on-arch-linux", "breadboards-and-prototyping"],
  blocks: [
    { type: "heading", text: "Lab objective" },
    { type: "paragraph", text: "In this lab your own code takes control of real hardware at the register level. You will blink an LED and make it blink faster while a button is held, without calling any SDK GPIO functions: every pin operation is a write or read of an RP2350 register you looked up in the datasheet. The Pico SDK is used only to boot the chip and start its clocks; in the next module you will replace even that with your own startup code." },
    { type: "key-terms", terms: [
      { term: "Pico SDK", meaning: "Raspberry Pi's official C/C++ software development kit for RP2040 and RP2350 boards, built with CMake." },
      { term: "CMake", meaning: "A tool that generates build files from a project description (CMakeLists.txt). The Pico SDK uses it." },
      { term: "UF2", meaning: "A file format for drag-and-drop flashing. Copying a .uf2 onto the board's USB drive writes it to flash." },
      { term: "TIMERAWL", meaning: "TIMER0 register at offset 0x028: the low 32 bits of a counter that increases once per microsecond." },
      { term: "Current-limiting resistor", meaning: "A resistor in series with an LED that sets its current, as in Electronics Foundations." },
      { term: "Pull-up resistor", meaning: "A resistor (here, inside the RP2350's pad) that holds an input high until a button pulls it to ground." },
    ] },
    { type: "heading", text: "Equipment" },
    { type: "list", style: "bullet", items: [
      "Raspberry Pi Pico 2 W with header pins soldered, on a breadboard.",
      "One LED and one 330 Ohm resistor (any value from about 220 to 1k Ohm works).",
      "One tactile push button.",
      "Jumper wires and a micro-USB data cable (some cables only carry power).",
    ] },
    { type: "heading", text: "Wiring" },
    { type: "table", caption: "Connections (physical pin numbers count from pin 1 at the USB end, beside the pin 1 marking)", headers: ["From", "To", "Notes"], rows: [
      ["GP15 (physical pin 20)", "330 Ohm resistor, then LED anode (long leg)", "Output"],
      ["LED cathode (short leg, flat side)", "GND (physical pin 18)", "Return path"],
      ["GP14 (physical pin 19)", "One side of the button", "Input, internal pull-up"],
      ["Other side of the button", "GND (physical pin 18)", "Pressing pulls GP14 to 0 V"],
    ] },
    { type: "callout", tone: "info", title: "Current through the LED", text: "With a 3.3 V output, a red LED dropping about 1.9 V and a 330 Ohm resistor, the current is about (3.3 - 1.9) / 330 = 4.2 mA, comfortably low for both the LED and the pin. Place a button across the breadboard's centre gap so its two sides are not shorted together." },
    { type: "heading", text: "Software setup on Arch Linux" },
    { type: "code", language: "bash", filename: "terminal", code: "# Build tools and the Arm cross-compiler with its C library\nsudo pacman -S --needed base-devel cmake git python arm-none-eabi-gcc arm-none-eabi-newlib\n\n# Get the Pico SDK and its submodules\nmkdir -p ~/pico && cd ~/pico\ngit clone https://github.com/raspberrypi/pico-sdk.git\ncd pico-sdk && git submodule update --init && cd ..\n\n# Create the project and copy the SDK's import helper into it\nmkdir blink_registers && cd blink_registers\ncp ~/pico/pico-sdk/external/pico_sdk_import.cmake .\n", caption: "pico_sdk_import.cmake is how the SDK's own README sets up a new project." },
    { type: "code", language: "makefile", filename: "CMakeLists.txt", code: "cmake_minimum_required(VERSION 3.13)\n\n# pico_sdk_import.cmake is copied from pico-sdk/external/ into this folder.\n# It must be included before project().\ninclude(pico_sdk_import.cmake)\n\nproject(blink_registers C CXX ASM)\npico_sdk_init()\n\nadd_executable(blink_registers main.c)\n\n# The SDK boots the chip and starts the clocks; our code drives GPIO itself.\ntarget_link_libraries(blink_registers pico_stdlib)\n\n# Also produce the .uf2 file for drag-and-drop loading.\npico_add_extra_outputs(blink_registers)\n", caption: "A minimal project following the template in the Pico SDK README. (Shown with makefile highlighting; it is a CMake file.)" },
    { type: "code", language: "c", filename: "main.c", code: "#include <stdint.h>\n\n/* Lab: blink an LED on GP15 and change speed with a button on GP14, using only\n   RP2350 registers. Addresses and bits from the RP2350 datasheet. The Pico SDK\n   is used only to boot the chip and start the clocks and the microsecond tick. */\n\n#define RESETS_BASE        0x40020000u\n#define IO_BANK0_BASE      0x40028000u\n#define PADS_BANK0_BASE    0x40038000u\n#define TIMER0_BASE        0x400b0000u\n#define SIO_BASE           0xd0000000u\n#define REG_ALIAS_CLR_BITS 0x3000u\n\n#define REG(addr)          (*(volatile uint32_t *)(uintptr_t)(addr))\n\n#define RESETS_RESET_DONE  REG(RESETS_BASE + 0x8u)\n#define RESET_IO_BANK0     (1u << 6)\n#define RESET_PADS_BANK0   (1u << 9)\n\n#define GPIO_CTRL(n)       REG(IO_BANK0_BASE + 0x004u + 8u * (n))\n#define PAD_CTRL(n)        REG(PADS_BANK0_BASE + 0x004u + 4u * (n))\n#define FUNCSEL_SIO        5u\n#define PAD_PDE            (1u << 2)\n#define PAD_PUE            (1u << 3)\n#define PAD_IE             (1u << 6)\n#define PAD_OD             (1u << 7)\n#define PAD_ISO            (1u << 8)\n\n#define SIO_GPIO_IN        REG(SIO_BASE + 0x004u)\n#define SIO_GPIO_OUT_CLR   REG(SIO_BASE + 0x020u)\n#define SIO_GPIO_OUT_XOR   REG(SIO_BASE + 0x028u)\n#define SIO_GPIO_OE_SET    REG(SIO_BASE + 0x038u)\n#define SIO_GPIO_OE_CLR    REG(SIO_BASE + 0x040u)\n\n#define TIMER0_TIMERAWL    REG(TIMER0_BASE + 0x028u)   /* microseconds, low 32 bits */\n\n#define LED_PIN    15u   /* physical pin 20 */\n#define BUTTON_PIN 14u   /* physical pin 19, button to GND */\n\nstatic void gpio_blocks_unreset(void) {\n    const uint32_t blocks = RESET_IO_BANK0 | RESET_PADS_BANK0;\n    REG(RESETS_BASE + REG_ALIAS_CLR_BITS) = blocks;\n    while ((RESETS_RESET_DONE & blocks) != blocks) { }\n}\n\nstatic void gpio_to_sio(uint32_t pin, uint32_t pad_bits) {\n    PAD_CTRL(pin) = (PAD_CTRL(pin) & ~(PAD_OD | PAD_PUE | PAD_PDE)) | PAD_IE | pad_bits;\n    GPIO_CTRL(pin) = FUNCSEL_SIO;\n    PAD_CTRL(pin) &= ~PAD_ISO;\n}\n\nstatic void delay_us(uint32_t us) {\n    uint32_t start = TIMER0_TIMERAWL;\n    while ((uint32_t)(TIMER0_TIMERAWL - start) < us) { }   /* unsigned subtraction survives wraparound */\n}\n\nint main(void) {\n    gpio_blocks_unreset();\n\n    SIO_GPIO_OE_CLR = (1u << LED_PIN) | (1u << BUTTON_PIN);\n    SIO_GPIO_OUT_CLR = 1u << LED_PIN;\n    gpio_to_sio(LED_PIN, 0);\n    gpio_to_sio(BUTTON_PIN, PAD_PUE);            /* input with internal pull-up */\n    SIO_GPIO_OE_SET = 1u << LED_PIN;             /* LED pin becomes an output */\n\n    while (1) {\n        int pressed = ((SIO_GPIO_IN >> BUTTON_PIN) & 1u) == 0;   /* pull-up: pressed reads 0 */\n        SIO_GPIO_OUT_XOR = 1u << LED_PIN;\n        delay_us(pressed ? 100000u : 500000u);    /* fast blink while held */\n    }\n}\n", caption: "Every pin operation is a register access. It compiles cleanly with arm-none-eabi-gcc for Cortex-M33 (and, as a check, for the PC). delay_us uses unsigned subtraction, so it keeps working when the 32-bit microsecond count wraps round after about 71.6 minutes." },
    { type: "heading", text: "Build and load" },
    { type: "code", language: "bash", filename: "terminal", code: "cmake -S . -B build -DPICO_BOARD=pico2_w -DPICO_SDK_PATH=$HOME/pico/pico-sdk\ncmake --build build\n# Hold BOOTSEL, plug in the USB cable, release: a drive named RP2350 appears.\n# Copy build/blink_registers.uf2 onto it. The board reboots and runs your code.\n", caption: "PICO_BOARD=pico2_w configures the SDK for the Pico 2 W. The SDK README shows the same -DPICO_BOARD form with pico2 and pico_w." },
    { type: "heading", text: "Expected results" },
    { type: "list", style: "bullet", items: [
      "The LED toggles every 500 ms, so it blinks once a second.",
      "While you hold the button, it toggles every 100 ms, a fast flicker.",
      "Releasing the button returns it to the slow blink.",
    ] },
    { type: "reasoning", title: "Why the delay survives wraparound", points: [
      { claim: "TIMERAWL is a 32-bit count of microseconds.", explanation: "It reaches 4,294,967,295 and wraps to 0 after about 71.6 minutes." },
      { claim: "Unsigned subtraction is modular.", explanation: "now - start is computed modulo 2 to the power 32, so it gives the true elapsed time even if the counter wrapped in between." },
      { claim: "Comparing absolute times would fail.", explanation: "A test such as now < start + us breaks when start + us wraps, which is exactly the bug the subtraction form avoids." },
    ] },
    { type: "worked-example", title: "Elapsed time across a wrap", problem: "start was read as 4,294,967,000 and TIMERAWL now reads 704. How many microseconds have passed, as computed by (uint32_t)(now - start)?", steps: [
      "The counter wrapped: from 4,294,967,000 up to 4,294,967,295 is 295 more counts, then 1 more to reach 0.",
      "From 0 to 704 is another 704 counts.",
      "Total: 295 + 1 + 704 = 1000 microseconds.",
      "In unsigned 32-bit arithmetic, 704 - 4,294,967,000 = 704 + 4,294,967,296 - 4,294,967,000 = 1000, the same answer.",
    ], answer: "1000 microseconds. The unsigned subtraction gives the correct elapsed time across the wrap with no special handling." },
    { type: "callout", tone: "warning", title: "Troubleshooting", text: "LED never lights: check the LED's direction (long leg towards the resistor and GP15) and that the pad's ISO bit is cleared in your code. LED always on or off and the button has no effect: check the button straddles the breadboard gap and goes to GND, and that IE and PUE are set for GP14. No RP2350 drive appears: use a data USB cable and hold BOOTSEL while plugging in. CMake cannot find the SDK: check PICO_SDK_PATH. Build complains about a missing compiler: install arm-none-eabi-gcc and arm-none-eabi-newlib." },
    { type: "callout", tone: "info", title: "Expected learning outcome", text: "You have driven an output and read an input purely through registers you looked up in the datasheet, and measured time with a hardware counter. Use a logic analyzer on GP15 if you have one: you should see a square wave with 500 ms high and low periods, shortening to 100 ms while the button is held." },
    { type: "callout", tone: "safety", title: "Safety", text: "Everything here runs at 3.3 V from USB. Unplug the USB cable before changing wiring, and never connect a GPIO directly to 5 V or to another output." },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, { title: "Raspberry Pi Pico SDK (README and source)", publisher: "Raspberry Pi Ltd", url: "https://github.com/raspberrypi/pico-sdk", kind: "reference" }, { title: "Getting started with Raspberry Pi Pico-series", publisher: "Raspberry Pi Ltd", url: "https://datasheets.raspberrypi.com/pico/getting-started-with-pico.pdf", kind: "reference" }],
  assessment: {
    title: "Checkpoint: register blink lab",
    passingPercent: 67,
    questions: [
      { id: "current", type: "numeric", prompt: "A 3.3 V GPIO drives a red LED (forward voltage about 1.9 V) through 330 Ohm. What is the current, in milliamps, to one decimal place?", unit: "mA", answer: 4.2, relativeTolerance: 0.02, explanation: "(3.3 - 1.9) / 330 = 1.4 / 330 = 0.00424 A, about 4.2 mA." },
      { id: "wrap", type: "numeric", prompt: "start = 4294967200 and now = 300 (after a wrap). What does (uint32_t)(now - start) give, in microseconds?", unit: "us", answer: 396, relativeTolerance: 0, explanation: "300 + 4,294,967,296 - 4,294,967,200 = 396." },
      { id: "pressed", type: "single-choice", prompt: "In main.c, why does pressed test for a 0 bit rather than a 1?", options: [
        { id: "a", text: "The pin has a pull-up and the button connects it to ground, so pressed reads 0" },
        { id: "b", text: "SIO inverts all inputs" },
        { id: "c", text: "Buttons always produce 0" },
      ], correctOptionId: "a", explanation: "With a pull-up, the idle level is 1; pressing pulls the pin to 0 V." },
      { id: "sdk", type: "single-choice", prompt: "What is the Pico SDK used for in this lab?", options: [
        { id: "a", text: "Only to boot the chip and start the clocks and microsecond tick; GPIO is done with our register code" },
        { id: "b", text: "All the GPIO operations" },
        { id: "c", text: "Nothing; it is not needed at all" },
      ], correctOptionId: "a", explanation: "main.c touches GPIO only through registers; the SDK provides startup code and clock setup." },
    ],
  },
};
