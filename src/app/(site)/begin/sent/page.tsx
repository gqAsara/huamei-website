import { CatalogueLink } from "@/components/CatalogueLink";
import Link from "next/link";
import "./sent.css";

export const metadata = {
  title: "Brief received",
  description:
    "Your packaging brief has reached Huamei.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/begin/sent" },
};

export default function SentPage() {
  return (
    <main className="sent-wrap">
      <section className="sent-mast">
        <div className="rn">vi. &middot; Received</div>
        <h1>
          Your brief is in our <em>keeping.</em>
        </h1>
        <div className="cn">收 妥</div>
      </section>

      <section className="sent-body">
        <div className="sent-rule" aria-hidden="true">
          <span /> <em>vi.</em> <span />
        </div>

        <p className="lede">
          Our team will review your project and respond by email.
        </p>

        <p className="prose">
          If something urgent surfaces in the meantime, write to{" "}
          <a href="mailto:jackychan@huamei.io">jackychan@huamei.io</a> with your project details.
        </p>

        <ol className="sent-steps">
          <li>
            <span className="n">i.</span>
            <span className="k">Read.</span>
            <span className="v">
              We circulate your brief to the relevant atelier — rigid, magnetic,
              folding.
            </span>
          </li>
          <li>
            <span className="n">ii.</span>
            <span className="k">Reply.</span>
            <span className="v">
              You receive a written response with first observations, questions,
              and a proposed next step.
            </span>
          </li>
          <li>
            <span className="n">iii.</span>
            <span className="k">Refine.</span>
            <span className="v">
              If we are a fit, we move to dielines, materials, and a first round
              of corrections.
            </span>
          </li>
        </ol>

        <div className="sent-mark" aria-hidden="true">
          <span className="rule" />
          <span className="char">藝</span>
          <span className="rule" />
        </div>

        <div className="sent-links">
          <CatalogueLink href="/#work">See our work</CatalogueLink>
          <span className="sep">&middot;</span>
          <CatalogueLink href="/#packaging">Browse the catalogue</CatalogueLink>
          <span className="sep">&middot;</span>
          <Link href="/">Return home</Link>
        </div>

        <div className="sent-sig">
          — <em>Huamei Studio</em>, 華美 &middot; Songjiang &middot; Henan
          &middot; Zhejiang &middot; Sichuan &middot; Guizhou
        </div>
      </section>
    </main>
  );
}
