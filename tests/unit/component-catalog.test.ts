import { describe, expect, it } from "vitest";
import { catalog } from "../../content/components";
import { curriculum } from "../../content/curriculum";
import { catalogQuerySchema, catalogSchema, componentSchema } from "@/domain/components/component-schema";
import { modelParts } from "@/domain/components/model-parts";
import { searchCatalog } from "@/domain/components/search";
import { allLessons } from "@/domain/learning/curriculum-validation";

describe("component catalog content", () => {
  it("passes schema validation", () => {
    const result = catalogSchema.safeParse(catalog);
    if (!result.success) console.error(result.error.issues);
    expect(result.success).toBe(true);
  });

  it("explains every clickable part of every model exactly once", () => {
    for (const entry of catalog) {
      expect(entry.anatomy.map((a) => a.part).sort(), entry.slug).toEqual([...modelParts[entry.model.kind]].sort());
    }
  });

  it("links only to lessons that exist", () => {
    const slugs = new Set(allLessons(curriculum).map((l) => l.slug));
    for (const entry of catalog) {
      for (const lesson of entry.lessons) expect(slugs.has(lesson), `${entry.slug} → ${lesson}`).toBe(true);
    }
  });

  it("cites a datasheet for every datasheet value", () => {
    for (const entry of catalog) {
      for (const p of entry.properties.filter((p) => p.basis === "datasheet")) {
        const source = entry.sources.find((s) => s.id === p.sourceId);
        expect(source?.kind, `${entry.slug}: ${p.label}`).toBe("datasheet");
      }
    }
  });

  it("rejects an anatomy that does not match the model", () => {
    const resistor = catalog.find((c) => c.slug === "resistor")!;
    const broken = { ...resistor, anatomy: resistor.anatomy.slice(1) };
    expect(componentSchema.safeParse(broken).success).toBe(false);
  });

  it("rejects a sourced value without a source and an unsourced value with one", () => {
    const resistor = catalog.find((c) => c.slug === "resistor")!;
    const noSource = { ...resistor, properties: [{ label: "Power", value: "0.25 W", basis: "datasheet" }] };
    const strayId = { ...resistor, properties: [{ label: "Power", value: "Varies", basis: "varies", sourceId: "sparkfun-resistors" }] };
    const unknownId = { ...resistor, properties: [{ label: "Power", value: "0.25 W", basis: "datasheet", sourceId: "nope" }] };
    expect(componentSchema.safeParse(noSource).success).toBe(false);
    expect(componentSchema.safeParse(strayId).success).toBe(false);
    expect(componentSchema.safeParse(unknownId).success).toBe(false);
  });

  it("covers every model kind", () => {
    const used = new Set(catalog.map((c) => c.model.kind));
    expect([...used].sort()).toEqual(Object.keys(modelParts).sort());
  });
});

describe("catalog search", () => {
  const q = (input: Record<string, unknown>) => catalogQuerySchema.parse(input);

  it("returns everything for an empty query", () => {
    expect(searchCatalog(catalog, q({}))).toHaveLength(catalog.length);
  });

  it("finds parts by name, part number and keyword, ignoring case", () => {
    expect(searchCatalog(catalog, q({ q: "LED" }))[0]?.slug).toBe("led");
    expect(searchCatalog(catalog, q({ q: "ne555" })).map((c) => c.slug)).toEqual(["555-timer"]);
    expect(searchCatalog(catalog, q({ q: "firmware" })).map((c) => c.slug)).toContain("spi-flash");
  });

  it("requires every word to match", () => {
    expect(searchCatalog(catalog, q({ q: "capacitor smooth" })).map((c) => c.slug)).toEqual(["electrolytic-capacitor"]);
    expect(searchCatalog(catalog, q({ q: "capacitor zzz" }))).toEqual([]);
  });

  it("filters by category and combines with text", () => {
    const power = searchCatalog(catalog, q({ category: "power" }));
    expect(power.map((c) => c.slug).sort()).toEqual(["aa-battery", "coin-cell"]);
    expect(searchCatalog(catalog, q({ category: "power", q: "lithium" })).map((c) => c.slug)).toEqual(["coin-cell"]);
  });

  it("ignores invalid input instead of failing", () => {
    expect(q({ category: "nonsense", q: 42 })).toEqual({ q: "", category: undefined });
    expect(q({ q: "x".repeat(200) }).q).toBe("");
  });
});
