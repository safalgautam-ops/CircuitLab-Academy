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
 * A lesson with a CMakeLists.txt block is a Pico SDK project. When cmake is on
 * PATH and PICO_SDK_PATH points at a Pico SDK, its blocks are written to a
 * folder and built for the Pico 2 W (PICO_BOARD=pico2_w; picotool is not
 * needed, so no UF2 is made). The build must succeed with no warnings in the
 * lesson's own files. C blocks that include SDK headers ("pico/..." or
 * "hardware/...") are only compiled this way. A project whose CMakeLists.txt
 * includes FreeRTOS_Kernel_import.cmake also needs FREERTOS_KERNEL_PATH to
 * point at a FreeRTOS kernel with the RP2350 port.
 *
 * Usage: bun run content:check-code   (needs gcc on PATH)
 * Exits with code 1 when a block fails to compile.
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { curriculum } from "../content/curriculum";
import { allLessons } from "../src/domain/learning/curriculum-validation";

const FLAGS = ["-std=c11", "-Wall", "-Wextra", "-Werror", "-c"];
const ARM_FLAGS = ["-mcpu=cortex-m33", "-mthumb", "-ffreestanding"];
const armAvailable = spawnSync("arm-none-eabi-gcc", ["--version"], { encoding: "utf8" }).status === 0;
const sdkPath = process.env.PICO_SDK_PATH;
const sdkAvailable =
  armAvailable && !!sdkPath && spawnSync("cmake", ["--version"], { encoding: "utf8" }).status === 0;
const freertosPath = process.env.FREERTOS_KERNEL_PATH;
const usesSdk = (code: string) => /#include\s+"(pico|hardware)\//.test(code);

let checked = 0;
let armChecked = 0;
let linked = 0;
let sdkBuilt = 0;
let sdkSkipped = 0;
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
      if (usesSdk(b.code)) return; // built with the lesson's SDK project below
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
    const cmakeLists = lesson.blocks.find((b) => b.type === "code" && b.filename === "CMakeLists.txt");
    if (cmakeLists?.type === "code") {
      const needsFreertos = cmakeLists.code.includes("FreeRTOS_Kernel_import.cmake");
      if (!sdkAvailable || !sdkPath || (needsFreertos && !freertosPath)) {
        sdkSkipped++;
      } else {
        const proj = join(dir, "sdk-project");
        mkdirSync(proj);
        writeFileSync(join(proj, "CMakeLists.txt"), cmakeLists.code);
        for (const b of blocks) {
          if (b.type === "code" && b.filename && !b.filename.includes("nocompile")) writeFileSync(join(proj, b.filename), b.code);
        }
        copyFileSync(join(sdkPath, "external", "pico_sdk_import.cmake"), join(proj, "pico_sdk_import.cmake"));
        if (needsFreertos && freertosPath) {
          const port = join(freertosPath, "portable", "ThirdParty", "GCC", "RP2350_ARM_NTZ", "FreeRTOS_Kernel_import.cmake");
          copyFileSync(port, join(proj, "FreeRTOS_Kernel_import.cmake"));
        }
        const cfg = spawnSync(
          "cmake",
          ["-S", proj, "-B", join(proj, "build"), "-DPICO_BOARD=pico2_w", `-DPICO_SDK_PATH=${sdkPath}`, "-DPICO_NO_PICOTOOL=1"],
          { encoding: "utf8" },
        );
        const build = cfg.status === 0 ? spawnSync("cmake", ["--build", join(proj, "build"), "-j4"], { encoding: "utf8" }) : cfg;
        const output = `${build.stdout ?? ""}${build.stderr ?? ""}`;
        const ownWarnings = output.split("\n").filter((l) => l.includes(proj) && /warning:|error:/.test(l) && !l.includes("/build/"));
        sdkBuilt++;
        if (build.status !== 0 || ownWarnings.length > 0) {
          failures.push(`${lesson.slug} / Pico SDK build\n${(ownWarnings.join("\n") || output.slice(-2000)).trim()}`);
        }
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

for (const f of failures) console.error(`\nFAIL ${f}`);
if (sdkSkipped > 0) console.log(`\n${sdkSkipped} Pico SDK projects not built: set PICO_SDK_PATH (and FREERTOS_KERNEL_PATH for FreeRTOS labs) and put cmake and arm-none-eabi-gcc on PATH to build them.`);
console.log(`\nBuilt ${sdkBuilt} Pico SDK projects.`);
console.log(`\nCompiled ${checked} C blocks for the host and ${armChecked} for Cortex-M33${armAvailable ? `, linked ${linked} bare-metal programs` : " (arm-none-eabi-gcc not found)"}: ${failures.length} failed, ${skipped} blocks skipped (deliberately non-compiling, or Arm-only without an Arm compiler).`);
process.exit(failures.length > 0 ? 1 : 0);
