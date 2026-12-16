import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const NEWS_URL = "https://huamei.io/news";
const directory = join(process.cwd(), "content", "news");
const isoDay = /^\d{4}-\d{2}-\d{2}$/;
const summaryFields = "date, publishedAt, title, summary";
const imageFields = "url, alt, credit, sourceUrl, license, licenseUrl";
const issueFields = summaryFields + ", study{title,method,columns,rows[]{cells},findings,limitations}, items[]{title, summary, buyerNote, sourceName, sourceUrl, sourceDate, kind, image{" + imageFields + "}}";
const archiveFields = summaryFields + ', "hasStudy": defined(study.method), "cover": items[defined(image.url)][0].image{' + imageFields + "}";

export type NewsImage = {
  url: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  license: string;
  licenseUrl?: string;
};

// These photo licences permit editorial display without a public credit.
const uncreditedLicenses = new Set([
  "cc0", "cc0 1.0", "public domain", "unsplash license", "pexels license",
  "burst license", "shopify burst license", "pixabay content license",
]);

export function displayablePhoto(image?: NewsImage | null): Pick<NewsImage, "url" | "alt"> | undefined {
  if (!image || typeof image.url !== "string" ||
      !/^\/news-media\/[a-z0-9_-]+(?:\.[a-z0-9_-]+)*\.(?:jpe?g|webp|png)$/i.test(image.url) ||
      typeof image.alt !== "string" || !image.alt.trim() ||
      typeof image.credit !== "string" || !image.credit.trim() ||
      typeof image.license !== "string" ||
      !URL.canParse(image.sourceUrl) || new URL(image.sourceUrl).protocol !== "https:") return undefined;
  if (image.license === "Huamei supplied") {
    if (image.credit !== "Huamei Packaging" || image.sourceUrl !== `https://huamei.io${image.url}`) return undefined;
  } else if (!uncreditedLicenses.has(image.license.trim().toLowerCase())) return undefined;
  return { url: image.url, alt: image.alt };
}

export type NewsItem = {
  title: string;
  summary: string;
  buyerNote: string;
  sourceName: string;
  sourceUrl: string;
  sourceDate: string;
  kind?: "question" | "news" | "reference";
  image?: NewsImage | null;
};

const referenceLabels = {
  blogs: "Read the buyer guide",
  craft: "Explore the packaging structure",
  house: "See how Huamei works",
  industry: "Explore packaging for this industry",
  work: "See the packaging example",
};

export function buyerReference(item: NewsItem | null) {
  if (item?.image?.license !== "Huamei supplied" || !displayablePhoto(item.image)) return null;
  const match = /^https:\/\/huamei\.io\/(blogs|craft|house|industry|work)\/([a-z0-9-]+)$/.exec(item.sourceUrl);
  if (match) {
    const section = match[1] as keyof typeof referenceLabels;
    return { href: `/${section}/${match[2]}`, label: referenceLabels[section] };
  }
  if (item.sourceUrl === "https://iccwbo.org/business-solutions/incoterms-rules/") {
    return { href: "/blogs/how-to-read-rigid-box-quotation-china", label: "Compare rigid box quotes" };
  }
  if (item.sourceUrl === "https://connect.fsc.org/document-centre/documents/retrieve/5a03a90b-3407-4d70-9ce9-d7b27d07e746#page=39") {
    return { href: "/blogs/fsc-certified-rigid-box-supplier", label: "Check a supplier’s FSC documentation" };
  }
  return null;
}

export type NewsSummary = {
  date: string;
  publishedAt?: string | null;
  title: string;
  summary: string;
  cover?: NewsImage | null;
  hasStudy?: boolean;
};

export type PackagingStudy = {
  title: string;
  method: string;
  columns: string[];
  rows: { cells: string[] }[];
  findings: string[];
  limitations: string;
};

export type NewsIssue = NewsSummary & { items: NewsItem[]; study?: PackagingStudy | null };

function validStudy(study: PackagingStudy): boolean {
  const text = (value: unknown) => typeof value === "string" && value.trim().length > 0;
  return !!study && [study.title, study.method, study.limitations].every(text) &&
    Array.isArray(study.findings) && study.findings.length > 0 && study.findings.every(text) &&
    Array.isArray(study.columns) && study.columns.length >= 2 && study.columns.every(text) &&
    Array.isArray(study.rows) && study.rows.length > 0 && study.rows.every((row) =>
      row && Array.isArray(row.cells) && row.cells.length === study.columns.length && row.cells.every(text));
}

const shanghaiDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
});
const displayDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC", year: "numeric", month: "long", day: "numeric",
});

export function formatNewsDate(date: string): string {
  return displayDate.format(new Date(date + "T12:00:00Z"));
}

function validDay(value: string): boolean {
  if (!isoDay.test(value)) return false;
  const timestamp = Date.parse(value + "T00:00:00Z");
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value;
}

