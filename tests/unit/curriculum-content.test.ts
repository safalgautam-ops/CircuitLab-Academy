import { describe, expect, it } from "vitest";
import { curriculum } from "../../content/curriculum";
import { curriculumSchema, type CurriculumContent } from "@/domain/learning/content-schema";
import { allLessons, findCurriculumProblems } from "@/domain/learning/curriculum-validation";
import { gradeQuestion } from "@/domain/learning/grading";

describe("authored curriculum", () => {
  it("matches the content schema", () => {
    const result = curriculumSchema.safeParse(curriculum);
    expect(result.error?.issues ?? []).toEqual([]);
  });

  it("has no cross-reference problems", () => {
    expect(findCurriculumProblems(curriculum)).toEqual([]);
  });

  it("never uses em dashes in learner-facing lesson text", () => {
    for (const lesson of allLessons(curriculum)) {
      const offenders = JSON.stringify(lesson).match(/.{0,30}\u2014.{0,30}/g) ?? [];
      expect(offenders, lesson.slug).toEqual([]);
    }
  });

  it("cites at least one source in every lesson, and a textbook wherever there is maths", () => {
    for (const lesson of allLessons(curriculum)) {
      expect(lesson.resources.length, lesson.slug).toBeGreaterThan(0);
      const hasMaths = lesson.blocks.some((b) => b.type === "equation" || b.type === "derivation");
      if (hasMaths) expect(lesson.resources.some((r) => r.kind === "textbook"), lesson.slug).toBe(true);
    }
  });

  it("has at least one worked example in every lesson", () => {
    for (const lesson of allLessons(curriculum)) {
      expect(lesson.blocks.some((b) => b.type === "worked-example"), lesson.slug).toBe(true);
    }
  });

  it("explains the reasoning right before every worked example", () => {
    for (const lesson of allLessons(curriculum)) {
      lesson.blocks.forEach((block, i) => {
        if (block.type !== "worked-example") return;
        expect(lesson.blocks[i - 1]?.type, `${lesson.slug}: "${block.title}"`).toBe("reasoning");
      });
    }
  });

  it("reads every equation out in plain words", () => {
    for (const lesson of allLessons(curriculum)) {
      for (const block of lesson.blocks) {
        if (block.type === "equation") expect(block.inWords, `${lesson.slug}: ${block.expression}`).toBeTruthy();
      }
    }
  });

  it("introduces key terms near the start of every lesson", () => {
    for (const lesson of allLessons(curriculum)) {
      const first = lesson.blocks.findIndex((b) => b.type === "key-terms");
      expect(first, lesson.slug).toBeGreaterThanOrEqual(0);
      expect(first, lesson.slug).toBeLessThanOrEqual(2);
    }
  });

  it("includes the seven learning paths", () => {
    expect(curriculum.paths).toHaveLength(7);
  });

  it("has every path available with real courses, and no leftover outlines", () => {
    const planned = curriculum.paths.filter((p) => p.status === "planned");
    expect(planned).toEqual([]);
    for (const path of curriculum.paths) {
      expect(path.courses.length, path.slug).toBeGreaterThan(0);
      expect(path.outline, path.slug).toBeUndefined();
    }
  });

  it("rejects a planned path without an outline", () => {
    const path = { slug: "later", title: "Later", summary: "Coming later.", status: "planned" as const, courses: [] };
    const result = curriculumSchema.safeParse({ ...curriculum, paths: [path] });
    expect(result.success).toBe(false);
  });

  it("gives every lesson a checkpoint whose keyed answers grade as correct", () => {
    for (const lesson of allLessons(curriculum)) {
      expect(lesson.assessment, lesson.slug).toBeDefined();
      for (const q of lesson.assessment?.questions ?? []) {
        const key =
          q.type === "single-choice" ? q.correctOptionId : q.type === "multiple-choice" ? q.correctOptionIds : q.answer;
        expect(gradeQuestion(q, key).correct, `${lesson.slug}/${q.id}`).toBe(true);
      }
    }
  });
});

describe("findCurriculumProblems", () => {
  const lesson = (slug: string, prerequisites: string[]) => ({
    slug,
    title: slug,
    summary: "s",
    estimatedMinutes: 5,
    reviewStatus: "draft" as const,
    objectives: ["o"],
    prerequisites,
    blocks: [{ type: "paragraph" as const, text: "t" }],
    resources: [],
  });
  const build = (lessons: ReturnType<typeof lesson>[]): CurriculumContent => ({
    schemaVersion: 1,
    paths: [
      {
        slug: "p",
        title: "P",
        summary: "s",
        status: "available",
        courses: [{ slug: "c", title: "C", summary: "s", modules: [{ slug: "m", title: "M", lessons }] }],
      },
    ],
  });

  it("detects duplicate lesson slugs", () => {
    expect(findCurriculumProblems(build([lesson("a", []), lesson("a", [])]))).toContain(
      'duplicate lesson slug "a"',
    );
  });

  it("detects self references and unknown prerequisites", () => {
    const problems = findCurriculumProblems(build([lesson("d", ["d", "zzz"])]));
    expect(problems).toContain('lesson "d" lists itself as a prerequisite');
    expect(problems).toContain('lesson "d" has unknown prerequisite "zzz"');
  });

  it("detects prerequisite cycles", () => {
    const problems = findCurriculumProblems(
      build([lesson("a", ["b"]), lesson("b", ["c"]), lesson("c", ["a"])]),
    );
    expect(problems).toEqual(["prerequisite cycle: a → b → c → a"]);
  });

  it("accepts a valid prerequisite chain", () => {
    expect(findCurriculumProblems(build([lesson("a", []), lesson("b", ["a"]), lesson("c", ["a", "b"])]))).toEqual([]);
  });

  it("flags an available path without courses", () => {
    const c = build([lesson("a", [])]);
    c.paths[0]!.courses = [];
    expect(findCurriculumProblems(c)).toContain('path "p" is available but has no courses');
  });
});

