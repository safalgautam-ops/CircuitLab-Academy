import { componentCategories, type CatalogQuery, type ComponentEntry } from "./component-schema";

function normalise(s: string): string {
  return s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
}

function haystack(entry: ComponentEntry): string {
  const category = componentCategories.find((c) => c.id === entry.category)?.label ?? "";
  return normalise([entry.name, entry.summary, entry.examplePart, category, ...entry.keywords].join(" "));
}

/**
 * Filters the catalog by category and free text. Every word in the query
 * must appear somewhere in the entry; name matches sort first.
 */
export function searchCatalog(entries: readonly ComponentEntry[], query: CatalogQuery): ComponentEntry[] {
  const words = normalise(query.q).split(/\s+/).filter(Boolean);
  const matches = entries.filter((e) => {
    if (query.category && e.category !== query.category) return false;
    const text = haystack(e);
    return words.every((w) => text.includes(w));
  });
  if (words.length === 0) return matches;
  const nameScore = (e: ComponentEntry) => (words.every((w) => normalise(e.name).includes(w)) ? 0 : 1);
  return matches.map((e, i) => ({ e, i })).sort((a, b) => nameScore(a.e) - nameScore(b.e) || a.i - b.i).map(({ e }) => e);
}
