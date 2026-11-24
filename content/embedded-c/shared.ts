import type { LessonContent } from "../../src/domain/learning/content-schema";

type Resource = LessonContent["resources"][number];

/**
 * Shared references for the Embedded C Programming path. Every URL is a primary
 * or well-established source: language references, compiler and tool manuals,
 * standards and respected textbooks. Reused across lessons so a link is fixed
 * in one place.
 */
export const ref = {
  cRef: (title: string, path: string): Resource => ({
    title,
    publisher: "cppreference.com",
    url: `https://en.cppreference.com/w/c/${path}`,
    kind: "reference",
  }),
  gccManual: {
    title: "Using the GNU Compiler Collection (GCC)",
    publisher: "Free Software Foundation",
    url: "https://gcc.gnu.org/onlinedocs/gcc/",
    kind: "reference",
  } satisfies Resource,
  makeManual: {
    title: "GNU Make Manual",
    publisher: "Free Software Foundation",
    url: "https://www.gnu.org/software/make/manual/make.html",
    kind: "reference",
  } satisfies Resource,
  ldManual: {
    title: "The GNU linker (ld) documentation",
    publisher: "Sourceware / Binutils",
    url: "https://sourceware.org/binutils/docs/ld/",
    kind: "reference",
  } satisfies Resource,
  archGcc: {
    title: "GCC (Arch Linux Wiki)",
    publisher: "Arch Linux",
    url: "https://wiki.archlinux.org/title/GCC",
    kind: "reference",
  } satisfies Resource,
  knr: {
    title: "The C Programming Language, 2nd edition (Kernighan and Ritchie)",
    publisher: "Prentice Hall",
    url: "https://openlibrary.org/works/OL2863294W",
    kind: "textbook",
  } satisfies Resource,
  rp2350Datasheet: {
    title: "RP2350 Datasheet",
    publisher: "Raspberry Pi Ltd",
    url: "https://datasheets.raspberrypi.com/rp2350/rp2350-datasheet.pdf",
    kind: "datasheet",
  } satisfies Resource,
  pico2wDatasheet: {
    title: "Raspberry Pi Pico 2 W Datasheet",
    publisher: "Raspberry Pi Ltd",
    url: "https://datasheets.raspberrypi.com/picow/pico-2-w-datasheet.pdf",
    kind: "datasheet",
  } satisfies Resource,
  armv8m: {
    title: "Armv8-M Architecture Reference Manual",
    publisher: "Arm Ltd",
    url: "https://developer.arm.com/documentation/ddi0553/latest",
    kind: "reference",
  } satisfies Resource,
  uf2Spec: {
    title: "USB Flashing Format (UF2) specification",
    publisher: "Microsoft",
    url: "https://github.com/microsoft/uf2",
    kind: "reference",
  } satisfies Resource,
  binutilsSize: {
    title: "GNU Binutils: size",
    publisher: "Sourceware / Binutils",
    url: "https://sourceware.org/binutils/docs/binutils/size.html",
    kind: "reference",
  } satisfies Resource,
  gccFunctionAttributes: {
    title: "GCC: Common Function Attributes (section, weak, alias, used)",
    publisher: "Free Software Foundation",
    url: "https://gcc.gnu.org/onlinedocs/gcc/Common-Function-Attributes.html",
    kind: "reference",
  } satisfies Resource,
  gccInstrumentation: {
    title: "GCC: Program Instrumentation Options (-fsanitize)",
    publisher: "Free Software Foundation",
    url: "https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html",
    kind: "reference",
  } satisfies Resource,
  asan: {
    title: "AddressSanitizer",
    publisher: "Google Sanitizers project",
    url: "https://github.com/google/sanitizers/wiki/AddressSanitizer",
    kind: "reference",
  } satisfies Resource,
  gdbManual: {
    title: "Debugging with GDB",
    publisher: "Free Software Foundation",
    url: "https://sourceware.org/gdb/current/onlinedocs/gdb/",
    kind: "reference",
  } satisfies Resource,
  certC: {
    title: "SEI CERT C Coding Standard",
    publisher: "Carnegie Mellon University, Software Engineering Institute",
    url: "https://wiki.sei.cmu.edu/confluence/display/c/SEI+CERT+C+Coding+Standard",
    kind: "standard",
  } satisfies Resource,
  cwe: (id: number, title: string): Resource => ({
    title: `CWE-${id}: ${title}`,
    publisher: "MITRE",
    url: `https://cwe.mitre.org/data/definitions/${id}.html`,
    kind: "standard",
  }),
  memfaultZeroToMain: {
    title: "Zero to main(): Bare metal C",
    publisher: "Memfault Interrupt",
    url: "https://interrupt.memfault.com/blog/zero-to-main-1",
    kind: "reference",
  } satisfies Resource,
} as const;
