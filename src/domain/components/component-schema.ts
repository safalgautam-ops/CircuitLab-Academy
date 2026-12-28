import { z } from "zod";
import { lessonBlocksSchema, resourceSchema } from "../learning/content-schema";
import { toleranceColors } from "./color-code";
import { modelKinds, modelParts, type ModelKind } from "./model-parts";

/**
 * Schema for catalog entries. An entry describes a component type, taught
 * through one common example part. Numbers that differ between manufacturers
 * must either cite a source in `sources` or say they vary by part.
 */
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be a lowercase kebab-case slug");
const key = z.string().regex(/^[a-z0-9-]+$/, "must be a lowercase key");
const text = z.string().trim().min(1);

export const componentCategories = [
  { id: "passive", label: "Passive" },
  { id: "semiconductor", label: "Semiconductors" },
  { id: "integrated-circuit", label: "Integrated circuits" },
  { id: "electromechanical", label: "Switches and relays" },
  { id: "power", label: "Power sources" },
  { id: "prototyping", label: "Prototyping and connectors" },
  { id: "tools", label: "Test and debug tools" },
  { id: "dev-board", label: "Development boards" },
  { id: "module", label: "Modules and displays" },
] as const;

export type ComponentCategory = (typeof componentCategories)[number]["id"];
const categoryIds = componentCategories.map((c) => c.id) as [ComponentCategory, ...ComponentCategory[]];

export const symbolIds = [
  "resistor",
  "capacitor",
  "capacitor-polarized",
  "inductor",
  "potentiometer",
  "crystal",
  "diode",
  "led",
  "npn",
  "nmos",
  "regulator",
  "ic-555",
  "spi-flash",
  "push-button",
  "relay",
  "battery",
  "connector",
] as const;

export type SymbolId = (typeof symbolIds)[number];

const toleranceValues = Object.values(toleranceColors) as number[];

export const modelSchema = z
  .object({
    kind: z.enum(modelKinds as [ModelKind, ...ModelKind[]]),
    /** Text printed on the part, e.g. "NE555P". */
    marking: z.string().trim().max(24).optional(),
    /** Body or lens colour as #rrggbb. */
    tint: z.string().regex(/^#[0-9a-f]{6}$/i).optional(),
    resistor: z
      .object({
        ohms: z.number().positive(),
        tolerancePercent: z.number().refine((t) => toleranceValues.includes(t), "unsupported tolerance"),
      })
      .optional(),
  })
  .refine((m) => m.kind !== "resistor-axial" || m.resistor, "the resistor model needs resistor values");

export const anatomyPartSchema = z.object({
  part: key,
  name: text,
  description: text,
});

export const terminalSchema = z.object({
  name: text,
  role: text,
  /** How to tell this terminal apart on the real part. */
  identify: text,
});

export const propertySchema = z
  .object({
    label: text,
    value: text,
    /**
     * datasheet / standard / reference: quoted from `sourceId`.
     * definition: true by naming or construction (e.g. a 5 mm LED is 5 mm wide).
     * varies: depends on the exact part; check its datasheet.
     */
    basis: z.enum(["datasheet", "standard", "reference", "definition", "varies"]),
    sourceId: key.optional(),
    /** Test conditions or context, e.g. "at 10 mA, 25 °C". */
    note: text.optional(),
  })
  .refine((p) => ["datasheet", "standard", "reference"].includes(p.basis) === Boolean(p.sourceId), {
    message: "sourced values need a sourceId; definitions and varying values must not have one",
  });

export const componentSourceSchema = resourceSchema.and(z.object({ id: key }));

export const componentSchema = z
  .object({
    slug,
    name: text,
    category: z.enum(categoryIds),
    summary: text,
    /** Extra search words: other names, part numbers, abbreviations. */
    keywords: z.array(text),
    reviewStatus: z.enum(["draft", "reviewed"]),
    /** The real part the model and values are based on. */
    examplePart: text,
    model: modelSchema,
    symbol: z.enum(symbolIds).nullable(),
    anatomy: z.array(anatomyPartSchema).min(1),
    terminals: z.array(terminalSchema),
    properties: z.array(propertySchema),
    blocks: lessonBlocksSchema,
    sources: z.array(componentSourceSchema).min(1),
    lessons: z.array(slug),
    circuitLab: z.enum(["planned", "not-planned"]),
  })
  .superRefine((c, ctx) => {
    const expected: readonly string[] = modelParts[c.model.kind];
    const actual = c.anatomy.map((a) => a.part);
    const missing = expected.filter((p) => !actual.includes(p));
    const extra = actual.filter((p) => !expected.includes(p));
    if (missing.length || extra.length || new Set(actual).size !== actual.length) {
      ctx.addIssue({
        code: "custom",
        path: ["anatomy"],
        message: `anatomy must explain each model part once (missing: ${missing.join(", ") || "none"}; extra: ${extra.join(", ") || "none"})`,
      });
    }
    const sourceIds = c.sources.map((s) => s.id);
    if (new Set(sourceIds).size !== sourceIds.length) ctx.addIssue({ code: "custom", path: ["sources"], message: "duplicate source ids" });
    for (const p of c.properties) {
      if (p.sourceId && !sourceIds.includes(p.sourceId)) {
        ctx.addIssue({ code: "custom", path: ["properties"], message: `unknown sourceId "${p.sourceId}" for ${p.label}` });
      }
    }
  });

export type ComponentEntry = z.infer<typeof componentSchema>;
export type ComponentModel = z.infer<typeof modelSchema>;
export type AnatomyPart = z.infer<typeof anatomyPartSchema>;

export const catalogSchema = z
  .array(componentSchema)
  .min(1)
  .superRefine((entries, ctx) => {
    const slugs = entries.map((e) => e.slug);
    if (new Set(slugs).size !== slugs.length) ctx.addIssue({ code: "custom", message: "duplicate component slugs" });
  });

/** Catalog search input from the URL. Unknown categories are ignored. */
export const catalogQuerySchema = z.object({
  q: z.string().trim().max(80).catch(""),
  category: z.enum(categoryIds).optional().catch(undefined),
});

export type CatalogQuery = z.infer<typeof catalogQuerySchema>;
