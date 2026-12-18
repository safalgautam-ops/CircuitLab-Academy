/**
 * Compiles every C code block in the curriculum, so lesson examples stay
 * valid C. Header blocks (filename ending in .h) are written next to the
 * sources of the same lesson; every other C block is compiled on its own as
 * one translation unit with warnings treated as errors.
 *
 * A block that demonstrates a compiler warning contains the comment
 * "// GCC warns here": it is compiled without -Werror and must produce a
 * warning, so the lesson's claim is checked too. Blocks that are deliberately
 * not standalone (they need hardware headers) set a filename containing
 * "fragment" and are skipped and listed.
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

let checked = 0;
let skipped = 0;
const failures: string[] = [];

for (const lesson of allLessons(curriculum)) {
  const blocks = lesson.blocks.filter((b) => b.type === "code" && b.language === "c");
  if (blocks.length === 0) continue;
  const dir = mkdtempSync(join(tmpdir(), `code-${lesson.slug}-`));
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
      if (name.includes("fragment")) {
        skipped++;
        return;
      }
      const file = join(dir, `${i}-${name.endsWith(".c") ? name : `${name}.c`}`);
      writeFileSync(file, b.code);
      const expectWarning = b.code.includes("// GCC warns here");
      const flags = expectWarning ? FLAGS.filter((f) => f !== "-Werror") : FLAGS;
      const r = spawnSync("gcc", [...flags, "-I", dir, file, "-o", `${file}.o`], { encoding: "utf8" });
      checked++;
      if (r.status !== 0) failures.push(`${lesson.slug} / ${name}\n${(r.stderr || r.error?.message || "").trim()}`);
      else if (expectWarning && !/warning:/.test(r.stderr)) failures.push(`${lesson.slug} / ${name}\nexpected a compiler warning, got none`);
    });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

for (const f of failures) console.error(`\nFAIL ${f}`);
console.log(`\nCompiled ${checked} C blocks: ${checked - failures.length} ok, ${failures.length} failed, ${skipped} fragments skipped.`);
process.exit(failures.length > 0 ? 1 : 0);
