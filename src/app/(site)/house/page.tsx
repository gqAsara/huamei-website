import { CatalogueLink } from "@/components/CatalogueLink";
import Link from "next/link";
import { LiveChatButton } from "@/components/LiveChat";
import { getLiveChatConfig } from "@/lib/live-chat";
import { JsonLd } from "@/lib/schema/JsonLd";
import { breadcrumbList } from "@/lib/schema/breadcrumbs";
import "./house.css";

export const metadata = {
  title: "The House — four factories across China since 1992",
  description:
    "Press floors across Henan, Zhejiang, Sichuan and Guizhou, since 1992. 22,000 m², 3,000+ craftspeople. Founded by Sonia Sun.",
  alternates: { canonical: "/house" },
};

export default function HousePage() {
  const liveChatEnabled = Boolean(getLiveChatConfig());
  return (
    <main className="hs-wrap">
      <JsonLd
        data={breadcrumbList([
          { name: "Home", path: "/" },
          { name: "The House", path: "/house" },
        ])}
      />
      {/* I. Index — links to /house/philosophy, /house/factory, /house/certifications */}
      <nav className="hs-index" aria-label="Inside the House">
        <Link href="/house/philosophy">
          <span className="k">i. &middot; 理念</span>
          <h3>
            Our <em>philosophy.</em>
          </h3>
          <p className="lede">
            A letter from Sonia, and the threshold — why we believe a box is a
            brand&rsquo;s first physical handshake.
          </p>
          <span className="arrow">Read →</span>
        </Link>
        <Link href="/house/factory">
          <span className="k">ii. &middot; 廠房</span>
          <h3>
            The <em>factory &amp; floor.</em>
          </h3>
          <p className="lede">
            22,000 m² across Henan, Zhejiang, Sichuan and Guizhou — foil, emboss,
            lamination, finishing, all under one roof.
          </p>
          <span className="arrow">Visit →</span>
        </Link>
        <Link href="/house/certifications">
          <span className="k">iii. &middot; 證書</span>
          <h3>
            <em>Certifications.</em>
          </h3>
          <p className="lede">
            FSC, ISO 9001, 14001, 45001 and CE — the audited standards behind every
            Huamei project, on file and current.
          </p>
          <span className="arrow">View →</span>
        </Link>
        <Link href="/house/standards">
          <span className="k">iii½. &middot; 標準</span>
          <h3>
            International <em>standards.</em>
          </h3>
          <p className="lede">
            Over 80% solar, transit-grade testing at +50 °C / -30 °C, and BSCI, CE,
            EQS, FSC, SGS, ISO 9001 / 14001 / 45001 on file — the international
            supply-chain posture.
          </p>
          <span className="arrow">Read →</span>
        </Link>
        <Link href="/house/people">
          <span className="k">iv. &middot; 人才</span>
          <h3>
            The <em>people.</em>
          </h3>
          <p className="lede">
            More than 3,000 craftspeople across four floors — most have been here
            longer than ten years, many longer than twenty.
          </p>
          <span className="arrow">Meet →</span>
        </Link>
        <Link href="/house/about">
          <span className="k">v. &middot; 簡介</span>
          <h3>
            <em>About</em> Huamei.
          </h3>
          <p className="lede">
            Huamei Packaging &amp; Print Co., Ltd. (華美彩印) — founding facts,
            factory locations, and how this house differs from companies with
            similar names.
          </p>
          <span className="arrow">Read →</span>
        </Link>
      </nav>

      {/* V. Contact */}
      <div className="hs-section-head" id="contact">
        <h3>
          <em>Contact.</em>
        </h3>
        <span className="stamp">Let&rsquo;s talk</span>
      </div>
      {liveChatEnabled && (
        <section className="hs-live-chat" aria-labelledby="contact-chat-title">
          <div>
            <div className="k">A conversation starts here</div>
            <h2 id="contact-chat-title">Talk through your <em>next project.</em></h2>
            <p>
              Ask about materials, samples or your packaging idea, right here on
              the website. When our team is online, we can chat in real time.
            </p>
          </div>
          <div className="hs-live-chat-actions">
            <LiveChatButton />
            <span>If we&rsquo;re away, leave a message and we&rsquo;ll follow up.</span>
          </div>
        </section>
      )}
      <section className="hs-contact">
        <div className="tile">
          <div className="k">Founder &amp; projects</div>
          <div className="v"><a href="mailto:jackychan@huamei.io">jackychan@huamei.io</a></div>
          <div className="sub">Project enquiries</div>
        </div>
        <div className="tile">
          <div className="k">Office</div>
          <div className="v">+1 310 896 6923</div>
          <div className="sub">Telephone</div>
        </div>
        <div className="tile">
          <div className="k">Showrooms</div>
          <div className="v">Henan · Zhejiang · Sichuan · Guizhou</div>
          <div className="sub">By appointment &middot; samples on the table</div>
        </div>
        <div className="tile cta">
          <div className="k">Or simply</div>
          <div className="v">
            <CatalogueLink href="/#quote?source=house">Request a quote →</CatalogueLink>
          </div>
          <div className="sub">Include quantity and target date</div>
        </div>
      </section>
    </main>
  );
}
