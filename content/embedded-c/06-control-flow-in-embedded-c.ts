import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const controlFlowInEmbeddedC: LessonContent = {
  slug: "control-flow-in-embedded-c",
  title: "Control flow and the shape of firmware",
  summary: "Loops, conditionals and switch in C, the 'super loop' that most firmware is built around, and why embedded code avoids recursion and dynamic memory.",
  estimatedMinutes: 22,
  reviewStatus: "draft",
  objectives: [
    "Use if, switch and the three loop forms correctly.",
    "Describe the super-loop structure that most bare-metal firmware uses.",
    "Explain why embedded code usually avoids recursion and dynamic allocation.",
  ],
  prerequisites: ["operators-and-integer-promotion"],
  blocks: [
    { type: "heading", text: "How firmware is shaped" },
    { type: "paragraph", text: "A PC program starts, does a task and exits. Firmware never exits: once the device powers on, it must keep running until the power is cut. So the overall shape of firmware is different from a desktop program, and the way it uses C's control-flow tools reflects that. This lesson covers the building blocks (conditions and loops) and then the pattern they are arranged into." },
    { type: "key-terms", terms: [
      { term: "Control flow", meaning: "The order in which statements run: straight through, or branching and repeating based on conditions." },
      { term: "Conditional", meaning: "A choice between paths, written with if, else or switch." },
      { term: "Loop", meaning: "A block that repeats, written with while, do-while or for." },
      { term: "Super loop", meaning: "The endless main loop, while(1) { ... }, that most bare-metal firmware runs forever." },
      { term: "State machine", meaning: "A design where the program is always in one named state and moves between states on events." },
      { term: "Recursion", meaning: "A function that calls itself. Powerful, but each call uses stack, which is tiny on an MCU." },
    ] },
    { type: "heading", text: "Conditionals and loops" },
    { type: "paragraph", text: "if chooses between paths. switch is a tidy way to choose among many fixed values, common for handling states or command codes. The three loops differ in when they test: while tests before the body, do-while tests after (so it runs at least once), and for packs the counter setup, test and step into one line." },
    { type: "code", language: "c", filename: "flow.c", code: "#include <stdint.h>\n\nvoid led_on(void);\nvoid led_off(void);\nvoid ignore(void);\nvoid set_pin(uint8_t pin, uint8_t level);\n\nvoid handle_command(uint8_t command) {\n    // switch on a command byte received from another chip:\n    switch (command) {\n        case 0x01: led_on();  break;   // break stops fall-through to the next case\n        case 0x02: led_off(); break;\n        default:   ignore();  break;   // default handles anything unexpected\n    }\n\n    // for loop: initialise, test, step\n    for (uint8_t i = 0; i < 8; i++) {\n        set_pin(i, 1);\n    }\n}\n", caption: "switch handles many fixed cases; remember break, or control falls through to the next case. for bundles the counter logic." },
    { type: "heading", text: "The super loop" },
    { type: "paragraph", text: "The simplest firmware does its setup once, then loops forever. Inside the loop it checks each job in turn: read the inputs, update the outputs, handle any messages. Because it never exits, the loop is written as while(1) or for(;;). Everything the device does happens inside this loop, over and over, thousands of times a second." },
    { type: "code", language: "c", filename: "main.c", code: "void hardware_init(void);\nvoid read_sensors(void);\nvoid update_control(void);\nvoid update_outputs(void);\n\nint main(void) {\n    hardware_init();          // run once at power-on\n\n    while (1) {               // the super loop: runs forever\n        read_sensors();\n        update_control();\n        update_outputs();\n    }\n    // never reached\n}\n", caption: "The classic bare-metal structure: initialise once, then repeat the work forever." },
    { type: "paragraph", text: "As firmware grows, the jobs inside the loop are often organised as a state machine: the device is in one state (idle, measuring, sending) and moves to another when something happens. A switch on the current state is the usual way to write this, which is why switch is so common in firmware." },
    { type: "callout", tone: "info", title: "Where interrupts fit", text: "The super loop handles the steady work. Urgent events (a byte arriving, a timer expiring) are handled by interrupts, small functions the hardware runs immediately, then returns to the loop. You will study interrupts in the embedded register course; for now, picture the loop as the background and interrupts as quick, high-priority breaks." },
    { type: "heading", text: "Why avoid recursion and dynamic memory" },
    { type: "paragraph", text: "Two habits from desktop C are discouraged on small devices. Recursion uses more stack with each nested call, and a microcontroller's stack may be only a kilobyte or two, so deep or unbounded recursion can quietly overwrite other memory. Dynamic allocation with malloc can fragment the tiny heap over time and can fail unpredictably, which is unacceptable in a device that must run for years. Firmware usually uses fixed-size buffers and loops instead." },
    { type: "reasoning", title: "Why firmware prefers loops and fixed memory", points: [
      { claim: "The stack is very small.", explanation: "Each recursive call adds a stack frame; without a hard limit this can overflow the stack and corrupt memory, with no error message." },
      { claim: "The device must run forever.", explanation: "malloc and free over months can fragment the heap until an allocation fails, so long-running firmware favours memory decided at build time." },
      { claim: "Predictability matters.", explanation: "Fixed buffers and bounded loops use a known amount of memory and time, which you can check against the chip's limits." },
    ] },
    { type: "worked-example", title: "Turning recursion into a loop", problem: "A desktop programmer writes a factorial using recursion and worries about stack use on a small MCU. How do you compute factorial without recursion?", steps: [
      "Recursion for factorial(n) calls itself n times, using n stack frames.",
      "The same result can be built with a single loop and one accumulator variable.",
      "Write: uint32_t f = 1; for (uint32_t i = 2; i <= n; i++) f = f * i; which uses one stack frame regardless of n.",
    ], answer: "Replace the self-calls with a loop and an accumulator. The loop uses constant stack, so it is safe on a device with little memory." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Forgetting break in a switch, so cases fall through. Writing a loop whose condition can never become false by accident (outside the intended super loop). Using recursion or malloc out of habit on a chip with kilobytes of RAM. Doing slow work inside an interrupt instead of the loop." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "A stack overflow from unbounded recursion, or heap exhaustion from careless allocation, can crash a device or corrupt memory in ways an attacker can sometimes steer. Bounded loops and fixed buffers are not only reliable, they remove a class of weaknesses from the firmware." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "if and switch choose paths; while, do-while and for repeat work.",
      "Most bare-metal firmware is a super loop: set up once, then run the jobs forever.",
      "Larger firmware organises the loop's work as a state machine, often a switch on the current state.",
      "Avoid recursion and dynamic memory on small devices; prefer loops and fixed-size buffers.",
    ] },
  ],
  resources: [ref.cRef("statements and control flow", "language/statements"), ref.knr, ref.memfaultZeroToMain],
  assessment: {
    title: "Checkpoint: control flow",
    passingPercent: 67,
    questions: [
      { id: "superloop", type: "single-choice", prompt: "What is the 'super loop' in bare-metal firmware?", options: [
        { id: "a", text: "A loop that runs the device's work forever after one-time setup" },
        { id: "b", text: "A loop that runs exactly once" },
        { id: "c", text: "A special fast kind of for loop" },
      ], correctOptionId: "a", explanation: "Firmware sets up once, then repeats its jobs forever in while(1)." },
      { id: "break", type: "single-choice", prompt: "What happens in a switch if you forget break at the end of a case?", options: [
        { id: "a", text: "Nothing; break is optional" },
        { id: "b", text: "Execution falls through into the next case" },
        { id: "c", text: "The program will not compile" },
      ], correctOptionId: "b", explanation: "Without break, control continues into the following case, a common bug (and occasionally intentional)." },
      { id: "recursion", type: "single-choice", prompt: "Why is deep recursion risky on a microcontroller?", options: [
        { id: "a", text: "It is too slow to compile" },
        { id: "b", text: "Each call uses stack, and the small stack can overflow and corrupt memory" },
        { id: "c", text: "Recursion is not allowed in C" },
      ], correctOptionId: "b", explanation: "Every nested call adds a stack frame; on a chip with a tiny stack this can overflow silently." },
    ],
  },
};
