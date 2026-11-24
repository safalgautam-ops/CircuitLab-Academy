import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const rp2350GpioRegisters: LessonContent = {
  slug: "rp2350-gpio-registers",
  title: "Driving RP2350 GPIO with registers",
  summary: "How a pin on the RP2350 really works (reset, pad, function select and SIO), the exact register sequence to make a pin an output or input, and what each step does in hardware.",
  estimatedMinutes: 32,
  reviewStatus: "draft",
  objectives: [
    "Describe the path from SIO through IO_BANK0 and PADS_BANK0 to a physical pin.",
    "Write the register sequence that takes GPIO out of reset and configures a pin as an output or input.",
    "Explain the RP2350's pad isolation bit and why forgetting it leaves a pin dead.",
  ],
  prerequisites: ["memory-mapped-io-and-volatile", "masks-and-read-modify-write"],
  blocks: [
    { type: "heading", text: "Why a pin needs several registers" },
    { type: "paragraph", text: "Turning on an LED looks like a single action, but inside the RP2350 a GPIO pin passes through several hardware blocks, each with its own registers. A reset controller decides whether the GPIO hardware is running at all. A function selector decides which peripheral owns the pin (a UART, PWM, the PIO, or plain software control). A pad controller sets the electrical behaviour: input buffer, pull resistors, drive strength. Finally SIO, the single-cycle I/O block, gives software fast set, clear and toggle registers. Driving a pin correctly means setting each layer, in the right order." },
    { type: "key-terms", terms: [
      { term: "RESETS", meaning: "The block that holds peripherals in reset until software releases them. Base 0x40020000 on the RP2350." },
      { term: "IO_BANK0", meaning: "Chooses which peripheral drives each user GPIO, through the FUNCSEL field of GPIOn_CTRL. Base 0x40028000." },
      { term: "PADS_BANK0", meaning: "Controls each pin's electrical pad: input enable, output disable, pull-up and pull-down, drive strength, isolation. Base 0x40038000." },
      { term: "SIO", meaning: "Single-cycle I/O: fast registers for software to read inputs and set, clear or toggle outputs. Base 0xd0000000." },
      { term: "FUNCSEL", meaning: "Bits 4:0 of GPIOn_CTRL. The value 5 selects SIO (software control) on the RP2350." },
      { term: "Pad isolation (ISO)", meaning: "Bit 8 of each pad register on the RP2350. It resets to 1, isolating the pad, and must be cleared once the pad is configured." },
    ] },
    { type: "heading", text: "The path to the pin" },
    { type: "table", caption: "The layers between your code and a GPIO pin on the RP2350 (from the RP2350 datasheet)", headers: ["Layer", "Register", "What you set", "Reset state"], rows: [
      ["Reset", "RESETS RESET (0x40020000)", "Clear IO_BANK0 (bit 6) and PADS_BANK0 (bit 9)", "Held in reset (1)"],
      ["Function", "IO_BANK0 GPIOn_CTRL (0x40028004 + 8n)", "FUNCSEL = 5 for SIO", "0x1f (no function)"],
      ["Pad", "PADS_BANK0 GPIOn (0x40038004 + 4n)", "IE, OD, PUE/PDE, then clear ISO", "0x116 (isolated, pull-down)"],
      ["Software I/O", "SIO GPIO_OE / GPIO_OUT / GPIO_IN (0xd0000000 + offset)", "Output enable, output level, read input", "Outputs disabled"],
    ] },
    { type: "paragraph", text: "The Pico SDK's boot code normally releases IO_BANK0 and PADS_BANK0 from reset for you, and its gpio_init and gpio_set_function do the rest. Writing it yourself once shows what those functions hide, and lets you read any vendor's GPIO driver with confidence." },
    { type: "heading", text: "The isolation bit: an RP2350 detail" },
    { type: "paragraph", text: "The RP2350 datasheet describes bit 8 of every pad register as ISO, pad isolation control, with a reset value of 1, and says to remove it once the pad is configured by software. While ISO is set, the pad ignores the rest of the chip, so a pin you have configured perfectly in IO_BANK0 and SIO still does nothing. The RP2040 has no such bit, which is a classic trap when porting older code. The SDK clears it last, after the function is selected, so that the pin never briefly connects to the wrong peripheral." },
    { type: "heading", text: "The register code" },
    { type: "code", language: "c", filename: "gpio_regs.c", code: "#include <stdint.h>\n\n/* RP2350 addresses and bits, from the RP2350 datasheet (address map, RESETS,\n   IO_BANK0, PADS_BANK0 and SIO register lists). */\n#define RESETS_BASE        0x40020000u\n#define IO_BANK0_BASE      0x40028000u\n#define PADS_BANK0_BASE    0x40038000u\n#define SIO_BASE           0xd0000000u\n#define REG_ALIAS_CLR_BITS 0x3000u              /* atomic clear alias */\n\n#define REG(addr)          (*(volatile uint32_t *)(uintptr_t)(addr))\n\n#define RESETS_RESET       REG(RESETS_BASE + 0x0u)\n#define RESETS_RESET_DONE  REG(RESETS_BASE + 0x8u)\n#define RESET_IO_BANK0     (1u << 6)\n#define RESET_PADS_BANK0   (1u << 9)\n\n#define GPIO_CTRL(n)       REG(IO_BANK0_BASE + 0x004u + 8u * (n))   /* GPIOn_CTRL */\n#define PAD_CTRL(n)        REG(PADS_BANK0_BASE + 0x004u + 4u * (n)) /* PADS GPIOn */\n#define FUNCSEL_SIO        5u\n#define PAD_IE             (1u << 6)\n#define PAD_OD             (1u << 7)\n#define PAD_ISO            (1u << 8)\n\n#define SIO_GPIO_IN        REG(SIO_BASE + 0x004u)\n#define SIO_GPIO_OUT_SET   REG(SIO_BASE + 0x018u)\n#define SIO_GPIO_OUT_CLR   REG(SIO_BASE + 0x020u)\n#define SIO_GPIO_OUT_XOR   REG(SIO_BASE + 0x028u)\n#define SIO_GPIO_OE_SET    REG(SIO_BASE + 0x038u)\n#define SIO_GPIO_OE_CLR    REG(SIO_BASE + 0x040u)\n\n/* 1. Take the GPIO and pad blocks out of reset and wait until they are ready. */\nvoid gpio_blocks_unreset(void) {\n    const uint32_t blocks = RESET_IO_BANK0 | RESET_PADS_BANK0;\n    REG(RESETS_BASE + REG_ALIAS_CLR_BITS) = blocks;            /* clear the reset bits atomically */\n    while ((RESETS_RESET_DONE & blocks) != blocks) {\n        /* wait */\n    }\n}\n\n/* 2. Hand a pin to SIO (software control) and make it an output, in the same\n      order as the Pico SDK: pad, then function, then remove isolation. */\nvoid gpio_init_output(uint32_t pin) {\n    uint32_t mask = 1u << pin;\n    SIO_GPIO_OE_CLR  = mask;                                   /* start as input, output low */\n    SIO_GPIO_OUT_CLR = mask;\n    PAD_CTRL(pin) = (PAD_CTRL(pin) & ~PAD_OD) | PAD_IE;         /* input enable on, output disable off */\n    GPIO_CTRL(pin) = FUNCSEL_SIO;                              /* select SIO; other fields zero */\n    PAD_CTRL(pin) &= ~PAD_ISO;                                 /* remove pad isolation last */\n    SIO_GPIO_OE_SET = mask;                                    /* now drive the pin */\n}\n\nvoid gpio_toggle(uint32_t pin) {\n    SIO_GPIO_OUT_XOR = 1u << pin;\n}\n\nuint32_t gpio_read(uint32_t pin) {\n    return (SIO_GPIO_IN >> pin) & 1u;\n}\n", caption: "Compiled with arm-none-eabi-gcc for Cortex-M33; the disassembly shows each write going to the datasheet address (for example gpio_toggle stores to 0xd0000000 + 0x28, GPIO_OUT_XOR). The order in gpio_init_output matches the Pico SDK's gpio_set_function." },
    { type: "heading", text: "Configuring an input" },
    { type: "paragraph", text: "An input uses the same sequence without enabling the output: keep the pin's bit clear in GPIO_OE, set IE in the pad so the input buffer works, and choose a pull resistor. For a button wired from the pin to ground, set PUE and clear PDE: the pin then reads 1 when released and 0 when pressed. Read the level with (SIO_GPIO_IN >> pin) & 1." },
    { type: "reasoning", title: "Why each layer must be set", points: [
      { claim: "A block in reset ignores every write.", explanation: "Until RESETS releases IO_BANK0 and PADS_BANK0 and RESET_DONE confirms it, their registers do not respond, so nothing else can work." },
      { claim: "FUNCSEL decides who owns the pin.", explanation: "With FUNCSEL at its reset value 0x1f, no peripheral drives the pin; SIO outputs only reach it after FUNCSEL is set to 5." },
      { claim: "The pad decides whether signals pass at all.", explanation: "With ISO set or IE clear, the pad blocks the signal, so the pin stays dead or reads nothing even when every other layer is right." },
    ] },
    { type: "worked-example", title: "Computing the registers for GPIO15", problem: "Which addresses do you write to make GPIO15 an SIO output and drive it high, and with what values?", steps: [
      "Function select: GPIO15_CTRL = 0x40028000 + 0x004 + 8 x 15 = 0x40028000 + 0x7C = 0x4002807C. Write 5 (FUNCSEL = SIO). The Pico SDK's register header also gives offset 0x7c.",
      "Pad: GPIO15 pad = 0x40038000 + 0x004 + 4 x 15 = 0x40038040. Set IE, clear OD, then clear ISO (bit 8).",
      "Output enable: write 1u << 15 = 0x00008000 to GPIO_OE_SET at 0xd0000038.",
      "Drive high: write 0x00008000 to GPIO_OUT_SET at 0xd0000018.",
    ], answer: "Write 5 to 0x4002807C, configure the pad at 0x40038040 (IE on, OD off, ISO cleared), then write 0x8000 to 0xd0000038 and 0xd0000018." },
    { type: "callout", tone: "warning", title: "Common mistakes", text: "Using RP2040 addresses or offsets on the RP2350. Forgetting to clear ISO, so the pin never responds. Enabling the output before selecting SIO. Forgetting to set IE, so the input always reads 0. On the Pico 2 W, trying to drive the on-board LED through GPIO25: on that board the LED belongs to the wireless chip." },
    { type: "callout", tone: "security", title: "Why this matters for security", text: "Many hardware security features are pin configurations: debug pins that can be switched to GPIO, pins that must stay isolated until firmware has checked something, outputs that control power to other chips. Being able to read a GPIO configuration register by register is how you confirm what a device's pins are really doing." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "An RP2350 GPIO passes through RESETS, IO_BANK0 (function select), PADS_BANK0 (electrical pad) and SIO (software I/O).",
      "Release IO_BANK0 and PADS_BANK0 from reset and wait for RESET_DONE before using them.",
      "FUNCSEL 5 selects SIO; set the pad's IE and OD, then clear ISO last.",
      "Use GPIO_OE_SET, GPIO_OUT_SET, GPIO_OUT_CLR and GPIO_OUT_XOR for single-write control.",
    ] },
  ],
  resources: [ref.rp2350Datasheet, ref.pico2wDatasheet, { title: "pico-sdk: hardware_gpio (gpio.c)", publisher: "Raspberry Pi Ltd", url: "https://github.com/raspberrypi/pico-sdk/blob/master/src/rp2_common/hardware_gpio/gpio.c", kind: "reference" }],
  assessment: {
    title: "Checkpoint: RP2350 GPIO",
    passingPercent: 67,
    questions: [
      { id: "funcsel", type: "numeric", prompt: "Which FUNCSEL value selects SIO (software control) for a GPIO on the RP2350?", unit: "", answer: 5, relativeTolerance: 0, explanation: "The RP2350 function table puts SIO in column F5, and the SDK defines FUNCSEL_VALUE_SIO as 0x05." },
      { id: "iso", type: "single-choice", prompt: "You configured FUNCSEL and SIO correctly, but the pin does nothing on an RP2350. What is a likely cause?", options: [
        { id: "a", text: "The pad's ISO bit is still set, so the pad is isolated" },
        { id: "b", text: "SIO only works on GPIO0" },
        { id: "c", text: "The pin needs a delay of one second first" },
      ], correctOptionId: "a", explanation: "ISO resets to 1 on the RP2350 and must be cleared after the pad is configured." },
      { id: "addr", type: "single-choice", prompt: "What is the address of GPIO2_CTRL on the RP2350 (IO_BANK0 base 0x40028000, GPIOn_CTRL at 0x004 + 8n)?", options: [
        { id: "a", text: "0x40028014" },
        { id: "b", text: "0x4002800C" },
        { id: "c", text: "0x40028008" },
      ], correctOptionId: "a", explanation: "0x004 + 8 x 2 = 0x014, so 0x40028014, which matches GPIO2_CTRL in the datasheet." },
      { id: "button", type: "single-choice", prompt: "A button connects GPIO14 to ground and the pad has its pull-up enabled. What does the pin read while the button is pressed?", options: [
        { id: "a", text: "0" },
        { id: "b", text: "1" },
        { id: "c", text: "It floats randomly" },
      ], correctOptionId: "a", explanation: "Pressing connects the pin to ground, overriding the weak pull-up, so it reads 0; released, the pull-up makes it 1." },
    ],
  },
};
