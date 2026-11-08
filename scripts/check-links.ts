/**
 * Checks that every resource linked from the curriculum and the component
 * catalog still resolves.
 * YouTube links are checked through YouTube's oEmbed endpoint, which returns
 * 200 with the real title only for videos that still exist and allow embedding.
 *
 * Usage: bun run content:check-links
 * Exits with code 1 when a link is broken.
 */
import { catalog } from "../content/components";
import { curriculum } from "../content/curriculum";
import { allLessons } from "../src/domain/learning/curriculum-validation";

type Result = { url: string; lessons: string[]; state: "ok" | "broken" | "unverified"; detail: string };

const TIMEOUT_MS = 15_000;
const CONCURRENCY = 6;
const HEADERS = { "User-Agent": "CircuitLabAcademy-LinkCheck/1.0" };

function collectLinks(): Map<string, string[]> {
  const links = new Map<string, string[]>();
  for (const lesson of allLessons(curriculum)) {
    for (const resource of lesson.resources) {
      links.set(resource.url, [...(links.get(resource.url) ?? []), lesson.slug]);
    }
  }
  for (const entry of catalog) {
    for (const source of entry.sources) {
      links.set(source.url, [...(links.get(source.url) ?? []), `components/${entry.slug}`]);
    }
  }
  return links;
}

async function checkUrl(url: string): Promise<Omit<Result, "url" | "lessons">> {
  const isYouTube = url.startsWith("https://www.youtube.com/watch");
  const target = isYouTube ? `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}` : url;
  try {
    const response = await fetch(target, { headers: HEADERS, redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (isYouTube && response.ok) {
      const body = (await response.json()) as { title?: string; author_name?: string };
      return { state: "ok", detail: `${body.title ?? "untitled"} (${body.author_name ?? "unknown channel"})` };
    }
    if (response.ok) return { state: "ok", detail: String(response.status) };
    // Sites behind bot protection refuse automated requests; that says nothing about the link.
    if ([401, 403, 429].includes(response.status) && !isYouTube) {
      return { state: "unverified", detail: `${response.status}, site refused an automated check` };
    }
    return { state: "broken", detail: String(response.status) };
  } catch (error) {
    return { state: "unverified", detail: error instanceof Error ? error.message : String(error) };
  }
}

async function main() {
  const links = [...collectLinks()];
  const results: Result[] = [];
  let next = 0;
  async function worker() {
    while (next < links.length) {
      const [url, lessons] = links[next++]!;
      results.push({ url, lessons, ...(await checkUrl(url)) });
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const byState = (state: Result["state"]) => results.filter((r) => r.state === state);
  for (const r of byState("unverified")) console.warn(`? ${r.url}\n    ${r.detail}\n    used in: ${r.lessons.join(", ")}`);
  for (const r of byState("broken")) console.error(`x ${r.url}\n    ${r.detail}\n    used in: ${r.lessons.join(", ")}`);
  console.log(`\nChecked ${results.length} links: ${byState("ok").length} ok, ${byState("broken").length} broken, ${byState("unverified").length} unverified.`);
  if (byState("broken").length > 0) process.exit(1);
}

await main();
