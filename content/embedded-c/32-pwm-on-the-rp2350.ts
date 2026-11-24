import type { LessonContent } from "../../src/domain/learning/content-schema";
import { refs as ef } from "../electronics-foundations/shared";
import { ref } from "./shared";

export const pwmOnTheRp2350: LessonContent = {
  slug: "pwm-on-the-rp2350",
  title: "PWM on the RP2350",
  summary: "Generate pulse-width modulation in hardware: how an RP2350 PWM slice counts, how TOP, the clock divider and the compare level set frequency and duty cycle, and how to fade an LED smoothly and check the result with a logic analyzer.",
  estimatedMinutes: 40,
  reviewStatus: "draft",
  objectives: [
    "Explain how a PWM slice's counter, TOP value and compare level produce a waveform.",
    "Calculate the TOP and divider for a wanted frequency, and the compare level for a wanted duty cycle.",
    "Configure a PWM output with the Pico SDK and verify its frequency and duty cycle by measurement.",
  ],
  prerequisites: ["hardware-timers-and-alarms", "digital-signals-and-timing"],
  blocks: [
    { type: "heading", text: "Analogue-looking output from a digital pin" },
    { type: "paragraph", text: "A GPIO pin can only be high or low. But if you switch it on and off fast enough, an LED's brightness, a motor's speed or a heater's power responds to the average: on for a quarter of the time gives about a quarter of the power. This is pulse-width modulation (PWM), which you met as a signal in Electronics Foundations. Doing it with a loop that toggles a pin would keep the processor busy and wobble whenever an interrupt arrived. The RP2350 has dedicated PWM hardware that does it with perfect regularity while the processor does something else." },
    { type: "key-terms", terms: [
      { term: "PWM", meaning: "Pulse-width modulation: a square wave whose high time is varied to control average power." },
      { term: "Duty cycle", meaning: "The fraction of each period that the signal is high, usually given in percent." },
      { term: "Slice", meaning: "One RP2350 PWM unit, with its own counter and two outputs, A and B. The chip has twelve." },
      { term: "TOP (wrap)", meaning: "The highest count. The counter runs 0, 1, ..., TOP, then starts again, so one period is TOP + 1 counts." },
      { term: "Compare level (CC)", meaning: "The output is high while the counter is below this value, and low from it up to TOP." },
      { term: "Clock divider", meaning: "Slows the counting: the counter advances once every DIV system clock cycles. DIV has 8 integer and 4 fractional bits." },
    ] },
    { type: "heading", text: "How a slice makes a waveform" },
    { type: "paragraph", text: "Each slice has a 16-bit counter. The system clock, divided by the slice's clock divider, makes it count up from 0 to TOP, then wrap to 0 again. Each output compares the counter with its compare level: while the counter is less than the level, the output is high; once it reaches the level, the output goes low until the wrap. So the level sets how long the pulse lasts, and TOP sets how long the whole period is. A level of 0 gives a constant low, and a level of TOP + 1 gives a constant high (datasheet section 12.5)." },
    { type: "paragraph", text: "The twelve slices each drive two pins. For GPIO 0 to 31, the slice number is (GPIO / 2) mod 8 and even GPIOs are channel A, odd ones channel B. So GP15 is slice 7, channel B, and so is GP31. Two pins on the same slice share its frequency but can have different duty cycles." },
    { type: "equation", expression: "f_PWM = f_sys / ((TOP + 1) × DIV)", description: "PWM frequency of a slice in normal (not phase-correct) mode, from the RP2350 datasheet section 12.5.2.6.", inWords: "The PWM frequency is the system clock divided by the number of counts in one period and by the clock divider. A bigger TOP or a bigger divider means a slower PWM.", variables: [
      { symbol: "f_PWM", meaning: "PWM output frequency", unit: "hertz (Hz)" },
      { symbol: "f_sys", meaning: "system clock (150 MHz by default with the Pico SDK on RP2350)", unit: "hertz (Hz)" },
      { symbol: "TOP", meaning: "the slice's wrap value, 0 to 65535", unit: "counts" },
      { symbol: "DIV", meaning: "clock divider, DIV_INT + DIV_FRAC / 16, from 1 to 256", unit: "no unit" },
    ] },
    { type: "equation", expression: "duty = CC / (TOP + 1)", description: "Duty cycle of an output in normal mode.", inWords: "The fraction of time the output is high is the compare level divided by the number of counts in one period.", variables: [
      { symbol: "duty", meaning: "fraction of the period that the output is high", unit: "0 to 1" },
      { symbol: "CC", meaning: "the channel's compare level", unit: "counts" },
      { symbol: "TOP", meaning: "the slice's wrap value", unit: "counts" },
    ] },
    { type: "reasoning", title: "How to choose TOP and the divider", points: [
      { claim: "TOP sets the resolution.", explanation: "There are TOP + 1 possible duty steps, so TOP = 999 gives 1000 steps of 0.1 %. Bigger TOP gives finer control." },
      { claim: "The divider then sets the frequency.", explanation: "Rearranging the formula: DIV = f_sys / ((TOP + 1) x f_PWM). It must be from 1 to 256." },
      { claim: "Pick the frequency for the load.", explanation: "LEDs need more than about 100 Hz to look steady; 1 kHz is a safe choice. Motors often use 20 kHz or more to stay above hearing." },
    ] },
    { type: "worked-example", title: "1 kHz with 1000 steps", problem: "With a 150 MHz system clock, choose TOP and DIV for a 1 kHz PWM with 1000 duty steps, then find the compare level for 25 % duty.", steps: [
      "1000 steps means TOP + 1 = 1000, so TOP = 999.",
      "DIV = 150000000 / (1000 x 1000) = 150. That is within 1 to 256, so it fits.",
      "Check: f_PWM = 150000000 / (1000 x 150) = 1000 Hz.",
      "For 25 % duty, CC = 0.25 x (TOP + 1) = 0.25 x 1000 = 250.",
    ], answer: "TOP = 999, DIV = 150 and CC = 250. The output is high for 250 microseconds of every 1 ms period." },
    { type: "heading", text: "Fading an LED" },
    { type: "code", language: "c", filename: "main.c", code: "#include \"pico/stdlib.h\"\n#include \"hardware/pwm.h\"\n\n#define LED_PIN  15      /* GP15 is PWM slice 7, channel B */\n#define WRAP     999u    /* TOP: the counter runs 0..999, 1000 steps */\n#define CLKDIV   150.0f  /* 150 MHz / 150 = 1 MHz count rate */\n\nint main(void) {\n    gpio_set_function(LED_PIN, GPIO_FUNC_PWM);\n    uint slice = pwm_gpio_to_slice_num(LED_PIN);\n\n    pwm_config cfg = pwm_get_default_config();\n    pwm_config_set_clkdiv(&cfg, CLKDIV);\n    pwm_config_set_wrap(&cfg, WRAP);        /* 1 MHz / 1000 = 1 kHz PWM */\n    pwm_init(slice, &cfg, true);            /* load the settings and start */\n\n    while (true) {\n        /* Fade up then down. Squaring the step makes the change look even\n           to the eye, which is far more sensitive to changes in dim light. */\n        for (uint32_t i = 0; i <= 100; i++) {\n            pwm_set_gpio_level(LED_PIN, (uint16_t)(i * i * (WRAP + 1u) / 10000u));\n            sleep_ms(10);\n        }\n        for (int32_t i = 100; i >= 0; i--) {\n            pwm_set_gpio_level(LED_PIN, (uint16_t)((uint32_t)(i * i) * (WRAP + 1u) / 10000u));\n            sleep_ms(10);\n        }\n    }\n}\n", caption: "Uses the same LED on GP15 as earlier labs. Built with Pico SDK 2.2.0 for pico2_w with -Wall -Wextra and no warnings." },
    { type: "code", language: "makefile", filename: "CMakeLists.txt", code: "cmake_minimum_required(VERSION 3.13)\ninclude(pico_sdk_import.cmake)\nproject(lab_pwm C CXX ASM)\npico_sdk_init()\n\nadd_executable(lab_pwm main.c)\ntarget_compile_options(lab_pwm PRIVATE -Wall -Wextra)\ntarget_link_libraries(lab_pwm pico_stdlib hardware_pwm)\npico_add_extra_outputs(lab_pwm)\n", caption: "hardware_pwm is the SDK library for the PWM block." },
    { type: "paragraph", text: "Why square the step? Your eye responds to brightness roughly logarithmically: the step from 1 % to 2 % looks large, while 91 % to 92 % looks like nothing. A linear ramp therefore seems to jump up quickly and then sit at full brightness. Squaring the step spends more time at low levels, so the fade looks even. This is the same idea as gamma correction in displays." },
    { type: "heading", text: "Measure it" },
    { type: "paragraph", text: "Put a logic analyzer on GP15 and capture at 2 MHz or faster. PulseView's measurement tools show the period and duty cycle directly. You should measure a period of 1.000 ms (1 kHz) whatever the brightness, while the high time changes between 0 and 1 ms. If the period is not 1 ms, check the divider and TOP. This is a physical measurement, and it confirms that the crystal-based 150 MHz clock the SDK sets up is accurate, unlike the ring oscillator in the bare-metal lab." },
    { type: "callout", tone: "warning", title: "Driving more than an LED", text: "A GPIO can only supply a few milliamps. To drive a motor, a high-power LED strip or a relay from PWM, use the pin to switch a transistor or MOSFET, with a flyback diode across any coil, as in the transistor lessons of Electronics Foundations. Never connect a motor directly to a GPIO." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "PWM controls physical things: motors, heaters, valves and power supplies. Firmware that lets an out-of-range value reach a compare register can drive a device harder than its design allows. Checking limits before writing to output hardware, and choosing a safe state at start-up, are basic safety habits." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "A slice counts 0 to TOP; an output is high while the count is below its compare level.",
      "f_PWM = f_sys / ((TOP + 1) x DIV) and duty = CC / (TOP + 1).",
      "Choose TOP for resolution, then the divider for frequency.",
      "Measure frequency and duty with the logic analyzer rather than trusting the arithmetic alone.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ef.harrisDigital, { title: "Raspberry Pi Pico-series C/C++ SDK", publisher: "Raspberry Pi Ltd", url: "https://datasheets.raspberrypi.com/pico/raspberry-pi-pico-c-sdk.pdf", kind: "reference" }],
  assessment: {
    title: "Checkpoint: PWM",
    passingPercent: 67,
    questions: [
      { id: "freq", type: "numeric", prompt: "f_sys = 150 MHz, TOP = 7499 and DIV = 1. What is the PWM frequency in kHz?", unit: "kHz", answer: 20, relativeTolerance: 0.001, explanation: "150000000 / (7500 x 1) = 20000 Hz = 20 kHz." },
      { id: "cc", type: "numeric", prompt: "TOP = 999. What compare level gives 40 % duty?", unit: "counts", answer: 400, relativeTolerance: 0, explanation: "CC = 0.40 x (999 + 1) = 400." },
      { id: "div", type: "numeric", prompt: "With f_sys = 150 MHz and TOP = 4999, what divider gives 100 Hz?", unit: "", answer: 300, relativeTolerance: 0, explanation: "DIV = 150000000 / (5000 x 100) = 300. That is above the maximum of 256, so this TOP is too large for 100 Hz; reduce TOP." },
      { id: "slice", type: "single-choice", prompt: "Which slice and channel drive GP14?", options: [
        { id: "a", text: "Slice 7, channel A" },
        { id: "b", text: "Slice 7, channel B" },
        { id: "c", text: "Slice 14, channel A" },
      ], correctOptionId: "a", explanation: "(14 / 2) mod 8 = 7, and 14 is even, so channel A." },
    ],
  },
};
