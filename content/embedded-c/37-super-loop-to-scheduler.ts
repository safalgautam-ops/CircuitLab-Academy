import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const superLoopToScheduler: LessonContent = {
  slug: "super-loop-to-scheduler",
  title: "From the super loop to a scheduler",
  summary: "How firmware organises several jobs at once: the super loop, a cooperative scheduler you can write in forty lines of C, state machines that split long jobs into short steps, and the point where a real-time operating system becomes worth it.",
  estimatedMinutes: 35,
  reviewStatus: "draft",
  objectives: [
    "Describe the super loop and cooperative scheduling, and their limits.",
    "Write a table-driven cooperative scheduler and predict when each task runs.",
    "Calculate the worst-case delay a task can suffer under cooperative scheduling, and decide when to move to an RTOS.",
  ],
  prerequisites: ["watchdog-recovery-lab", "const-and-function-pointers"],
  blocks: [
    { type: "heading", text: "Many jobs, one processor" },
    { type: "paragraph", text: "A real device does several things at once: it blinks a status LED, samples a sensor, talks to a host and watches buttons, each at its own pace. A processor core can only run one instruction stream, so firmware must share its time between these jobs. How it does that, and how quickly each job gets its turn, is called scheduling. This lesson builds up from the simplest approach to the point where an operating system starts to pay for itself." },
    { type: "key-terms", terms: [
      { term: "Super loop", meaning: "The simplest firmware structure: main() runs every job in turn inside one endless loop." },
      { term: "Task", meaning: "One job the firmware performs, such as blinking an LED or reading a sensor." },
      { term: "Cooperative scheduling", meaning: "Each task runs until it chooses to return. The scheduler cannot interrupt a task." },
      { term: "Preemptive scheduling", meaning: "The scheduler can stop a running task at any moment to run a more important one." },
      { term: "Latency", meaning: "The delay between something becoming due and the code that handles it actually starting." },
      { term: "State machine", meaning: "Code that remembers which step it is on, so a long job can be done a little at a time." },
      { term: "RTOS", meaning: "Real-time operating system: a small kernel that switches between tasks preemptively, by priority." },
    ] },
    { type: "heading", text: "The super loop" },
    { type: "paragraph", text: "Every lab so far has been a super loop: main() sets things up, then repeats the same steps forever. It is easy to understand and has no hidden behaviour. Its weakness is timing: every job waits for every other job, so one slow step delays everything, and jobs with different rates have to be fitted together by hand. Interrupts help by handling urgent events immediately, as in the button lab, but the work they hand over to main() still waits its turn." },
    { type: "heading", text: "A cooperative scheduler" },
    { type: "paragraph", text: "The next step is to describe the jobs in a table and let a small scheduler decide which one is due. Each task is a short function that does one bit of work and returns. The scheduler checks the time and calls every task whose deadline has arrived, then moves that deadline on by the task's period, the drift-free method from the timers lesson. The program below simulates one second of 1 ms ticks on a PC so you can see the schedule; on a Pico, now_ms would come from the hardware timer." },
    { type: "code", language: "c", filename: "coop.c", code: "#include <stdint.h>\n#include <stdio.h>\n\n/* A cooperative scheduler: each task is a short function that runs to the\n   end and returns. The scheduler calls each one when its period is due. */\ntypedef struct {\n    const char *name;\n    uint32_t period_ms;\n    uint32_t next_ms;          /* when it is next due */\n    void (*run)(void);\n} task_t;\n\nstatic uint32_t now_ms;        /* on a Pico this would come from the timer */\n\nstatic void blink(void)  { printf(\"%5lu ms  blink\\n\",  (unsigned long)now_ms); }\nstatic void sensor(void) { printf(\"%5lu ms  sensor\\n\", (unsigned long)now_ms); }\nstatic void report(void) { printf(\"%5lu ms  report\\n\", (unsigned long)now_ms); }\n\nstatic task_t tasks[] = {\n    { \"blink\",  500, 0, blink  },\n    { \"sensor\", 200, 0, sensor },\n    { \"report\", 1000, 0, report },\n};\n\nstatic void scheduler_step(void) {\n    for (unsigned i = 0; i < sizeof tasks / sizeof tasks[0]; i++) {\n        task_t *t = &tasks[i];\n        if ((int32_t)(now_ms - t->next_ms) >= 0) {   /* due, even across wrap */\n            t->run();\n            t->next_ms += t->period_ms;              /* schedule from the deadline */\n        }\n    }\n}\n\nint main(void) {\n    /* Simulate one second of 1 ms ticks on the PC. */\n    for (now_ms = 0; now_ms <= 1000; now_ms++) {\n        scheduler_step();\n    }\n    return 0;\n}\n", caption: "Tasks are rows in a table of structs holding function pointers. The signed difference (int32_t)(now_ms - t->next_ms) works even when the millisecond counter wraps." },
    { type: "code", language: "bash", filename: "terminal", code: "$ gcc -std=c11 -Wall -Wextra coop.c -o coop && ./coop\n    0 ms  blink\n    0 ms  sensor\n    0 ms  report\n  200 ms  sensor\n  400 ms  sensor\n  500 ms  blink\n  600 ms  sensor\n  800 ms  sensor\n 1000 ms  blink\n 1000 ms  sensor\n 1000 ms  report\n", caption: "A real run. Each task appears exactly at multiples of its period." },
    { type: "heading", text: "The catch: one slow task delays all the others" },
    { type: "paragraph", text: "Nothing can stop a task once it has started. If sensor() took 300 ms because it waited for a slow device, blink() and report() would be 300 ms late. The rule for cooperative code is therefore strict: a task must never wait. Anything that takes a long time is split into steps with a state machine, so each call does one small step and returns." },
    { type: "list", style: "bullet", items: [
      "Waiting for a device: step 1 starts the conversion and returns; the next call checks whether it is ready and only then reads the result.",
      "Sending a long message: each call sends a few bytes and remembers where it got to.",
      "Debouncing: each call compares the time with the moment the button first changed, instead of sitting in a delay.",
    ] },
    { type: "reasoning", title: "How to find the worst-case latency", points: [
      { claim: "A due task may have just missed its turn.", explanation: "The scheduler might have started another task one instant before this one became due." },
      { claim: "In the worst case every other task runs first.", explanation: "With one pass of the table, each other task may run once, for its longest time, before this task gets the processor." },
      { claim: "So add up the others' longest run times.", explanation: "Worst-case latency is roughly the sum of the longest run time of every other task." },
    ] },
    { type: "worked-example", title: "How late can the blink be?", problem: "Three cooperative tasks have longest run times of: blink 0.1 ms, sensor 4 ms, report 12 ms (it formats and prints text). What is the worst-case delay before blink starts after it becomes due?", steps: [
      "The other tasks are sensor and report.",
      "Worst case, both have just started when blink becomes due: 4 + 12 = 16 ms.",
      "So blink can start up to about 16 ms late. For an LED that is invisible. For a motor control loop that must respond within 1 ms, it is far too slow.",
    ], answer: "About 16 ms. If that is too long, either split report into smaller steps or use preemptive scheduling, so a more important task can interrupt it." },
    { type: "heading", text: "When is an RTOS worth it?" },
    { type: "paragraph", text: "A cooperative scheduler is small, predictable and easy to debug, and plenty of products ship with one. An RTOS adds a kernel that can preempt a task, so an urgent task runs within microseconds even while a long, low-priority task is busy. It also gives tasks clean ways to wait (for time, for data, for a lock) without blocking everything else. The price is more memory (each task has its own stack), more complex bugs (races between tasks, as in the shared data lesson) and a kernel to learn. Choose an RTOS when you have several jobs with very different deadlines, or code that naturally waits and is awkward to split into state machines." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Availability is a security property: a device that stops responding because one task got stuck has failed, whatever the cause. Bounding how long each task may run, using a watchdog, and keeping urgent work at a higher priority all limit how much a misbehaving or deliberately overloaded part of the firmware can affect the rest." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "The super loop runs every job in turn; simple, but one slow step delays everything.",
      "A cooperative scheduler calls short tasks when they are due; tasks must never wait.",
      "Worst-case latency is about the sum of the other tasks' longest run times.",
      "An RTOS preempts by priority and lets tasks wait cleanly, at the cost of memory and complexity.",
    ] },
  ],
  resources: [ref.certC, ref.knr, { title: "FreeRTOS documentation: RTOS fundamentals", publisher: "FreeRTOS (Amazon Web Services)", url: "https://www.freertos.org/Documentation/01-FreeRTOS-quick-start/01-Beginners-guide/01-RTOS-fundamentals", kind: "reference" }],
  assessment: {
    title: "Checkpoint: scheduling",
    passingPercent: 67,
    questions: [
      { id: "latency", type: "numeric", prompt: "Cooperative tasks have longest run times of 2 ms, 5 ms and 9 ms. What is the worst-case latency, in ms, of the 2 ms task?", unit: "ms", answer: 14, relativeTolerance: 0, explanation: "The other two may both run first: 5 + 9 = 14 ms." },
      { id: "runs", type: "numeric", prompt: "In coop.c, how many times does sensor() run from 0 ms to 1000 ms inclusive?", unit: "times", answer: 6, relativeTolerance: 0, explanation: "At 0, 200, 400, 600, 800 and 1000 ms: six times, as the run shows." },
      { id: "wait", type: "single-choice", prompt: "Why must a cooperative task never sit in a delay loop?", options: [
        { id: "a", text: "Nothing else can run until it returns, so every other task is delayed" },
        { id: "b", text: "Delay loops do not work on microcontrollers" },
        { id: "c", text: "The scheduler will stop it" },
      ], correctOptionId: "a", explanation: "Cooperative scheduling has no way to interrupt a task." },
      { id: "rtos", type: "single-choice", prompt: "What does an RTOS add that a cooperative scheduler lacks?", options: [
        { id: "a", text: "Preemption: a higher-priority task can interrupt a lower-priority one" },
        { id: "b", text: "The ability to use interrupts" },
        { id: "c", text: "Faster arithmetic" },
      ], correctOptionId: "a", explanation: "Preemption by priority is the key difference." },
    ],
  },
};
