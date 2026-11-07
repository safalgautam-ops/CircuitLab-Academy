/** Stable, URL-safe anchor id for an in-lesson heading. */
export function headingId(text: string): string {
  return `section-${text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}
