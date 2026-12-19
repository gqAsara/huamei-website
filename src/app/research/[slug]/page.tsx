import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getResearchReports, renderReport, researchAlternates, researchDate, RESEARCH_URL, SERIES } from "@/lib/research";
import { breadcrumbList } from "@/lib/schema/breadcrumbs";
import { JsonLd } from "@/lib/schema/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return getResearchReports().map(({ slug }) => ({ slug }));
}

async function getReport({ params }: Props) {
  const { slug } = await params;
  return getResearchReports().find(report => report.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, url, pdf, author, abstract, date, updated, keywords, images } = await getReport(props);
  const cover = images[0] && { url: new URL(images[0].src, url), alt: images[0].alt };
  return {
    title, description: abstract, authors: [{ name: author }], keywords,
    alternates: { ...researchAlternates(url), types: { "application/pdf": new URL(pdf, url).href } },
    openGraph: {
      type: "article", title, description: abstract, url, section: SERIES, tags: keywords,
      publishedTime: date, modifiedTime: updated ?? date, images: cover,
    },
    twitter: { card: "summary_large_image", title, description: abstract, images: cover },
  };
}

export default async function ReportPage(props: Props) {
  const { title, subtitle, number, author, type, date, updated, abstract, keywords, url, slug, pdf, tokens, images } = await getReport(props);
  const { html, sections } = renderReport(tokens);
  return (
    <>
      <JsonLd data={breadcrumbList([
        { name: "Home", path: "/" }, { name: SERIES, path: "/research" }, { name: title, path: "/research/" + slug },
      ])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", "@id": url + "#article",
        headline: title, alternativeHeadline: subtitle, url, identifier: number, abstract, description: abstract,
        mainEntityOfPage: url, articleSection: type, keywords, inLanguage: "en",
        datePublished: date, dateModified: updated ?? date, isAccessibleForFree: true,
        isPartOf: { "@type": "CollectionPage", "@id": RESEARCH_URL + "#collection", name: SERIES, url: RESEARCH_URL },
        author: { "@type": "Organization", "@id": "https://huamei.io/#org", name: author, url: "https://huamei.io/" },
        publisher: { "@id": "https://huamei.io/#org" },
        image: images.map(image => new URL(image.src, url).href),
        encoding: { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: new URL(pdf, url).href },
      }} />
      <nav className="news-crumb" aria-label="Breadcrumb">
        <Link href="/" prefetch={false}>Home</Link> / <Link href="/research">{SERIES}</Link> / {number}
      </nav>
      <article>
        <header className="research-heading">
          <div className="news-meta">
            <strong>{number}</strong> · {type} · {author} · <time dateTime={date}>{researchDate(date)}</time>
            {updated && updated !== date && <span>Updated <time dateTime={updated}>{researchDate(updated)}</time></span>}
          </div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </header>
        <div className="research-grid">
          <aside>
            <a className="research-pdf" href={pdf} type="application/pdf" download>Download PDF ↓</a>
            <nav aria-label="Report contents">
              <a href="#abstract">Abstract</a>
              {sections.map(({ id, title }) => <a key={id} href={"#" + id}>{title}</a>)}
              <a href="#citation">Suggested citation</a>
            </nav>
          </aside>
          <div className="research-text">
            <section id="abstract">
              <h2>Abstract</h2>
              <p>{abstract}</p>
              <p className="research-keywords"><strong>Keywords</strong>　{keywords.join(" · ")}</p>
            </section>
            <div className="research-body" dangerouslySetInnerHTML={{ __html: html }} />
            <section id="citation">
              <h2>Suggested citation</h2>
              <p>{author}. “{title}” <cite>{SERIES}</cite>, {number}, {researchDate(date)}. <a href={url}>{url}</a></p>
            </section>
            <div className="news-related">
              <Link href="/research">All reports</Link>
              <Link href="/news">Packaging Q&amp;A</Link>
              <a data-reference-quote href={"/#quote?" + new URLSearchParams({ source: "article", project: title.slice(0, 120) })}>Request a packaging quote</a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
