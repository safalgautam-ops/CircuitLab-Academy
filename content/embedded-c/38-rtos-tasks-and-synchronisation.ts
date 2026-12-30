import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

const freertos = (title: string, path: string) => ({
  title: `FreeRTOS documentation: ${title}`,
  publisher: "FreeRTOS (Amazon Web Services)",
  url: `https://www.freertos.org/Documentation/02-Kernel/${path}`,
  kind: "reference" as const,
});

export const rtosTasksAndSynchronisation: LessonContent = {
  slug: "rtos-tasks-and-synchronisation",
  title: "RTOS tasks, priorities and synchronisation",
  summary: "How a real-time operating system such as FreeRTOS runs several tasks on one core: task states, priorities and preemption, the context switch on Cortex-M, and the queues, semaphores and mutexes that let tasks share data safely, including priority inversion and how priority inheritance limits it.",
  estimatedMinutes: 40,
  reviewStatus: "draft",
  objectives: [
    "Describe the states a task moves through and how a priority-based preemptive scheduler picks the next task.",
    "Explain what happens during a context switch on a Cortex-M processor.",
    "Choose between a queue, a semaphore and a mutex, and explain priority inversion and priority inheritance.",
  ],
  prerequisites: ["super-loop-to-scheduler", "shared-data-and-race-conditions"],
  blocks: [
    { type: "heading", text: "What a kernel does" },
    { type: "paragraph", text: "An RTOS kernel keeps a list of tasks. Each task is an ordinary C function, usually an endless loop, with its own stack. Many times a second, and whenever something happens that might change which task should run, the kernel decides which task gets the processor and switches to it. To each task it looks as if it has the processor to itself, except that time sometimes jumps forward. FreeRTOS is a widely used open-source RTOS kernel, and the RP2350 port you will use in the lab is maintained by Raspberry Pi." },
    { type: "key-terms", terms: [
      { term: "Task", meaning: "A function with its own stack that the kernel schedules. Also called a thread." },
      { term: "Priority", meaning: "A number given to each task. In FreeRTOS a higher number means more important." },
      { term: "Preemption", meaning: "The kernel stopping a running task to run a higher-priority task that has become ready." },
      { term: "Context switch", meaning: "Saving one task's registers and stack pointer, and restoring another's, so it carries on where it stopped." },
      { term: "Tick", meaning: "A regular timer interrupt (1 ms in the lab) the kernel uses to keep time and share the processor." },
      { term: "Blocking", meaning: "A task giving up the processor until something happens: a time passing, data arriving or a lock becoming free." },
      { term: "Mutex", meaning: "Mutual exclusion lock: only the task holding it may use the shared resource it protects." },
    ] },
    { type: "heading", text: "Task states" },
    { type: "table", caption: "The four task states in FreeRTOS", headers: ["State", "Meaning"], rows: [
      ["Running", "Using the processor now. On one core, exactly one task is running."],
      ["Ready", "Able to run, but a task of equal or higher priority is running."],
      ["Blocked", "Waiting for something: a delay to expire, data in a queue, a semaphore or mutex. Uses no processor time."],
      ["Suspended", "Taken out of scheduling on purpose until another task resumes it."],
    ] },
    { type: "paragraph", text: "The scheduler's rule is simple: the highest-priority task that is ready runs. If several ready tasks share the top priority, they take turns, switching at each tick. When a higher-priority task becomes ready, for example because the data it was waiting for has arrived, it preempts the running task immediately, without waiting for the next tick. Blocking is what makes this efficient: a task waiting for a queue or a delay takes no processor time at all, unlike a busy-wait loop. When nothing is ready, the kernel runs its own lowest-priority idle task, which can put the core to sleep." },
    { type: "heading", text: "The context switch on Cortex-M" },
    { type: "paragraph", text: "On Cortex-M processors, FreeRTOS uses two system exceptions. SysTick, the core's 24-bit timer, provides the regular tick. PendSV, a software-triggered exception set to the lowest priority, performs the switch itself; in the RP2350 port these are hooked to the SDK's isr_systick and isr_pendsv handlers. Remember from the interrupts lesson that on exception entry the hardware saves eight registers on the current stack. The PendSV handler saves the remaining registers on the same stack, stores the stack pointer in the old task's control block, loads the new task's stack pointer and restores its registers. Returning from the exception then 'returns' into the new task." },
    { type: "callout", tone: "info", title: "Why every task needs its own stack", text: "A task's local variables, return addresses and saved registers live on its stack. Because a task can be stopped at any instruction, its whole stack must stay untouched until it runs again, so each task gets a separate stack. Choosing their sizes is one of the main memory costs of an RTOS. FreeRTOS can check for overflow (configCHECK_FOR_STACK_OVERFLOW) and report how close each task came to its limit (uxTaskGetStackHighWaterMark)." },
    { type: "heading", text: "Sharing safely between tasks" },
    { type: "paragraph", text: "Tasks have exactly the race conditions you met between main() and interrupts, and more, because any task can be preempted at any instruction. The kernel offers tools that are safe by design." },
    { type: "table", caption: "Choosing a synchronisation tool", headers: ["Tool", "Use it for", "Example"], rows: [
      ["Queue", "Passing data from one task (or interrupt) to another, by copy", "A sensor task sends readings; a report task receives and prints them"],
      ["Binary semaphore", "Signalling that an event happened", "An interrupt handler gives it; a task waiting on it wakes up"],
      ["Counting semaphore", "Counting events or available resources", "Three free buffers in a pool"],
      ["Mutex", "Guarding a shared resource so one task uses it at a time", "Only one task may print to the serial port at a time"],
    ] },
    { type: "paragraph", text: "Queues are often the cleanest choice: instead of sharing a variable, tasks send each other copies of data, so there is nothing to protect. Interrupt handlers must use the special FromISR versions of the functions, such as xQueueSendFromISR, and must never block." },
    { type: "heading", text: "Priority inversion" },
    { type: "paragraph", text: "Mutexes bring one famous trap. Suppose a low-priority task holds a mutex, and a high-priority task needs it, so the high task blocks and waits. Now a medium-priority task, which does not need the mutex at all, becomes ready. It preempts the low task, which therefore cannot finish and release the mutex. The high-priority task is now waiting for a medium-priority one: its priority has effectively been inverted. FreeRTOS mutexes reduce this with priority inheritance: while a higher-priority task is waiting for a mutex, the task holding it temporarily runs at the higher priority, so medium tasks cannot preempt it." },
    { type: "reasoning", title: "How to work out the delay to the high-priority task", points: [
      { claim: "It must wait until the low task releases the mutex.", explanation: "Nothing can shorten the low task's own remaining work inside the lock." },
      { claim: "Without inheritance, medium tasks add their run time.", explanation: "Any medium task that becomes ready runs before the low task can finish." },
      { claim: "With inheritance, they cannot.", explanation: "The low task runs at the high priority until it releases the mutex." },
    ] },
    { type: "worked-example", title: "Inversion with and without inheritance", problem: "A low-priority task has 2 ms of work left inside a mutex when a high-priority task asks for it. Just then a medium-priority task becomes ready with 10 ms of work. How long does the high task wait, with and without priority inheritance?", steps: [
      "Without inheritance: the medium task preempts the low task and runs for 10 ms; then the low task finishes its 2 ms and releases the mutex. Wait = 10 + 2 = 12 ms.",
      "With inheritance: the low task is raised to high priority, so the medium task cannot preempt it. It finishes its 2 ms and releases the mutex. Wait = 2 ms.",
      "The medium task then runs after the high task has finished with the mutex.",
    ], answer: "12 ms without priority inheritance, 2 ms with it. Keeping the work inside a mutex short limits the wait in every case." },
    { type: "callout", tone: "warning", title: "Deadlock", text: "If task A holds mutex 1 and waits for mutex 2, while task B holds mutex 2 and waits for mutex 1, both wait forever. Avoid it by always taking several mutexes in the same order, by holding only one at a time where you can, and by giving waits a timeout instead of waiting forever." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Many serious bugs in multitasking systems are races: two tasks using shared data without proper protection, CWE-362. Others are about resource exhaustion: a task that never blocks starves every lower-priority task, and a queue that is allowed to grow without limit runs the device out of memory. Fixed-size queues, timeouts on every wait and a watchdog fed only by healthy tasks are standard defences." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "The highest-priority ready task runs; blocked tasks use no processor time.",
      "On Cortex-M, SysTick provides the tick and PendSV performs the context switch; each task has its own stack.",
      "Use queues to pass data, semaphores to signal, mutexes to guard resources; use FromISR functions in handlers.",
      "Priority inheritance limits priority inversion; consistent lock order and timeouts prevent deadlock.",
    ] },
  ],
  resources: [freertos("task states", "02-Kernel-features/01-Tasks-and-co-routines/02-Task-states"), freertos("queues", "02-Kernel-features/02-Queues-mutexes-and-semaphores/01-Queues"), freertos("mutexes", "02-Kernel-features/02-Queues-mutexes-and-semaphores/04-Mutexes"), { title: "Mastering the FreeRTOS Real Time Kernel (FreeRTOS kernel book)", publisher: "FreeRTOS (Amazon Web Services)", url: "https://github.com/FreeRTOS/FreeRTOS-Kernel-Book", kind: "textbook" }, ref.armv8m, ref.cwe(362, "Concurrent Execution using Shared Resource with Improper Synchronization (Race Condition)")],
  assessment: {
    title: "Checkpoint: RTOS concepts",
    passingPercent: 67,
    questions: [
      { id: "wait", type: "numeric", prompt: "A low task has 3 ms left inside a mutex that a high task needs. Two medium tasks then become ready, with 4 ms and 6 ms of work. Without priority inheritance, how many ms does the high task wait?", unit: "ms", answer: 13, relativeTolerance: 0, explanation: "Both medium tasks run first (4 + 6 = 10 ms), then the low task finishes its 3 ms: 13 ms." },
      { id: "stack", type: "numeric", prompt: "Three tasks are created with stacks of 256, 256 and 512 words. How many bytes of stack is that on a 32-bit processor?", unit: "bytes", answer: 4096, relativeTolerance: 0, explanation: "(256 + 256 + 512) words x 4 bytes = 1024 x 4 = 4096 bytes." },
      { id: "tool", type: "single-choice", prompt: "An interrupt handler must tell a task that a new packet has arrived. Which tool fits best?", options: [
        { id: "a", text: "A binary semaphore (or a queue) given from the handler with the FromISR function" },
        { id: "b", text: "A mutex taken in the handler" },
        { id: "c", text: "A busy-wait loop in the task" },
      ], correctOptionId: "a", explanation: "Semaphores and queues signal events; handlers must use FromISR versions and must not block on a mutex." },
      { id: "run", type: "single-choice", prompt: "Two tasks are ready: priority 2 and priority 5. Which runs in FreeRTOS?", options: [
        { id: "a", text: "Priority 5" },
        { id: "b", text: "Priority 2" },
        { id: "c", text: "They alternate every tick" },
      ], correctOptionId: "a", explanation: "In FreeRTOS a higher number means higher priority; only equal-priority tasks share time." },
    ],
  },
};
