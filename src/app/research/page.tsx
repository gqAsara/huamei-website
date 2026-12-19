import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getResearchReports, researchAlternates, researchDate, RESEARCH_URL, SERIES } from "@/lib/research";
import { breadcrumbList } from "@/lib/schema/breadcrumbs";
import { JsonLd } from "@/lib/schema/JsonLd";

const description = "Original reports from Huamei Packaging on how designs become physical samples and production-ready packaging.";

export const metadata: Metadata = {
  title: { absolute: SERIES }, description, alternates: researchAlternates(RESEARCH_URL),
  openGraph: { title: SERIES, description, url: RESEARCH_URL, type: "website" },
  twitter: { card: "summary", title: SERIES, description },
};

export default function ResearchIndex() {
  const reports = getResearchReports();
  if (!reports.length) notFound();
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Home", path: "/" }, { name: SERIES, path: "/research" }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage", "@id": RESEARCH_URL + "#collection",
        name: SERIES, url: RESEARCH_URL, description, inLanguage: "en",
        publisher: { "@id": "https://huamei.io/#org" },
        mainEntity: {
          "@type": "ItemList", numberOfItems: reports.length,
          itemListElement: reports.map(({ title, url }, index) => ({
            "@type": "ListItem", position: index + 1, name: title, url,
          })),
        },
      }} />
      <nav className="news-crumb" aria-label="Breadcrumb"><Link href="/" prefetch={false}>Home</Link> / Research</nav>
      <header className="research-heading">
        <h1>{SERIES}</h1>
        <p>{description}</p>
      </header>
      <ol className="research-list">
        {reports.map(({ slug, title, number, type, date, images, abstract, pdf }, index) => (
          <li key={slug}>
            <div>
              <div className="news-meta"><strong>{number}</strong> · {type} · <time dateTime={date}>{researchDate(date)}</time></div>
              <h2><Link href={"/research/" + slug}>{title}</Link></h2>
              <p>{abstract}</p>
              <div className="news-related">
                <Link href={"/research/" + slug}>Read the report →</Link>
                <a href={pdf} type="application/pdf" download>Download PDF</a>
              </div>
            </div>
            {images[0] && <Image src={images[0].src} alt={images[0].alt} loading={index === 0 ? "eager" : "lazy"} width={720} height={720} sizes="(max-width: 740px) 92vw, 410px" />}
          </li>
        ))}
      </ol>
      <div className="news-related"><Link href="/news">Daily packaging questions</Link></div>
    </>
  );
}
