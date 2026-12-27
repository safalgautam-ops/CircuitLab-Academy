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
  memfaultZeroToMain: {
    title: "Zero to main(): Bare metal C",
    publisher: "Memfault Interrupt",
    url: "https://interrupt.memfault.com/blog/zero-to-main-1",
    kind: "reference",
  } satisfies Resource,
} as const;
