import Image from "next/image";
import debossPhoto from "../../public/catalogue/collection/navy-4.webp";
import { CatalogueLink } from "@/components/CatalogueLink";
import { quoteForPage } from "@/lib/catalogue-quote";
import { quoteTerms } from "@/lib/quote-terms";
import Link from "next/link";
import type { Topic } from "@/lib/topics";
import "./topic.css";

function renderProse(line: string) {
  // Split on {em}...{/em} to render italics in CMS-friendly text.
  const parts = line.split(/(\{em\}.*?\{\/em\})/g);
  return parts.map((part, i) => {
    const m = part.match(/^\{em\}(.*?)\{\/em\}$/);
    if (m) return <em key={i}>{m[1]}</em>;
    return <span key={i}>{part}</span>;
  });
}

// Only use studies with visible evidence of the material, format or finish.
const work: Record<string, [string, number, string]> = {
  "hot-foil": ["nocturne", 3, "Metallic linework on a fragrance sleeve"],
  deboss: ["navy", 4, "Debossed pen barrel on textured navy paper below a gold panel"],
  offset: ["botanical", 3, "Botanical illustration on a serum carton"],
  wraps: ["amber", 3, "Wrapped corner on a fragrance box"],
  rigid: ["tide", 0, "Lift-off perfume box with a fitted insert"],
  drawer: ["olive", 0, "Sliding jewellery trays with ribbon pulls"],
  inserts: ["cell", 0, "Honeycomb insert for a pair of bottles"],
  shoppers: ["ribbon", 0, "Kraft retail bags with ribbon handles"],
  folding: ["botanical", 0, "Folded carton with printed inner panels"],
  cosmetic: ["clay", 0, "Skincare set in a drawer box"],
  spirits: ["cradle", 0, "Folded bottle carrier"],
  seasonal: ["winter", 0, "Gift set with numbered drawers"],
};

export function TopicTemplate({ topic }: { topic: Topic }) {
  const study = Object.hasOwn(work, topic.slug) ? work[topic.slug] : null;
  const quoteUrl = quoteForPage("/" + topic.category + "/" + topic.slug);
  const filters = new URLSearchParams(quoteUrl.split("?")[1]);
  filters.delete("source");
  filters.delete("finish");
  filters.delete("structure");
  filters.set("type", "boxes");
  return (
    <main className="tp-wrap">
      {/* Masthead */}
      <section className={study ? "tp-mast tp-feature" : "tp-mast"}>
        <div>
          <div className="crumbs">
            <a href={topic.category === "industry" ? "/#industries" : topic.parentLabel === "By Surface" ? "/#finishes" : "/#packaging"}>
              {topic.category === "industry" ? "Industries" : topic.parentLabel === "By Surface" ? "Materials & finishes" : "Packaging"}
            </a>
            <span className="sep">/</span>
            {topic.title.replace(/\.$/, "")}
            {topic.italic ? topic.italic.replace(/\.$/, "") : ""}
          </div>
          <h1>
            {topic.title}
            {topic.italic ? <em>{topic.italic}</em> : null}
          </h1>
          <p className="lede">{topic.lede}</p>
          <div className="meta">
            {topic.meta.map((item) => <span key={item}>{item}</span>)}
          </div>
          <a className="buyer-action" href={quoteUrl}>Request a quote ↗</a>
        </div>
        {study && (
          <CatalogueLink className="tp-study" href={`/#work/${study[0]}`}>
            <Image unoptimized src={topic.slug === "deboss" ? debossPhoto : `/catalogue/collection/${study[0]}-${study[1]}.webp`} alt={study[2]} width={1254} height={1254} loading="eager" />
            <span>View packaging details ↗</span>
          </CatalogueLink>
        )}
      </section>

      {/* I. Prose */}
      <div className="tp-sec-head">
        <h2><em>What</em> it is.</h2>
      </div>
      <section className="tp-prose">
        <div className="tp-prose-body">
          {topic.prose.map((p, i) => (
            <p key={i}>{renderProse(p)}</p>
          ))}
        </div>
        <aside className="tp-prose-aside">
          <div className="tp-prose-pull">&ldquo;{topic.pullQuote}&rdquo;</div>
        </aside>
      </section>

      <div className="tp-sec-head">
        <h2>Packaging <em>references.</em></h2>
      </div>
      <section className="tp-readmore">
        <CatalogueLink className="tp-readmore-row" href="/#work">
          <span className="tp-readmore-title">Our work</span>
          <span className="tp-readmore-desc">Explore Huamei packaging and sample details.</span>
          <span className="tp-readmore-arr" aria-hidden="true">→</span>
        </CatalogueLink>
        <a className="tp-readmore-row" href={`/#cases?${filters}`}>
          <span className="tp-readmore-title">Design references</span>
          <span className="tp-readmore-desc">Choose a reference to include in your quotation request.</span>
          <span className="tp-readmore-arr" aria-hidden="true">→</span>
        </a>
      </section>

      {/* V. Specs */}
      <div className="tp-sec-head">
        <h2>{topic.specs.length ? "Specifications and quotation" : "Quotation details"}</h2>
      </div>
      <dl className="tp-specs">
        {[...topic.specs, ...quoteTerms].map((s) => (
          <div className="row" key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>

      {/* VI. Buyer FAQ — added 2026-05-11 as commercial-intent layering.
          Plain on-page Q&A, NOT FAQPage schema (per SEO_CONTEXT.md: Google
          restricted FAQPage rich results to gov/health domains in 2023). */}
      {topic.buyerFaq?.length ? (
        <>
          <div className="tp-sec-head">
            <h2>What <em>buyers ask</em> first.</h2>
            <span className="stamp">Huamei &middot; FAQ</span>
          </div>
          <section className="tp-faq">
            {topic.buyerFaq.map((f, i) => (
              <div className="tp-faq-row" key={i}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        </>
      ) : null}

      {/* VI-b. Related blog posts (cluster + pillar links). Wires the
          hub-and-spoke architecture: this commercial page → investigative
          long-form content. */}
      {topic.relatedBlogs?.length ? (
        <>
          <div className="tp-sec-head">
            <h2>Read <em>further.</em></h2>
            <span className="stamp">Notes from the press floor</span>
          </div>
          <section className="tp-readmore">
            {topic.relatedBlogs.map((b) => (
              <Link key={b.slug} className="tp-readmore-row" href={`/blogs/${b.slug}`}>
                <span className="tp-readmore-title">{b.title}</span>
                {b.description ? <span className="tp-readmore-desc">{b.description}</span> : null}
                <span className="tp-readmore-arr">→</span>
              </Link>
            ))}
          </section>
        </>
      ) : null}

      {/* VII. CTA */}
      <section className="tp-cta">
        <div className="kicker">{topic.ctaKicker}</div>
        <h3>{topic.ctaTitle}</h3>
        <p>{topic.ctaDesc}</p>
        <div className="actions">
          <a className="buyer-action" href={quoteUrl}>
            Request a quote ↗
          </a>
          <a className="alt" href="mailto:jackychan@huamei.io">jackychan@huamei.io</a>
        </div>
      </section>
    </main>
  );
}
