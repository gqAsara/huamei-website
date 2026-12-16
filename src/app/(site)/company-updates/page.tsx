import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CatalogueLink } from "@/components/CatalogueLink";
import { getCompanyUpdates } from "@/lib/company-updates";
import { formatNewsDate } from "@/lib/news";
import "./updates.css";

const url = "https://huamei.io/company-updates";
const title = "Company updates";
const description = "Factory news, team updates and a look inside Huamei’s packaging workshops.";

export const revalidate = 60;

export const metadata: Metadata = {
  title, description,
  alternates: {
    canonical: url,
    languages: { en: url, "zh-Hans": url, "x-default": url },
  },
  openGraph: { title, description, url, type: "website" },
};

export default async function CompanyUpdatesPage() {
  const updates = await getCompanyUpdates();
  return (
    <main className="company-updates">
      <nav aria-label="Breadcrumb"><CatalogueLink href="/">Home</CatalogueLink><span aria-hidden="true"> / </span>Company updates</nav>
      <h1>Company updates</h1>
      {updates.map(({ slug, date, title, summary, body, photo }) => (
        <article key={slug} id={slug}>
          <time dateTime={date}>{formatNewsDate(date)}</time>
          <div>
            <h2><a href={"#" + slug}>{title}</a></h2>
            <p>{summary}</p>
            {typeof photo?.url === "string" && photo.url.startsWith("https://cdn.sanity.io/images/") && typeof photo.alt === "string" && photo.alt.trim() && (
              <Image unoptimized src={photo.url + "?w=1400&auto=format"} alt={photo.alt} width={1400} height={900} />
            )}
            {typeof body === "string" && body && <p className="update-body">{body}</p>}
          </div>
        </article>
      ))}
      <section className="company-film">
        <CatalogueLink href="/#film" aria-label="Watch the Huamei company film">
          <Image unoptimized loading={updates.length ? "lazy" : "eager"} src="/video/huamei-film-cover.jpg" width={1280} height={720} alt="Huamei factory" />
        </CatalogueLink>
        <div>
          <span>Company film · 01:36</span>
          <h2>Inside Huamei</h2>
          <p>From the sample room to the press floor, see where Huamei develops and produces paper packaging.</p>
          <CatalogueLink className="buyer-action" href="/#film">Watch the film →</CatalogueLink>
        </div>
      </section>
      <div className="company-links">
        <CatalogueLink href="/#factory">Our factory →</CatalogueLink>
        <Link href="/news">Packaging Q&amp;A →</Link>
      </div>
    </main>
  );
}
