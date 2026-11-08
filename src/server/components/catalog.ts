import "server-only";
import { catalog as rawCatalog } from "../../../content/components";
import { curriculum } from "../../../content/curriculum";
import { catalogSchema, type CatalogQuery, type ComponentEntry } from "@/domain/components/component-schema";
import { searchCatalog } from "@/domain/components/search";

/**
 * The catalog is read-only reference content with no user data, so it is
 * served straight from the validated content files rather than the database.
 */
const catalog: ComponentEntry[] = catalogSchema.parse(rawCatalog);

export function listComponents(query: CatalogQuery): ComponentEntry[] {
  return searchCatalog(catalog, query);
}

export function allComponents(): ComponentEntry[] {
  return catalog;
}

export function getComponent(slug: string): ComponentEntry | null {
  return catalog.find((c) => c.slug === slug) ?? null;
}

export type LessonLink = { href: string; title: string };

/** Resolves lesson slugs to links and titles from the curriculum content. */
export function lessonLinks(slugs: string[]): LessonLink[] {
  const out: LessonLink[] = [];
  for (const slug of slugs) {
    for (const path of curriculum.paths) {
      for (const course of path.courses) {
        for (const mod of course.modules) {
          const lesson = mod.lessons.find((l) => l.slug === slug);
          if (lesson) out.push({ href: `/learn/${path.slug}/${lesson.slug}`, title: lesson.title });
        }
      }
    }
  }
  return out;
}
