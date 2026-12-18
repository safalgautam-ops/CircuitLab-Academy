import { z } from "zod";

/**
 * Versioned schema for authored curriculum content. Content files are validated
 * with this before seeding, and lesson JSONB is validated again when read.
 * Lesson bodies are structured blocks — never raw HTML.
 */
export const CONTENT_SCHEMA_VERSION = 1;

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be a lowercase kebab-case slug");
const key = z.string().regex(/^[a-z0-9-]+$/, "must be a lowercase key");
const text = z.string().trim().min(1);

export const diagramIds = [
  "simple-circuit",
  "series-resistors",
  "parallel-resistors",
  "conductor-geometry",
  "kcl-junction",
  "voltage-divider",
  "diode-symbol",
  "npn-switch",
  "mosfet-level-shifter",
  "cmos-inverter",
  "pwm-duty-cycle",
  "d-flip-flop-timing",
  "silicon-lattice",
  "n-type-doping",
  "p-type-doping",
  "pn-junction",
  "diode-bias",
  "diode-iv-curve",
  "ohmic-vs-diode-curve",
  "capacitor-structure",
  "rc-charging-curve",
  "npn-layers",
  "mosfet-channel",
  "logic-levels",
  "logic-gate-symbols",
  "multimeter-connections",
  "breadboard-layout",
  "inductor-field",
  "rl-current-curve",
  "rlc-resonance",
  "buck-converter",
  "boost-converter",
  "op-amp-inverting",
  "rc-lowpass-response",
  "adc-quantization",
] as const;
export const widgetIds = ["ohms-law-calculator"] as const;

export const lessonBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("heading"), text }),
  z.object({ type: z.literal("paragraph"), text }),
  z.object({
    type: z.literal("list"),
    style: z.enum(["bullet", "numbered"]),
    items: z.array(text).min(1),
  }),
  z.object({
    type: z.literal("callout"),
    tone: z.enum(["info", "warning", "safety", "application", "history", "security"]),
    title: text,
    text,
  }),
  z.object({
    type: z.literal("equation"),
    expression: text,
    description: text,
    /** The equation read aloud in plain language, for learners new to maths. */
    inWords: text.optional(),
    variables: z
      .array(z.object({ symbol: text, meaning: text, unit: text }))
      .min(1),
  }),
  z.object({
    type: z.literal("diagram"),
    diagram: z.enum(diagramIds),
    alt: text,
    caption: text,
  }),
  z.object({ type: z.literal("interactive"), widget: z.enum(widgetIds) }),
  /** A derivation: each step is an expression with the reason it follows. */
  z.object({
    type: z.literal("derivation"),
    title: text,
    steps: z.array(z.object({ expression: text, reason: text })).min(2),
    result: text,
  }),
  /** A small data table, e.g. a truth table. Every row must match the header width. */
  z
    .object({
      type: z.literal("table"),
      caption: text,
      headers: z.array(text).min(1).max(8),
      rows: z.array(z.array(z.string().trim())).min(1).max(40),
    })
    .refine((t) => t.rows.every((r) => r.length === t.headers.length), "each table row must match the header width"),
  /** Plain-language definitions of new terms, shown before they are used. */
  z.object({
    type: z.literal("key-terms"),
    terms: z.array(z.object({ term: text, meaning: text })).min(1).max(8),
  }),
  /** Two or three explained reasons that set up the idea before a worked example. */
  z.object({
    type: z.literal("reasoning"),
    title: text,
    points: z.array(z.object({ claim: text, explanation: text })).min(2).max(3),
  }),
  /** A worked example: problem statement, solution steps and final answer. */
  z.object({
    type: z.literal("worked-example"),
    title: text,
    problem: text,
    steps: z.array(text).min(1),
    answer: text,
  }),
  /**
   * A source-code or terminal listing. `code` keeps its own whitespace and
   * newlines, so it is not trimmed. Used by the programming and tooling paths.
   */
  z.object({
    type: z.literal("code"),
    language: z.enum(["c", "cpp", "asm", "bash", "makefile", "ld", "python", "text"]),
    code: z.string().min(1),
    caption: text.optional(),
    /** Optional file name shown as a tab, e.g. "main.c". */
    filename: text.optional(),
  }),
]);

