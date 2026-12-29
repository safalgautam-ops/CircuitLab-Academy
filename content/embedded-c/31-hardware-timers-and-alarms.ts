import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const hardwareTimersAndAlarms: LessonContent = {
  slug: "hardware-timers-and-alarms",
  title: "Hardware timers and alarms",
  summary: "Why firmware measures time with hardware counters instead of delay loops, how the RP2350's 64-bit microsecond timer and its four alarms work, and how to build a blink that never drifts by scheduling each alarm from the last one.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Describe the RP2350 TIMER0 counter, its tick source and its four alarms.",
    "Arm an alarm, handle its interrupt and re-arm it from a Pico SDK program.",
    "Explain why scheduling from the previous deadline avoids drift, and calculate the drift of the naive approach.",
  ],
  prerequisites: ["button-interrupt-lab", "shared-data-and-race-conditions"],
  blocks: [
    { type: "heading", text: "Time from hardware, not from loops" },
    { type: "paragraph", text: "In the bare-metal lab you timed a blink by counting loop passes, and found that the result depended on the clock, the compiler and even the temperature. Real firmware measures time with a hardware timer: a counter that a fixed, known clock increments, whatever the code is doing. Reading it tells you exactly how much time has passed, and its alarms can interrupt you at a chosen moment while the processor does other work or sleeps." },
    { type: "key-terms", terms: [
      { term: "Timer", meaning: "A hardware counter driven by a known clock, used to measure time and to generate events." },
      { term: "Tick", meaning: "One step of a timer's counter. TIMER0 on the RP2350 ticks once per microsecond." },
      { term: "Alarm", meaning: "A compare register: when the counter reaches the stored value, the timer raises an interrupt." },
      { term: "Drift", meaning: "A timing error that grows with every repetition instead of staying bounded." },
      { term: "Jitter", meaning: "Small, random variation in when each event happens, which does not accumulate." },
      { term: "SysTick", meaning: "A simple 24-bit down-counting timer built into every Cortex-M processor." },
    ] },
    { type: "heading", text: "The RP2350 system timers" },
    { type: "paragraph", text: "The RP2350 has two identical system timers, TIMER0 and TIMER1 (datasheet section 12.8). Each has a 64-bit counter that normally counts microseconds. At one tick per microsecond, 64 bits would take over half a million years to overflow, so in practice it never does. The tick comes from the chip's tick generators, which divide the reference clock down to 1 MHz; the timer does not count until its tick is running, and the Pico SDK starts it during start-up. That is why the bare-metal lab used a loop instead." },
    { type: "list", style: "bullet", items: [
      "Read the time through TIMERAWH and TIMERAWL (no side effects), using the high-low-high pattern from the shared data lesson for a full 64-bit value.",
      "Each timer has four alarms, ALARM0 to ALARM3. An alarm compares its 32-bit value with the low 32 bits of the counter, so it can be set at most 2 to the power 32 microseconds, about 72 minutes, ahead.",
      "Each alarm has its own interrupt: TIMER0's alarms raise IRQ 0 to 3 (TIMER0_IRQ_0 to TIMER0_IRQ_3).",
      "Writing an alarm register arms it; the ARMED register shows which alarms are waiting; the alarm disarms itself when it fires.",
    ] },
    { type: "heading", text: "Arming an alarm" },
    { type: "paragraph", text: "The datasheet gives three steps: enable the alarm's interrupt in the timer's INTE register, enable the IRQ at the processor, then write the target time to ALARMn. When the counter reaches it, the alarm sets its bit in INTR and the interrupt fires; the handler clears it by writing a 1 to that bit. This is the same peripheral, NVIC and processor chain as the GPIO interrupt, with a different source." },
    { type: "paragraph", text: "From this lesson on, the labs use the Pico SDK again, because it sets up the clocks and the timer tick that a real program needs. You still drive the timer through its registers: timer_hw->alarm[0] is the ALARM0 register, timer_hw->intr is INTR, and so on. The SDK just gives the register blocks C names and provides irq_set_exclusive_handler() so you do not have to edit the vector table by hand." },
    { type: "code", language: "c", filename: "main.c", code: "#include \"pico/stdlib.h\"\n#include \"hardware/irq.h\"\n#include \"hardware/sync.h\"\n#include \"hardware/timer.h\"\n\n#define LED_PIN    15\n#define ALARM_NUM  0            /* TIMER0 alarm 0 raises TIMER0_IRQ_0 */\n#define PERIOD_US  250000u      /* toggle every 250 ms */\n\nstatic uint32_t next_target;    /* only the handler uses it after start-up */\n\nstatic void alarm_handler(void) {\n    timer_hw->intr = 1u << ALARM_NUM;       /* write 1 to clear the alarm flag */\n    gpio_xor_mask(1u << LED_PIN);\n    /* Step from the previous target, not from \"now\": the handler's own\n       delay then never adds up, so the blink rate does not drift. */\n    next_target += PERIOD_US;\n    timer_hw->alarm[ALARM_NUM] = next_target;   /* writing arms the alarm */\n}\n\nint main(void) {\n    gpio_init(LED_PIN);\n    gpio_set_dir(LED_PIN, GPIO_OUT);\n\n    hardware_alarm_claim(ALARM_NUM);              /* tell the SDK we own it */\n    hw_set_bits(&timer_hw->inte, 1u << ALARM_NUM);  /* 1. timer: enable */\n    irq_set_exclusive_handler(TIMER0_IRQ_0, alarm_handler);\n    irq_set_enabled(TIMER0_IRQ_0, true);            /* 2. NVIC: enable */\n\n    next_target = timer_hw->timerawl + PERIOD_US;\n    timer_hw->alarm[ALARM_NUM] = next_target;       /* 3. arm it */\n\n    while (true) {\n        __wfi();   /* nothing else to do: sleep between alarms */\n    }\n}\n", caption: "Blinks GP15 every 250 ms from a timer interrupt; main() only sleeps. Built with Pico SDK 2.2.0 for PICO_BOARD=pico2_w with -Wall -Wextra and no warnings. hardware_alarm_claim() matters because the SDK's own sleep and timeout functions use an alarm too (alarm 3 by default)." },
    { type: "code", language: "makefile", filename: "CMakeLists.txt", code: "cmake_minimum_required(VERSION 3.13)\ninclude(pico_sdk_import.cmake)\nproject(lab_alarm C CXX ASM)\npico_sdk_init()\n\nadd_executable(lab_alarm main.c)\ntarget_compile_options(lab_alarm PRIVATE -Wall -Wextra)\ntarget_link_libraries(lab_alarm pico_stdlib hardware_timer hardware_irq)\npico_add_extra_outputs(lab_alarm)\n", caption: "Configure and build exactly as in the register blink lab: cmake -S . -B build -DPICO_BOARD=pico2_w -DPICO_SDK_PATH=..., then cmake --build build." },
    { type: "heading", text: "Drift: schedule from the deadline, not from now" },
    { type: "paragraph", text: "There are two ways to re-arm a repeating alarm. The obvious way reads the current time in the handler and adds the period: alarm = now + 250000. But 'now' is always a little after the moment the alarm fired, because entering the interrupt and running the first lines of the handler takes time. Each period is therefore slightly longer than 250 ms, and the errors add up. The better way adds the period to the previous target: alarm = previous target + 250000. The handler's delay still varies a little from period to period (jitter), but it no longer accumulates." },
    { type: "reasoning", title: "How to estimate drift", points: [
      { claim: "Find the extra time per period.", explanation: "With alarm = now + period, each period is longer by the time from the alarm firing to the line that reads 'now'." },
      { claim: "Count the periods.", explanation: "Periods = total running time / period length." },
      { claim: "Multiply.", explanation: "Total drift = extra time per period x number of periods. Scheduling from the previous target removes this term." },
    ] },
    { type: "worked-example", title: "Drift over one hour", problem: "A handler re-arms with alarm = now + 250000, and reading 'now' happens 3 microseconds after the alarm fires. How far behind is the blink after one hour?", steps: [
      "Periods in one hour: 3600 s / 0.25 s = 14400.",
      "Each period is 3 microseconds too long.",
      "Drift = 14400 x 3 microseconds = 43200 microseconds = 43.2 ms.",
      "Over a day that grows to 24 x 43.2 = about 1.04 seconds, and it never stops growing.",
    ], answer: "43.2 ms behind after one hour. With alarm = previous target + 250000, the error stays at a few microseconds forever." },
    { type: "callout", tone: "warning", title: "Missed deadlines", text: "An alarm only fires when the low 32 bits of the counter equal its value. If the target is already in the past when you write it, for example because the handler ran very late, the alarm will not fire until the counter wraps round, about 72 minutes later. Robust code checks that the new target is still in the future, (int32_t)(target - now) > 0, and catches up if it is not. The SDK's own alarm functions handle this for you." },
    { type: "callout", tone: "info", title: "SysTick and the SDK's helpers", text: "Every Cortex-M processor also contains SysTick, a 24-bit timer that counts down from a reload value at the processor clock. Operating systems often use it for their regular 'tick'. For everyday code the SDK's add_repeating_timer_ms() and add_alarm_in_ms() are easier than raw alarms: they share alarm 3 between many software timers. Use a raw alarm when you need the lowest latency or want to understand what those helpers do." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Timers also guard devices. A watchdog, covered in the next module, is a timer that resets the chip if software stops responding. Timeouts on communication stop a stuck or hostile peer from hanging a device forever. Both depend on understanding exactly how hardware time is kept." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "TIMER0 is a 64-bit microsecond counter with four alarms that match its low 32 bits.",
      "To use an alarm: enable it in INTE, enable its IRQ, write the target time to ALARMn, and clear INTR in the handler.",
      "Re-arm from the previous target, not from now, so errors do not accumulate.",
      "A target already in the past only fires after the 72-minute wrap. Check before you write it.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, { title: "Raspberry Pi Pico-series C/C++ SDK", publisher: "Raspberry Pi Ltd", url: "https://datasheets.raspberrypi.com/pico/raspberry-pi-pico-c-sdk.pdf", kind: "reference" }, ref.armv8m],
  assessment: {
    title: "Checkpoint: timers",
    passingPercent: 67,
    questions: [
      { id: "drift", type: "numeric", prompt: "A handler re-arms with alarm = now + 100000 and reads now 2 microseconds late. How many milliseconds of drift build up in 10 minutes?", unit: "ms", answer: 12, relativeTolerance: 0, explanation: "600 s / 0.1 s = 6000 periods; 6000 x 2 microseconds = 12000 microseconds = 12 ms." },
      { id: "range", type: "numeric", prompt: "An alarm matches 32 bits of a 1 MHz counter. About how many minutes ahead can it be set, at most? Give a whole number.", unit: "min", answer: 72, relativeTolerance: 0.02, explanation: "2 to the power 32 microseconds = 4295 s, about 71.6 minutes, which the datasheet rounds to 72." },
      { id: "arm", type: "single-choice", prompt: "What arms TIMER0 alarm 0?", options: [
        { id: "a", text: "Writing the target time to the ALARM0 register" },
        { id: "b", text: "Setting a bit in INTR" },
        { id: "c", text: "Reading TIMERAWL" },
      ], correctOptionId: "a", explanation: "Writing ALARM0 sets its ARMED bit as a side effect." },
      { id: "past", type: "single-choice", prompt: "What happens if you write an alarm target that is already in the past?", options: [
        { id: "a", text: "It fires only after the low 32 bits wrap round, about 72 minutes later" },
        { id: "b", text: "It fires immediately" },
        { id: "c", text: "The chip resets" },
      ], correctOptionId: "a", explanation: "The alarm fires on an exact match, which will not happen again until the wrap." },
    ],
  },
};