export function isPublic(summary: NewsSummary, now: Date): boolean {
  if (!summary || !validDay(summary.date) || summary.date > shanghaiDate.format(now) ||
      typeof summary.title !== "string" || !summary.title.trim() ||
      typeof summary.summary !== "string" || !summary.summary.trim()) return false;
  if (summary.publishedAt == null) return true;
  const timestamp = Date.parse(summary.publishedAt);
  return Number.isFinite(timestamp) && /T.*(?:Z|[+-]\d{2}:\d{2})$/.test(summary.publishedAt) &&
    shanghaiDate.format(new Date(timestamp)) === summary.date && timestamp <= now.getTime();
}

function validItem(item: NewsItem, date: string): boolean {
  return item && [item.title, item.summary, item.buyerNote, item.sourceName].every(
    (text) => typeof text === "string" && text.trim().length > 0,
  ) && validDay(item.sourceDate) && item.sourceDate <= date &&
    URL.canParse(item.sourceUrl) && new URL(item.sourceUrl).protocol === "https:" &&
    (!item.kind || item.kind === "question" || item.kind === "news" || item.kind === "reference");
}

function validIssue(issue: NewsIssue, date: string, now: Date): boolean {
  return isPublic(issue, now) && issue.date === date && Array.isArray(issue.items) &&
    issue.items.length > 0 && issue.items.every((item) => validItem(item, date)) &&
    (!issue.study || validStudy(issue.study));
}

function localIssue(date: string, now: Date): NewsIssue | null {
  const file = join(directory, date + ".json");
  if (!existsSync(file)) return null;
  const issue = JSON.parse(readFileSync(file, "utf8")) as NewsIssue;
  return validIssue(issue, date, now) ? issue : null;
}

export function localNewsDates(): string[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory).filter((file) => /^\d{4}-\d{2}-\d{2}\.json$/.test(file))
    .map((file) => file.slice(0, 10));
}

export async function querySanity<T>(query: string, params: Record<string, string>, tag = "packaging-news"): Promise<T | null> {
  const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  if (!project) return null;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const version = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";
  if (!/^[a-z0-9-]+$/.test(project) || !/^[a-z0-9_-]+$/.test(dataset) || !isoDay.test(version)) {
    console.warn(`[${tag}] Invalid public CMS configuration; serving local content.`);
    return null;
  }
  const url = new URL(`https://${project}.api.sanity.io/v${version}/data/query/${dataset}`);
  url.searchParams.set("query", query);
  url.searchParams.set("perspective", "published");
  url.searchParams.set("returnQuery", "false");
  for (const [key, value] of Object.entries(params)) url.searchParams.set("$" + key, JSON.stringify(value));
  // Only repeat a failed public GET. Each attempt needs its own timeout signal.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(4500), next: { revalidate: 60, tags: [tag] } });
      if (attempt === 0 && response.status >= 500) {
        await response.body?.cancel();
        continue;
      }
      if (!response.ok) throw new Error("HTTP " + response.status);
      const payload = await response.json() as { result?: T };
      return payload.result ?? null;
    } catch (error) {
      const transient = error instanceof TypeError ||
        (error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError"));
      if (attempt === 0 && transient) continue;
      console.warn(`[${tag}] Public CMS read unavailable; serving local content.`, error instanceof Error ? error.name + ": " + error.message : "Read failed");
      break;
    }
  }
  return null;
}

export async function getNewsIssue(date: string, now = new Date()): Promise<NewsIssue | null> {
  if (!validDay(date) || date > shanghaiDate.format(now)) return null;
  const issue = await querySanity<NewsIssue>(
    `*[_type == "packagingNewsEdition" && _id == $id && date == $day][0]{${issueFields}}`,
    { id: "packagingNews-" + date, day: date },
  );
  return issue && validIssue(issue, date, now) ? issue : localIssue(date, now);
}

export async function getNewsIssues(limit = Infinity, now = new Date()): Promise<NewsSummary[]> {
  const entries = new Map<string, NewsSummary>();
  for (const date of localNewsDates()) {
    const issue = localIssue(date, now);
    if (issue) entries.set(date, { ...issue, hasStudy: !!issue.study, cover: issue.items.find((item) => displayablePhoto(item.image))?.image });
  }
  const size = Math.min(100, limit);
  // Public document IDs have no dots. Each day has one stable ID; drafts and
  // scheduled versions cannot enter this archive. Lists fetch only summaries.
  const filter = '_type == "packagingNewsEdition" && _id == "packagingNews-" + date && date <= $through';
  let publicRows = 0;
  for (let offset = 0; size > 0; offset += size) {
    const rows = await querySanity<NewsSummary[]>(
      `*[${filter}] | order(date desc)[${offset}...${offset + size}]{${archiveFields}}`,
      { through: shanghaiDate.format(now) },
    );
    if (!Array.isArray(rows)) break;
    for (const row of rows) {
      if (!isPublic(row, now)) continue;
      entries.set(row.date, row);
      publicRows++;
    }
    if (rows.length < size || publicRows >= limit) break;
  }
  return [...entries.values()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}