export type LessonBlock = z.infer<typeof lessonBlockSchema>;
export const lessonBlocksSchema = z.array(lessonBlockSchema).min(1);

const option = z.object({ id: key, text });

const questionBase = { id: key, prompt: text, explanation: text };

export const questionSchema = z
  .discriminatedUnion("type", [
    z.object({
      ...questionBase,
      type: z.literal("single-choice"),
      options: z.array(option).min(2),
      correctOptionId: key,
    }),
    z.object({
      ...questionBase,
      type: z.literal("multiple-choice"),
      options: z.array(option).min(2),
      correctOptionIds: z.array(key).min(1),
    }),
    z.object({
      ...questionBase,
      type: z.literal("numeric"),
      /** Empty for unitless answers such as counts or converted numbers. */
      unit: z.string().trim().max(16),
      answer: z.number().finite(),
      /** Relative tolerance, e.g. 0.01 = ±1 %. */
      relativeTolerance: z.number().min(0).max(0.1),
    }),
  ])
  .superRefine((q, ctx) => {
    if (q.type === "numeric") return;
    const ids = q.options.map((o) => o.id);
    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({ code: "custom", message: `question ${q.id}: duplicate option ids` });
    }
    const correct = q.type === "single-choice" ? [q.correctOptionId] : q.correctOptionIds;
    for (const id of correct) {
      if (!ids.includes(id)) {
        ctx.addIssue({ code: "custom", message: `question ${q.id}: unknown correct option "${id}"` });
      }
    }
  });

export type Question = z.infer<typeof questionSchema>;

export const assessmentSchema = z
  .object({
    title: text,
    /** Percentage of questions required to pass, 1–100. */
    passingPercent: z.number().int().min(1).max(100),
    questions: z.array(questionSchema).min(1),
  })
  .superRefine((a, ctx) => {
    const ids = a.questions.map((q) => q.id);
    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({ code: "custom", message: "duplicate question ids" });
    }
  });

export type AssessmentContent = z.infer<typeof assessmentSchema>;

const YOUTUBE_WATCH = /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/;

export const resourceSchema = z
  .object({
    title: text,
    /** For videos, the channel that published it. */
    publisher: text,
    url: z.url({ protocol: /^https$/ }),
    kind: z.enum(["standard", "reference", "datasheet", "textbook", "video"]),
  })
  .refine((r) => r.kind !== "video" || YOUTUBE_WATCH.test(r.url), "videos must be https://www.youtube.com/watch?v=… links");

export const lessonSchema = z.object({
  slug,
  title: text,
  summary: text,
  estimatedMinutes: z.number().int().min(1).max(240),
  /** Content accuracy review state; draft content is labelled in the UI. */
  reviewStatus: z.enum(["draft", "reviewed"]),
  objectives: z.array(text).min(1),
  prerequisites: z.array(slug),
  blocks: lessonBlocksSchema,
  resources: z.array(resourceSchema),
  assessment: assessmentSchema.optional(),
});

export type LessonContent = z.infer<typeof lessonSchema>;

export const moduleSchema = z.object({
  slug,
  title: text,
  lessons: z.array(lessonSchema).min(1),
});

export const courseSchema = z.object({
  slug,
  title: text,
  summary: text,
  modules: z.array(moduleSchema).min(1),
});

/** A course announced for a planned path, before its lessons are written. */
export const plannedCourseSchema = z.object({
  title: text,
  topics: z.array(text).min(2).max(10),
});

export type PlannedCourse = z.infer<typeof plannedCourseSchema>;

export const learningPathSchema = z
  .object({
    slug,
    title: text,
    summary: text,
    status: z.enum(["available", "planned"]),
    courses: z.array(courseSchema),
    /** Outline of the courses to come. Required for planned paths. */
    outline: z.array(plannedCourseSchema).max(12).optional(),
  })
  .refine((p) => p.status !== "planned" || (p.outline?.length ?? 0) > 0, {
    message: "planned paths need an outline",
    path: ["outline"],
  });

export type LearningPathContent = z.infer<typeof learningPathSchema>;

export const curriculumSchema = z.object({
  schemaVersion: z.literal(CONTENT_SCHEMA_VERSION),
  paths: z.array(learningPathSchema).min(1),
});

export type CurriculumContent = z.infer<typeof curriculumSchema>;
