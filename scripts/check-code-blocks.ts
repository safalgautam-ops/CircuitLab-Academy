/**
 * Compiles every C code block in the curriculum, so lesson examples stay
 * valid C. Header blocks (filename ending in .h) are written next to the
 * sources of the same lesson; every other C block is compiled on its own as
 * one translation unit with warnings treated as errors.
 *
 * A block that demonstrates a compiler warning contains the comment
 * "// GCC warns here": it is compiled without -Werror and must produce a
 * warning, so the lesson's claim is checked too. Blocks that deliberately do
 * not compile (to show a compiler error) set a filename containing
 * "nocompile" and are skipped and listed. A block containing the words
 * "Cortex-M33 only" (it uses Arm instructions) is compiled for Arm only.
 *
 * If arm-none-eabi-gcc is on PATH, every block is also compiled for an Arm
 * Cortex-M33 (the core in the RP2350 on the Pico 2 W). A lesson that shows a
 * complete bare-metal program (a startup.c block plus a linker script block
 * whose filename ends in .ld) is also linked with that script, so the
 * program, its startup code and its linker script are checked together.
 *
 * Usage: bun run content:check-code   (needs gcc on PATH)
 * Exits with code 1 when a block fails to compile.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { curriculum } from "../content/curriculum";
import { allLessons } from "../src/domain/learning/curriculum-validation";

const FLAGS = ["-std=c11", "-Wall", "-Wextra", "-Werror", "-c"];
const ARM_FLAGS = ["-mcpu=cortex-m33", "-mthumb", "-ffreestanding"];
const armAvailable = spawnSync("arm-none-eabi-gcc", ["--version"], { encoding: "utf8" }).status === 0;

let checked = 0;
let armChecked = 0;
let linked = 0;
let skipped = 0;
const failures: string[] = [];

for (const lesson of allLessons(curriculum)) {
  const blocks = lesson.blocks.filter((b) => b.type === "code" && b.language === "c");
  if (blocks.length === 0) continue;
  const dir = mkdtempSync(join(tmpdir(), `code-${lesson.slug}-`));
  const armObjects: string[] = [];
  try {
    blocks.forEach((b, i) => {
      if (b.type !== "code") return;
      const name = b.filename ?? `block${i}.c`;
      if (name.endsWith(".h")) writeFileSync(join(dir, name), b.code);
    });
    blocks.forEach((b, i) => {
      if (b.type !== "code") return;
      const name = b.filename ?? `block${i}.c`;
      if (name.endsWith(".h")) return;
      if (name.includes("nocompile")) {
        skipped++;
        return;
      }
      const file = join(dir, `${i}-${name.endsWith(".c") ? name : `${name}.c`}`);
      writeFileSync(file, b.code);
      const expectWarning = b.code.includes("// GCC warns here");
      const flags = expectWarning ? FLAGS.filter((f) => f !== "-Werror") : FLAGS;
      const armOnly = b.code.includes("Cortex-M33 only");
      if (armOnly && !armAvailable) {
        skipped++;
        return;
      }
      if (!armOnly) {
        const r = spawnSync("gcc", [...flags, "-I", dir, file, "-o", `${file}.o`], { encoding: "utf8" });
        checked++;
        if (r.status !== 0) failures.push(`${lesson.slug} / ${name}\n${(r.stderr || r.error?.message || "").trim()}`);
        else if (expectWarning && !/warning:/.test(r.stderr)) failures.push(`${lesson.slug} / ${name}\nexpected a compiler warning, got none`);
      }
      if (armAvailable && !b.code.includes("#include <stdio.h>")) {
        const a = spawnSync("arm-none-eabi-gcc", [...flags, ...ARM_FLAGS, "-I", dir, file, "-o", `${file}.arm.o`], { encoding: "utf8" });
        armChecked++;
        if (a.status !== 0) failures.push(`${lesson.slug} / ${name} (Cortex-M33)\n${(a.stderr || "").trim()}`);
        else armObjects.push(`${file}.arm.o`);
      }
    });
    const script = lesson.blocks.find((b) => b.type === "code" && b.language === "ld" && b.filename?.endsWith(".ld"));
    const hasStartup = blocks.some((b) => b.type === "code" && b.filename === "startup.c");
    if (armAvailable && script?.type === "code" && script.filename && hasStartup) {
      const ld = join(dir, script.filename);
      writeFileSync(ld, script.code);
      const l = spawnSync("arm-none-eabi-gcc", [...ARM_FLAGS, "-nostdlib", "-T", ld, ...armObjects, "-o", join(dir, "image.elf")], { encoding: "utf8" });
      linked++;
      if (l.status !== 0) failures.push(`${lesson.slug} / link with ${script.filename} (Cortex-M33)\n${(l.stderr || "").trim()}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

for (const f of failures) console.error(`\nFAIL ${f}`);
console.log(`\nCompiled ${checked} C blocks for the host and ${armChecked} for Cortex-M33${armAvailable ? `, linked ${linked} bare-metal programs` : " (arm-none-eabi-gcc not found)"}: ${failures.length} failed, ${skipped} blocks skipped (deliberately non-compiling, or Arm-only without an Arm compiler).`);
process.exit(failures.length > 0 ? 1 : 0);
