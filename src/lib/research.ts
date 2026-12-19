import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked, type Token, type Tokens } from "marked";
import { z } from "zod";

export const RESEARCH_URL = "https://huamei.io/research";
export const SERIES = "Huamei Packaging Research";
const directory = join(process.cwd(), "content", "research");
const text = z.string().trim().min(1);
const report = z.object({
  number: z.string().regex(/^HPR-\d{3,}$/),
  title: text, subtitle: text.optional(), type: text, author: text,
  date: z.iso.date(), updated: z.iso.date().optional(),
  abstract: text, keywords: z.array(text).min(1),
  pdf: z.string().regex(/^\/research-media\/[\w/-]+\.pdf$/),
});

export function researchDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

export function researchAlternates(canonical: string) {
  // Use the English edition as the fallback until the locale migration.
  return { canonical, languages: { en: canonical, "zh-Hans": canonical, "x-default": canonical } };
}

// Only reviewed copy belongs in this public repository. Private drafts stay outside it.
export function getResearchReports(now = new Date()) {
  if (!existsSync(directory)) return [];
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(now);
  return readdirSync(directory).filter(name => /^[a-z0-9-]+\.md$/.test(name)).flatMap(name => {
    const { data, content } = matter(readFileSync(join(directory, name), "utf8"));
    if (data.status !== "published") return [];
    const fields = report.parse(data);
    if (fields.date > today || (fields.updated && fields.updated > today)) return [];
    const slug = name.slice(0, -3);
    const tokens = marked.lexer(content).filter(token => token.type !== "space");
    const images: { src: string; alt: string }[] = [];
    marked.walkTokens(tokens, token => {
      if (token.type === "html" || (token.type === "link" && !/^(https:\/\/|\/(?!\/)|#)/.test(token.href))) {
        throw new Error(`Unsupported markup in ${name}`);
      }
      if (token.type === "image") {
        if (!/^\/(catalogue\/collection|research-media)\/[\w/-]+\.(webp|jpg|png|svg)$/.test(token.href) || !token.text) {
          throw new Error(`Expected a local image with alt text in ${name}`);
        }
        images.push({ src: token.href, alt: token.text });
      }
    });
    return [{ ...fields, slug, url: RESEARCH_URL + "/" + slug, tokens, images }];
  }).sort((a, b) => b.date.localeCompare(a.date) || b.number.localeCompare(a.number));
}

export type Report = ReturnType<typeof getResearchReports>[number];

function isPhoto(token?: Token) {
  return token?.type === "paragraph" && token.tokens?.length === 1 && token.tokens[0].type === "image";
}

export function renderReport(tokens: Token[]) {
  const sections: { id: string; title: string }[] = [];
  const renderer = new marked.Renderer();
  const ids = new Set(["abstract", "citation"]);
  renderer.heading = function (heading) {
    const { text, depth } = heading;
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (!id || ids.has(id) || depth < 2) throw new Error(`Invalid research heading: ${text}`);
    ids.add(id);
    if (depth === 2) sections.push({ id, title: text });
    return `<h${depth} id="${id}">${this.parser.parseInline(heading.tokens)}</h${depth}>`;
  };
  const table = renderer.table.bind(renderer);
  renderer.table = token => `<div class="research-table" tabindex="0">${table(token)}</div>`;
  const image = renderer.image.bind(renderer);
  renderer.image = token => image(token).replace("<img ", '<img loading="lazy" decoding="async" ');

  // Consecutive standalone images share the following caption paragraph.
  let html = "";
  for (let i = 0; i < tokens.length; i++) {
    if (!isPhoto(tokens[i])) {
      html += marked.parser([tokens[i]], { renderer });
      continue;
    }
    const start = i;
    while (isPhoto(tokens[i])) i++;
    const caption = tokens[i] as Tokens.Paragraph;
    if (caption?.type !== "paragraph") throw new Error("Research image is missing its caption");
    const photos = marked.parser(tokens.slice(start, i), { renderer });
    html += `<figure><div>${photos}</div><figcaption>${marked.Parser.parseInline(caption.tokens)}</figcaption></figure>`;
  }
  return { html, sections };
}
