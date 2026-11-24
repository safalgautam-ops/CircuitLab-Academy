import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const memoryMappedIoAndVolatile: LessonContent = {
  slug: "memory-mapped-io-and-volatile",
  title: "Memory-mapped I/O and volatile",
  summary: "How a microcontroller's peripherals appear as memory addresses, how C reaches them through pointers, and why the volatile keyword is essential: without it the optimiser deletes register reads and writes.",
  estimatedMinutes: 28,
  reviewStatus: "draft",
  objectives: [
    "Explain memory-mapped I/O and access a register through a pointer to a fixed address.",
    "Explain what volatile tells the compiler, using real optimiser output.",
    "Know when volatile is needed and what it does not do.",
  ],
  prerequisites: ["register-maps-and-bit-fields"],
  blocks: [
    { type: "heading", text: "Why hardware looks like memory" },
    { type: "paragraph", text: "A Cortex-M processor has no special instructions for talking to GPIO, timers or UARTs. Instead, each peripheral's registers are given addresses in the same address space as flash and RAM. Reading or writing those addresses with ordinary load and store instructions reaches the peripheral instead of memory. This is memory-mapped I/O. On the RP2350, flash sits at 0x10000000, SRAM at 0x20000000, most peripherals from 0x40000000 upwards, and SIO at 0xd0000000. To C, a register is just a value at an address, reached through a pointer." },
    { type: "key-terms", terms: [
      { term: "Memory-mapped I/O", meaning: "Peripheral registers placed at addresses in the normal address space, so ordinary loads and stores control the hardware." },
      { term: "Address map", meaning: "The datasheet table showing which address ranges belong to flash, RAM and each peripheral." },
      { term: "volatile", meaning: "A type qualifier telling the compiler that a value can change, or that accessing it has effects, outside what the program can see, so every access must really happen." },
      { term: "Optimiser", meaning: "The part of the compiler (enabled with -O1, -O2 and so on) that removes and reorders work it believes makes no difference." },
      { term: "Side effect", meaning: "Something an operation does beyond computing a value, such as a register write that changes a pin." },
      { term: "Polling", meaning: "Repeatedly reading a register until it shows the value you are waiting for." },
    ] },
    { type: "heading", text: "Reaching a register with a pointer" },
    { type: "paragraph", text: "To read or write a register at a known address, cast the address to a pointer of the right width and dereference it. Firmware usually wraps this in a macro so the code reads like the datasheet:" },
    { type: "code", language: "c", filename: "mmio.c", code: "#include <stdint.h>\n\n/* RP2350: SIO_BASE 0xd0000000, GPIO_OUT_SET at offset 0x018 (RP2350 datasheet). */\n#define SIO_GPIO_OUT_SET (*(volatile uint32_t *)0xd0000018u)\n\nvoid led_on(void) {\n    SIO_GPIO_OUT_SET = 1u << 15;   /* one store instruction to address 0xd0000018 */\n}\n", caption: "The cast says 'treat this number as the address of a 32-bit hardware register'. It compiles on any machine, but the address only means something on the RP2350." },
    { type: "heading", text: "What goes wrong without volatile" },
    { type: "paragraph", text: "The optimiser assumes that memory only changes when your code changes it. That is true for ordinary variables, and it lets the compiler keep values in registers and skip repeated reads. It is false for hardware registers, which change by themselves (a pin goes high, a timer counts, a byte arrives), and whose writes have effects even if the value is never read back. The two programs below were compiled with gcc -O2, and the generated assembly shows exactly what the optimiser does." },
    { type: "code", language: "c", filename: "poll.c", code: "#include <stdint.h>\n\nuint32_t status_plain;            /* imagine a hardware flag, set by an interrupt or a peripheral */\nvolatile uint32_t status_vol;\n\nvoid wait_plain(void) {\n    while (status_plain == 0) { }  /* wait for the flag to change */\n}\n\nvoid wait_volatile(void) {\n    while (status_vol == 0) { }\n}\n", caption: "Two identical waiting loops, one on a plain variable and one on a volatile one." },
    { type: "code", language: "asm", filename: "poll.s (gcc -O2, x86-64)", code: "wait_plain:\n\tmovl\tstatus_plain(%rip), %eax   # read the flag ONCE\n\ttestl\t%eax, %eax\n\tje\t.L3\n\tret\n.L3:\n\tjmp\t.L3                         # then loop forever without reading again\n\nwait_volatile:\n.L6:\n\tmovl\tstatus_vol(%rip), %eax     # read the flag on every pass\n\ttestl\t%eax, %eax\n\tje\t.L6\n\tret\n", caption: "Real compiler output (alignment directives removed, comments added). Without volatile, if the flag is 0 the program spins forever even after the hardware sets it." },
    { type: "code", language: "c", filename: "writes.c", code: "#include <stdint.h>\n\n#define REG_PLAIN (*(uint32_t *)0x40000000u)\n#define REG_VOL   (*(volatile uint32_t *)0x40000000u)\n\nvoid pulse_plain(void) {\n    REG_PLAIN = 1;   /* pin high */\n    REG_PLAIN = 0;   /* pin low */\n}\n\nvoid pulse_volatile(void) {\n    REG_VOL = 1;\n    REG_VOL = 0;\n}\n", caption: "Two writes to the same address: pin high, then pin low, a short pulse." },
    { type: "code", language: "asm", filename: "writes.s (gcc -O2, x86-64)", code: "pulse_plain:\n\tmovl\t$0, 1073741824    # only the final write survives\n\tret\n\npulse_volatile:\n\tmovl\t$1, 1073741824    # both writes happen, in order\n\tmovl\t$0, 1073741824\n\tret\n", caption: "Real compiler output. 1073741824 is 0x40000000. Without volatile, the optimiser decided the first write was pointless and deleted it, so the pin never pulses." },
    { type: "heading", text: "What volatile does and does not do" },
    { type: "paragraph", text: "volatile guarantees that every read and write in your source becomes a real access, in the order written relative to other volatile accesses. It does not make an operation atomic: reg |= m on a volatile register is still a separate read and write that an interrupt can split, as you saw in the masks lesson. It is not a substitute for proper synchronisation between threads or cores. And it is not needed for ordinary variables used only by normal code, where it would just slow the program down." },
    { type: "callout", tone: "info", title: "Where volatile belongs", text: "Use volatile for every hardware register, for variables shared between an interrupt handler and the main loop (you will meet these in the real-time course), and for memory that hardware such as DMA changes behind the processor's back. Vendor headers, including the Pico SDK's, declare register types volatile for exactly these reasons." },
    { type: "reasoning", title: "Why the optimiser deleted the code", points: [
      { claim: "It assumes only the program changes memory.", explanation: "Nothing in wait_plain writes status_plain, so the compiler concludes the value cannot change and reading it again is pointless." },
      { claim: "It removes writes nobody reads.", explanation: "In pulse_plain the value 1 is overwritten by 0 before any code reads it, so the first store looks useless." },
      { claim: "volatile breaks both assumptions.", explanation: "It tells the compiler the location can change by itself and that each access matters, so every read and write is kept." },
    ] },
    { type: "worked-example", title: "Spot the missing volatile", problem: "A driver waits for a UART to be ready with: uint32_t *status = (uint32_t *)0x40070018; while ((*status & (1u << 5)) != 0) { } It works with -O0 but hangs forever with -O2. Why, and what is the fix?", steps: [
      "The pointer is to a plain uint32_t, so the compiler treats *status as ordinary memory.",
      "At -O2, it reads *status once, finds bit 5 set, and turns the loop into an endless jump that never reads the register again.",
      "The hardware clears bit 5 when the UART becomes ready, but the program never looks.",
      "Fix: declare the pointer as volatile uint32_t *status, so every pass of the loop performs a real read.",
    ], answer: "The register pointer lacks volatile, so the optimiser hoisted the read out of the loop. Using volatile uint32_t * makes each iteration read the hardware again, and the loop exits when the UART is ready." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Leaving volatile off a register pointer and finding the bug only when optimisation is turned on. Believing volatile makes |= atomic. Adding volatile to everything 'to be safe', which hides real design problems and slows code down. Accessing a register with the wrong width, such as a byte pointer for a 32-bit register." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Security checks in firmware often read hardware: a tamper switch, a lock bit, a status flag from a crypto engine. If such a read is optimised away, the check can be skipped entirely. Correct use of volatile is part of making sure security-relevant hardware is really consulted every time." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Peripheral registers live at fixed addresses; C reaches them by casting the address to a pointer and dereferencing it.",
      "Without volatile, the optimiser can delete register reads (endless polling loops) and writes (missing pulses).",
      "volatile forces every access to happen, in order; it does not make operations atomic.",
      "Use volatile for registers, interrupt-shared variables and DMA buffers, not for ordinary variables.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ref.cRef("volatile type qualifier", "language/volatile"), ref.gccManual, ref.memfaultZeroToMain],
  assessment: {
    title: "Checkpoint: memory-mapped I/O and volatile",
    passingPercent: 67,
    questions: [
      { id: "mmio", type: "single-choice", prompt: "What does memory-mapped I/O mean?", options: [
        { id: "a", text: "Peripheral registers have addresses in the normal address space, so loads and stores control the hardware" },
        { id: "b", text: "The program is copied into RAM before running" },
        { id: "c", text: "Peripherals are controlled with special I/O instructions" },
      ], correctOptionId: "a", explanation: "On Cortex-M, peripherals are reached with ordinary memory accesses to their register addresses." },
      { id: "poll", type: "single-choice", prompt: "A polling loop on a non-volatile register works at -O0 but hangs at -O2. Why?", options: [
        { id: "a", text: "The optimiser read the register once and never again" },
        { id: "b", text: "-O2 makes loops slower" },
        { id: "c", text: "The register stops working at -O2" },
      ], correctOptionId: "a", explanation: "Without volatile, the compiler assumes the value cannot change and hoists the read out of the loop." },
      { id: "atomic", type: "single-choice", prompt: "Does volatile make reg |= mask atomic?", options: [
        { id: "a", text: "Yes" },
        { id: "b", text: "No: it is still a separate read and write that an interrupt can split" },
        { id: "c", text: "Only on the RP2350" },
      ], correctOptionId: "b", explanation: "volatile only guarantees the accesses happen; it does not merge them into one indivisible operation." },
      { id: "addr", type: "numeric", prompt: "Compilers often print addresses in decimal. What is the register address 0x40000000 written in decimal?", unit: "", answer: 1073741824, relativeTolerance: 0, explanation: "0x40000000 = 4 x 16^7 = 1073741824." },
    ],
  },
};
