import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const watchdogRecoveryLab: LessonContent = {
  slug: "watchdog-recovery-lab",
  title: "Lab: recover from a hang with the watchdog",
  summary: "Use the RP2350 watchdog timer to reset the chip automatically when the program stops responding, tell a watchdog reset from a normal start, keep a count across resets, and learn where to feed the watchdog so it catches real failures.",
  estimatedMinutes: 45,
  reviewStatus: "draft",
  objectives: [
    "Explain how a watchdog timer detects that software has stopped working.",
    "Enable and feed the RP2350 watchdog with the Pico SDK, and detect a watchdog reset at start-up.",
    "Decide where in a program to feed the watchdog so it catches real failures instead of hiding them.",
  ],
  prerequisites: ["adc-dma-capture-lab", "hardware-timers-and-alarms"],
  blocks: [
    { type: "heading", text: "Lab objective" },
    { type: "paragraph", text: "Firmware runs for months with nobody watching. If a bug, electrical noise or an unexpected input makes it stop responding, there is no one to press reset. A watchdog does it automatically. In this lab you deliberately hang the program with a button press, watch the watchdog reset the chip two seconds later, and have the program report that it was rescued." },
    { type: "key-terms", terms: [
      { term: "Watchdog timer", meaning: "A countdown timer that resets the chip when it reaches zero, unless software reloads it in time." },
      { term: "Feeding (kicking) the watchdog", meaning: "Reloading the countdown to show the program is still working: watchdog_update() in the SDK." },
      { term: "Timeout", meaning: "How long the program may go without feeding the watchdog before it resets the chip." },
      { term: "Scratch register", meaning: "One of eight 32-bit watchdog registers whose contents survive a watchdog reset, used to pass information to the next start." },
      { term: "Hang", meaning: "When a program stops making progress, for example stuck in a loop waiting for something that never happens." },
    ] },
    { type: "heading", text: "How the RP2350 watchdog works" },
    { type: "paragraph", text: "The watchdog (datasheet section 12.9) is a 24-bit counter that counts down once per microsecond tick. Software loads it through the LOAD register; the largest value, 0xFFFFFF, is about 16.7 seconds. If it reaches zero, it triggers a reset of the parts of the chip it is configured to reset. Any chip-level reset, such as power-on or the RUN pin, also resets the watchdog. Eight scratch registers keep their values across a watchdog reset as the SDK configures it, which is how a program can tell what happened before it restarted." },
    { type: "paragraph", text: "The SDK's watchdog_enable(ms, pause_on_debug) sets the timeout and starts the counter; watchdog_update() reloads it. pause_on_debug stops the countdown while a debugger has halted the processor, so stepping through code in the Hardware Debugging path does not trigger resets. watchdog_enable() also writes a marker into scratch register 4, which watchdog_enable_caused_reboot() checks after a restart." },
    { type: "heading", text: "Wiring" },
    { type: "paragraph", text: "The same LED on GP15 (pin 20, through 330 Ohm) and button on GP14 (pin 19, to GND) as in the earlier labs." },
    { type: "heading", text: "The program" },
    { type: "code", language: "c", filename: "main.c", code: "#include <stdio.h>\n#include \"pico/stdlib.h\"\n#include \"hardware/watchdog.h\"\n\n#define LED_PIN      15\n#define BUTTON_PIN   14\n#define TIMEOUT_MS   2000u\n\nint main(void) {\n    stdio_init_all();\n    gpio_init(LED_PIN);\n    gpio_set_dir(LED_PIN, GPIO_OUT);\n    gpio_init(BUTTON_PIN);\n    gpio_pull_up(BUTTON_PIN);\n    sleep_ms(2000);                       /* time to open the serial monitor */\n\n    if (watchdog_enable_caused_reboot()) {\n        /* Scratch register 0 survives the SDK's watchdog reset; the SDK\n           itself keeps its own marker in scratch register 4. */\n        watchdog_hw->scratch[0]++;\n        printf(\"Recovered from a watchdog reset (%lu so far)\\n\",\n               (unsigned long)watchdog_hw->scratch[0]);\n        for (int i = 0; i < 10; i++) {    /* fast blink: we were rescued */\n            gpio_xor_mask(1u << LED_PIN);\n            sleep_ms(50);\n        }\n    } else {\n        watchdog_hw->scratch[0] = 0;\n        printf(\"Normal start\\n\");\n    }\n\n    watchdog_enable(TIMEOUT_MS, true);    /* pause while a debugger halts us */\n\n    while (true) {\n        gpio_xor_mask(1u << LED_PIN);     /* normal slow blink */\n        sleep_ms(250);\n\n        if (!gpio_get(BUTTON_PIN)) {\n            printf(\"Button held: simulating a hang\\n\");\n            while (true) {\n                tight_loop_contents();    /* stuck: nobody feeds the dog */\n            }\n        }\n        watchdog_update();                /* \"still alive\": restart the count */\n    }\n}\n", caption: "Holding the button simulates a hang: the program loops forever without feeding the watchdog. Built with Pico SDK 2.2.0 for pico2_w with -Wall -Wextra and no warnings." },
    { type: "code", language: "makefile", filename: "CMakeLists.txt", code: "cmake_minimum_required(VERSION 3.13)\ninclude(pico_sdk_import.cmake)\nproject(lab_wdog C CXX ASM)\npico_sdk_init()\n\nadd_executable(lab_wdog main.c)\ntarget_compile_options(lab_wdog PRIVATE -Wall -Wextra)\ntarget_link_libraries(lab_wdog pico_stdlib hardware_watchdog)\n\n# printf over the USB cable.\npico_enable_stdio_usb(lab_wdog 1)\npico_enable_stdio_uart(lab_wdog 0)\n\npico_add_extra_outputs(lab_wdog)\n", caption: "hardware_watchdog is the SDK's watchdog library." },
    { type: "heading", text: "Run it" },
    { type: "list", style: "numbered", items: [
      "Build, load the UF2 and open tio /dev/ttyACM0. You should see 'Normal start' and a slow blink.",
      "Hold the button. The serial monitor prints 'Button held: simulating a hang' and the LED stops.",
      "About two seconds later the chip resets. The USB connection drops and comes back (tio reconnects by itself), the LED blinks fast, and the program prints that it recovered, with a count.",
      "Hang it again and the count goes up. Unplug and replug the USB cable: power-on clears everything, and you see 'Normal start' again.",
    ] },
    { type: "reasoning", title: "Where to feed the watchdog", points: [
      { claim: "Feed it only when real work has completed.", explanation: "Put watchdog_update() at the end of the main loop, after each job has finished, so a stuck job stops the feeding." },
      { claim: "Never feed it from a timer interrupt.", explanation: "Interrupts keep running even when main() is stuck, so feeding from one hides exactly the hangs the watchdog exists to catch." },
      { claim: "Choose a timeout longer than the slowest normal loop.", explanation: "Otherwise the watchdog resets a healthy device during a legitimately slow operation, such as writing to flash." },
    ] },
    { type: "worked-example", title: "Choosing a timeout", problem: "A device's main loop normally takes 40 ms, but once an hour it saves settings to flash, which takes up to 600 ms. The designers want a safety margin of at least 2 times. What timeout should they choose, and is it allowed?", steps: [
      "The longest legitimate gap between feeds is 600 ms plus the rest of that loop, about 640 ms.",
      "With a margin of 2, the timeout must be at least 2 x 640 = 1280 ms.",
      "A round value such as 1500 ms or 2000 ms works. Both are well below the RP2350's maximum of about 16.7 seconds.",
    ], answer: "At least 1280 ms; 1500 to 2000 ms is a sensible choice and well within the 16.7 s limit." },
    { type: "callout", tone: "warning", title: "Troubleshooting", text: "It never resets: check that the hang loop really skips watchdog_update(), and that no debugger is attached with pause_on_debug set. It resets all the time: something in the normal loop takes longer than the timeout, or watchdog_update() is not reached; print the time each loop takes. The recovered message never appears: open the serial monitor quickly; the program waits 2 seconds after each start to give you time." },
    { type: "callout", tone: "info", title: "Expected learning outcome", text: "You have seen a device rescue itself from a hang, told a watchdog reset apart from a power-on, and carried information across the reset. You also know the most common mistake: feeding the watchdog from somewhere that keeps running when the real work has stopped." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "A watchdog turns many failures, including some caused deliberately, from 'stuck forever' into 'restarted in two seconds', which is an important part of keeping a device available. But a device that silently reboots again and again is also a sign of trouble: logging resets, as the scratch counter does here, lets you notice repeated faults instead of hiding them." },
    { type: "callout", tone: "safety", title: "Safety", text: "3.3 V from USB only. In a real product, think about what the hardware does during and just after a reset: outputs go back to their default state, so choose wiring where that default is safe." },
  ],
  resources: [ref.rp2350Datasheet, { title: "Raspberry Pi Pico-series C/C++ SDK", publisher: "Raspberry Pi Ltd", url: "https://datasheets.raspberrypi.com/pico/raspberry-pi-pico-c-sdk.pdf", kind: "reference" }, ref.cwe(835, "Loop with Unreachable Exit Condition ('Infinite Loop')")],
  assessment: {
    title: "Checkpoint: watchdog",
    passingPercent: 67,
    questions: [
      { id: "max", type: "numeric", prompt: "The watchdog counter is 24 bits and counts once per microsecond. What is the longest timeout in seconds, to one decimal place?", unit: "s", answer: 16.8, relativeTolerance: 0.01, explanation: "2 to the power 24 = 16,777,216 microseconds, about 16.8 s (the datasheet says approximately 16.7 s for the maximum load of 0xFFFFFF)." },
      { id: "timeout", type: "numeric", prompt: "The slowest normal loop takes 300 ms and you want a margin of 3 times. What is the minimum timeout in ms?", unit: "ms", answer: 900, relativeTolerance: 0, explanation: "3 x 300 = 900 ms." },
      { id: "where", type: "single-choice", prompt: "Why is feeding the watchdog from a periodic timer interrupt a mistake?", options: [
        { id: "a", text: "Interrupts keep running when main() is stuck, so the watchdog never sees the hang" },
        { id: "b", text: "The watchdog cannot be fed from an interrupt" },
        { id: "c", text: "It uses too much power" },
      ], correctOptionId: "a", explanation: "The watchdog should be fed by the code whose progress you want to check." },
      { id: "scratch", type: "single-choice", prompt: "How does the lab program know how many watchdog resets have happened?", options: [
        { id: "a", text: "It counts them in a watchdog scratch register, which survives the watchdog reset" },
        { id: "b", text: "It stores the count in a normal global variable" },
        { id: "c", text: "The bootrom counts them" },
      ], correctOptionId: "a", explanation: "RAM variables restart from their initial values; the scratch registers keep their contents across the SDK's watchdog reset." },
    ],
  },
};