describe("table and ascii blocks", () => {
  it("rejects a table row that does not match the header width", async () => {
    const { lessonBlockSchema } = await import("@/domain/learning/content-schema");
    const bad = lessonBlockSchema.safeParse({ type: "table", caption: "c", headers: ["A", "B"], rows: [["0"]] });
    const good = lessonBlockSchema.safeParse({ type: "table", caption: "c", headers: ["A", "B"], rows: [["0", "1"]] });
    expect(bad.success).toBe(false);
    expect(good.success).toBe(true);
  });
});

describe("lesson tables agree with the models", () => {
  const lessonBySlug = (slug: string) => {
    const l = allLessons(curriculum).find((x) => x.slug === slug);
    if (!l) throw new Error(`missing lesson ${slug}`);
    return l;
  };
  const tables = (slug: string) => lessonBySlug(slug).blocks.flatMap((b) => (b.type === "table" ? [b] : []));

  it("shift register trace matches the shift register model", async () => {
    const { shiftRegister } = await import("@/domain/electronics/digital-timing");
    const table = tables("registers-shift-registers-and-counters").find((t) => t.headers.includes("Q0"));
    expect(table).toBeDefined();
    const inputs = table!.rows.map((r) => Number(r[1]) as 0 | 1);
    const expected = shiftRegister(inputs, 4).map((s) => s.map(String));
    expect(table!.rows.map((r) => r.slice(2))).toEqual(expected);
  });

  it("binary place-value table adds up to its stated value", () => {
    const table = tables("binary-and-hex").find((t) => t.headers[0] === "128");
    expect(table).toBeDefined();
    const sum = table!.headers.reduce((acc, h, i) => acc + (table!.rows[0]![i] === "1" ? Number(h) : 0), 0);
    expect(sum).toBe(200);
    expect(table!.caption).toContain("= 200");
  });
});

describe("bench skills videos", () => {
  const benchSkills = [
    "multimeters-and-measurement",
    "breadboards-and-prototyping",
    "bench-power-supplies",
    "soldering-and-desoldering",
    "esd-protection",
    "troubleshooting",
    "reading-datasheets",
  ];

  it("links at least one YouTube video in every bench-skills lesson", () => {
    for (const slug of benchSkills) {
      const lesson = allLessons(curriculum).find((l) => l.slug === slug);
      expect(lesson, slug).toBeDefined();
      expect(lesson!.resources.filter((r) => r.kind === "video").length, slug).toBeGreaterThan(0);
    }
  });

  it("links at least one video in every Electronics Foundations lesson", () => {
    // Videos are a curated supplement in Electronics Foundations. The later
    // technical paths rely on primary written sources (standards, datasheets,
    // vendor manuals); every lesson still cites at least one source, which the
    // schema-level test above enforces across the whole curriculum.
    const ef = curriculum.paths.find((p) => p.slug === "electronics-foundations");
    const efLessons = ef?.courses.flatMap((c) => c.modules.flatMap((m) => m.lessons)) ?? [];
    expect(efLessons.length).toBeGreaterThan(0);
    for (const lesson of efLessons) {
      expect(lesson.resources.some((r) => r.kind === "video"), lesson.slug).toBe(true);
    }
  });

  it("never lists the same resource twice in one lesson", () => {
    for (const lesson of allLessons(curriculum)) {
      const urls = lesson.resources.map((r) => r.url);
      expect(new Set(urls).size, lesson.slug).toBe(urls.length);
    }
  });

  it("only accepts YouTube watch links as videos", async () => {
    const { resourceSchema } = await import("@/domain/learning/content-schema");
    const ok = resourceSchema.safeParse({ title: "t", publisher: "p", url: "https://www.youtube.com/watch?v=SLkPtmnglOI", kind: "video" });
    const bad = resourceSchema.safeParse({ title: "t", publisher: "p", url: "https://example.com/video", kind: "video" });
    expect(ok.success).toBe(true);
    expect(bad.success).toBe(false);
  });
});

describe("curriculum and catalog inventory", () => {
  const courses = curriculum.paths.flatMap((path) => path.courses);
  const lessons = allLessons(curriculum);

  it("keeps every path large enough to stand on its own", () => {
    for (const path of curriculum.paths) {
      expect(path.courses.length, path.slug).toBeGreaterThanOrEqual(4);
      const pathLessons = path.courses.flatMap((course) => course.modules.flatMap((module) => module.lessons));
      expect(pathLessons.length, path.slug).toBeGreaterThanOrEqual(16);
    }
  });

  it("has the published inventory", () => {
    expect(curriculum.paths).toHaveLength(7);
    expect(courses).toHaveLength(36);
    expect(courses.flatMap((course) => course.modules)).toHaveLength(52);
    expect(lessons).toHaveLength(165);
    expect(lessons.reduce((total, lesson) => total + (lesson.assessment?.questions.length ?? 0), 0)).toBe(646);
  });

  it("keeps path, course and module slugs unique", () => {
    const slugs = [
      ...curriculum.paths.map((path) => path.slug),
      ...curriculum.paths.flatMap((path) => path.courses.map((course) => course.slug)),
      ...curriculum.paths.flatMap((path) => path.courses.flatMap((course) => course.modules.map((module) => module.slug))),
    ];
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("keeps the component catalog complete and unique", async () => {
    const { catalog } = await import("../../content/components");
    expect(catalog).toHaveLength(32);
    const slugs = catalog.map((entry) => entry.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
