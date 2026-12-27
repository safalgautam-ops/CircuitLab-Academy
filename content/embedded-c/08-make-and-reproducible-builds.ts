import type { LessonContent } from "../../src/domain/learning/content-schema";
import { ref } from "./shared";

export const makeAndReproducibleBuilds: LessonContent = {
  slug: "make-and-reproducible-builds",
  title: "Lab: building projects with Make",
  summary: "Why typing gcc by hand does not scale, how Make rebuilds only what changed, and how to write a small Makefile for a multi-file project.",
  estimatedMinutes: 28,
  reviewStatus: "draft",
  objectives: [
    "Explain what Make does and why it rebuilds only changed files.",
    "Read and write a basic Makefile with variables, rules and phony targets.",
    "Build a two-file project and clean it up with make.",
  ],
  prerequisites: ["toolchain-on-arch-linux"],
  blocks: [
    { type: "heading", text: "Why a build tool" },
    { type: "paragraph", text: "A real project has many source files, compiler flags, a linker script and extra steps like making a hex image. Typing all that by hand every time is slow and error-prone, and it rebuilds everything even when you changed one file. Make solves both problems: you describe how to build the project once, and Make works out what actually needs rebuilding. Almost every embedded project ships with a Makefile, so reading one is a core skill." },
    { type: "key-terms", terms: [
      { term: "Make", meaning: "A tool that builds a project by following rules in a file called Makefile, rebuilding only what is out of date." },
      { term: "Target", meaning: "A thing Make can build, usually a file such as blink.o or firmware.elf." },
      { term: "Prerequisite", meaning: "A file a target depends on. If a prerequisite is newer than the target, the target is rebuilt." },
      { term: "Recipe", meaning: "The shell commands that build a target. In a Makefile each recipe line must start with a Tab, not spaces." },
      { term: "Variable", meaning: "A named value in the Makefile, such as CC = gcc, used to avoid repeating text." },
      { term: "Phony target", meaning: "A target that is not a file, such as clean or all, declared with .PHONY." },
    ] },
    { type: "heading", text: "How Make decides what to rebuild" },
    { type: "paragraph", text: "Make looks at timestamps. A target is rebuilt only if it does not exist, or if one of its prerequisites is newer than it. So if you change one source file, Make recompiles just that file and relinks, instead of rebuilding the whole project. This is what makes large builds fast." },
    { type: "code", language: "makefile", filename: "Makefile", code: "# A simple rule has the form:\n#   target: prerequisites\n#   <Tab>recipe\n\n# Link step. The recipe line below starts with a Tab.\nblink: blink.o led.o\n\tgcc blink.o led.o -o blink\n\n# Recompile only if blink.c or led.h changed.\nblink.o: blink.c led.h\n\tgcc -c blink.c -o blink.o\n\nled.o: led.c led.h\n\tgcc -c led.c -o led.o\n", caption: "Each rule lists what a file depends on and how to build it. Recipe lines must begin with a Tab character. Comments go on their own lines: a # inside a recipe is passed to the shell and printed with the command." },
    { type: "heading", text: "Variables and a cleaner Makefile" },
    { type: "paragraph", text: "Repeating gcc and the flags in every rule is error-prone. Variables let you set the compiler and flags once. Automatic variables like $@ (the target) and $^ (all prerequisites) remove the repetition further, and a pattern rule builds any .o from its .c." },
    { type: "code", language: "makefile", filename: "Makefile", code: "CC      = gcc\nCFLAGS  = -Wall -Wextra -O2\nOBJECTS = blink.o led.o\n\n# The first target is the default one that plain make builds.\nall: blink\n\n# $^ = all prerequisites, $@ = the target.\nblink: $(OBJECTS)\n\t$(CC) $(CFLAGS) $^ -o $@\n\n# Pattern rule: build any X.o from X.c. $< = the first prerequisite.\n%.o: %.c\n\t$(CC) $(CFLAGS) -c $< -o $@\n\n# The pattern rule only knows X.o depends on X.c. Headers must be listed:\nblink.o led.o: led.h\n\n.PHONY: all clean\n# make clean deletes the build output.\nclean:\n\trm -f $(OBJECTS) blink\n", caption: "Variables and automatic variables keep the Makefile short. The extra rule tells Make both objects depend on led.h. .PHONY marks all and clean as commands, not files." },
    { type: "callout", tone: "warning", title: "Pattern rules do not see headers", text: "A pattern rule like %.o: %.c only knows that an object depends on its own .c file. Without the extra line blink.o led.o: led.h, editing led.h would leave the old objects in place and Make would say there is nothing to do, so the program would be built from stale code. Larger projects let the compiler write these dependencies automatically: add -MMD -MP to CFLAGS and the line -include $(OBJECTS:.o=.d) to the Makefile." },
    { type: "code", language: "bash", filename: "terminal", code: "make          # builds 'all' -> blink; recompiles only changed files\nmake          # run again: 'make: Nothing to be done' (already up to date)\nmake clean    # removes the object files and the executable\n", caption: "Running make twice shows it does nothing the second time, because nothing changed." },
    { type: "reasoning", title: "Why Make is worth learning even with fancier tools", points: [
      { claim: "It rebuilds only what changed.", explanation: "By comparing timestamps of targets and prerequisites, Make avoids recompiling files that did not change, which keeps builds fast." },
      { claim: "It captures the build exactly.", explanation: "The Makefile records every flag and step, so anyone can reproduce the same build, which is essential for firmware that must be rebuilt identically." },
      { claim: "It is everywhere.", explanation: "Most embedded example projects and vendor SDKs ship a Makefile, so reading one is needed even if you later use CMake or an IDE." },
    ] },
    { type: "worked-example", title: "What does Make rebuild?", problem: "Your project has blink.c, led.c and led.h, already built with the second Makefile above (including the line blink.o led.o: led.h). You edit led.h only. What does 'make' rebuild, and why?", steps: [
      "led.h is a prerequisite of both blink.o (depends on blink.c and led.h) and led.o (depends on led.c and led.h).",
      "led.h is now newer than both object files, so both blink.o and led.o are rebuilt.",
      "blink depends on those object files, which are now newer, so blink is relinked.",
    ], answer: "Both object files are recompiled and the program is relinked, because the header they both depend on changed. Without the blink.o led.o: led.h line, Make would rebuild nothing, which is the classic stale-header bug. If you had edited only led.c, only led.o would rebuild (plus the link)." },
    { type: "callout", tone: "warning", title: "Troubleshooting", text: "'missing separator' almost always means a recipe line starts with spaces instead of a Tab; Make requires a real Tab. 'Nothing to be done for all' when you expected a build usually means the targets are already up to date, or a filename is misspelled. If a change is ignored, check that the file is listed as a prerequisite." },
    { type: "callout", tone: "info", title: "Expected learning outcome", text: "You can now read a Makefile, understand how Make avoids unnecessary work, and write a small one for a multi-file project. Later in the path you will extend this pattern with the cross-compiler, a linker script and a step to produce a hex image for flashing." },
    { type: "heading", text: "Key takeaways" },
    { type: "list", style: "bullet", items: [
      "Make builds a project from rules and rebuilds only files whose prerequisites changed.",
      "A rule is target, prerequisites and a recipe; recipe lines must start with a Tab.",
      "Variables and automatic variables ($@, $^, $<) keep Makefiles short and consistent.",
      "Phony targets like clean and all are commands, not files, declared with .PHONY.",
    ] },
  ],
  resources: [ref.makeManual, ref.gccManual, ref.memfaultZeroToMain],
  assessment: {
    title: "Checkpoint: Make",
    passingPercent: 67,
    questions: [
      { id: "rebuild", type: "single-choice", prompt: "When does Make rebuild a target?", options: [
        { id: "a", text: "Every time you run make" },
        { id: "b", text: "Only if the target is missing or a prerequisite is newer than it" },
        { id: "c", text: "Only when you run make clean" },
      ], correctOptionId: "b", explanation: "Make compares timestamps and rebuilds only what is out of date." },
      { id: "tab", type: "single-choice", prompt: "A Makefile gives 'missing separator'. What is the usual cause?", options: [
        { id: "a", text: "A recipe line starts with spaces instead of a Tab" },
        { id: "b", text: "The compiler is not installed" },
        { id: "c", text: "There are too many rules" },
      ], correctOptionId: "a", explanation: "Make requires recipe lines to begin with a real Tab character." },
      { id: "phony", type: "single-choice", prompt: "Why mark 'clean' as .PHONY?", options: [
        { id: "a", text: "To make it run faster" },
        { id: "b", text: "Because it is a command, not a file, so Make should always run it and not look for a file named clean" },
        { id: "c", text: "To hide it from the user" },
      ], correctOptionId: "b", explanation: ".PHONY tells Make the target is not a file, so it runs even if a file called clean exists." },
    ],
  },
};
