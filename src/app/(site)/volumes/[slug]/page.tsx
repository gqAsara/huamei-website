import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/lib/schema/JsonLd";
import { breadcrumbList } from "@/lib/schema/breadcrumbs";
import { VOLUMES } from "@/lib/volumes";
import { Gallery } from "./Gallery";
import { referenceFor } from "./references";
import "./case.css";

type Props = { params: Promise<{ slug: string }> };
const workHref = "/#work";
const missingReference = "serenjoy";
const missingDescription = "The Serenjoy Box reference has no public image set. Explore other gift packaging structures or send your own brief.";

export function generateStaticParams() {
  return [...VOLUMES.map(({ slug }) => ({ slug })), { slug: missingReference }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === missingReference) {
    return {
      title: "Serenjoy Box | Gift packaging alternatives",
      description: missingDescription,
      robots: { index: false, follow: true },
    };
  }
  const item = referenceFor(slug);
  if (!item) notFound();
  const title = `${item.name} | Packaging reference`;
  const path = `/volumes/${slug}`;
  return {
    title,
    description: item.detail,
    alternates: { canonical: path },
    openGraph: {
      title, description: item.detail, url: path, type: "website", siteName: "Huamei Packaging",
      images: [{ url: item.cover, alt: item.views[0] }],
    },
    twitter: { card: "summary_large_image", title, description: item.detail, images: [item.cover] },
  };
}

// No local project images exist for this article reference. Label alternatives explicitly.
function GiftAlternatives() {
  const query = new URLSearchParams({
    project: "Gift packaging", industry: "lifestyle", format: "rigid", source: "article",
  });
  return (
    <main className="reference-archive archive-alternatives">
      <p className="archive-label">Reference archive</p>
      <h1>Serenjoy Box</h1>
      <p>{missingDescription}</p>
      <h2>Other gift packaging references</h2>
      <ul>
        <li><Link href="/volumes/man-made-crayon">Man Made Crayon · Book-style gift box ↗</Link></li>
        <li><Link href="/volumes/mustard-deco">Mustard Deco · Lift-off lid ↗</Link></li>
      </ul>
      <div className="archive-links">
        <a data-reference-quote className="archive-quote" href={`/#quote?${query}`}>Request a gift box quote ↗</a>
        <a href={workHref}>Explore Huamei samples →</a>
      </div>
    </main>
  );
}

export default async function ReferencePage({ params }: Props) {
  const { slug } = await params;
  if (slug === missingReference) return <GiftAlternatives />;
  const item = referenceFor(slug);
  if (!item) notFound();
  const crumbs = breadcrumbList([
    { name: "Home", path: "/" },
    { name: "Design library", path: "/volumes" },
    { name: item.name, path: `/volumes/${slug}` },
  ]);
  return (
    <main className="reference-archive">
      <JsonLd data={crumbs} />
      <div className="archive-title">
        <p className="archive-label">Reference archive <span>/</span> {item.category}</p>
        <h1>{item.name}</h1>
      </div>
      <Gallery key={item.slug} name={item.name} photos={item.photos} views={item.views} />
      <section className="archive-notes" aria-label="Packaging details">
        <p className="archive-observation">{item.detail}</p>
        <h2>For your sample</h2>
        <p>{item.check}</p>
        <dl>
          <div><dt>Suggested finish</dt><dd>{item.suggestedFinish}</dd></div>
        </dl>
        <div className="archive-links">
          <a data-reference-quote className="archive-quote" href={item.quote}>Quote a similar pack <span aria-hidden="true">↗</span></a>
          <a href={workHref}>Explore Huamei samples →</a>
        </div>
      </section>
    </main>
  );
}
