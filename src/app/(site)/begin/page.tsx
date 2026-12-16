import { quoteTerms } from "@/lib/quote-terms";
import Link from "next/link";
import "./begin.css";
import { AttachmentInput, BeginForm, SubmitButton } from "./BeginForm";

export const metadata = {
  title: "Begin a project",
  description:
    "Send your packaging brief, quantities and artwork to Huamei for a project quotation.",
  alternates: { canonical: "/begin" },
};

export default function BeginPage() {
  return (
    <main className="bg-wrap">
      {/* Masthead */}
      <section className="bg-mast">
        <div>
          <div className="rn">Project inquiry</div>
          <h1>
            Share your <em>brief.</em>
          </h1>
          <p>Only your name, email and project description are required.</p>
        </div>
      </section>

      <div className="bg-body">
        {/* ============ FORM ============ */}
        <BeginForm>
          {/* Honeypot — invisible to humans, filled by bots scraping every
              input. /api/commission silently drops submissions where this
              field has any value. Do not rename without updating the route. */}
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="bg-trap"
          />

          {/* I. Who */}
          <fieldset
            className="bg-group"
            style={{ border: 0, paddingTop: 0, paddingBottom: 36, borderBottom: ".5px solid var(--rule-soft)" }}
          >
            <div className="head">
              <div className="rn">i.</div>
              <h3>Contact details</h3>
              <p>How to address the reply, and where to send it.</p>
            </div>
            <div>
              <div className="bg-row">
                <div className="bg-field">
                  <label htmlFor="f-name">Your name *</label>
                  <input id="f-name" name="name" type="text" placeholder="Your name" required />
                </div>
                <div className="bg-field">
                  <label htmlFor="f-role">Role <span className="opt">· optional</span></label>
                  <input id="f-role" name="role" type="text" placeholder="e.g. Packaging buyer" />
                </div>
              </div>
              <div className="bg-row">
                <div className="bg-field">
                  <label htmlFor="f-email">Email *</label>
                  <input id="f-email" name="email" type="email" placeholder="you@company.com" required />
                </div>
                <div className="bg-field">
                  <label htmlFor="f-brand">Brand <span className="opt">· optional</span></label>
                  <input id="f-brand" name="brand" type="text" placeholder="Company or brand" />
                </div>
              </div>
              <div className="bg-field">
                <label htmlFor="f-site">Website <span className="opt">· optional</span></label>
                <input id="f-site" name="website" type="url" placeholder="https://" />
              </div>
            </div>
          </fieldset>

          {/* II. Industry */}
          <fieldset className="bg-group">
            <div className="head">
              <div className="rn">ii.</div>
              <h3>Industry</h3>
              <p>Pick the closest. A project rarely fits only one, but this tells us who on the floor to send your brief to first.</p>
            </div>
            <div className="bg-cards" role="radiogroup">
              <label className="bg-card">
                <input type="radio" name="industry" value="cosmetic" />
                <span className="f"><span className="rn">i.</span><span className="t"><em>Cosmetic</em></span><span className="d">Skincare · make-up</span></span>
              </label>
              <label className="bg-card">
                <input type="radio" name="industry" value="spirits" />
                <span className="f"><span className="rn">ii.</span><span className="t"><em>Spirits</em></span><span className="d">Baijiu · wine · tea</span></span>
              </label>
              <label className="bg-card">
                <input type="radio" name="industry" value="seasonal" />
                <span className="f"><span className="rn">iii.</span><span className="t"><em>Seasonal</em></span><span className="d">CNY · Mid-Autumn · gifting</span></span>
              </label>
              <label className="bg-card">
                <input type="radio" name="industry" value="wellness" />
                <span className="f"><span className="rn">iv.</span><span className="t"><em>Wellness</em></span><span className="d">Botanicals · soap · supplement</span></span>
              </label>
              <label className="bg-card">
                <input type="radio" name="industry" value="other" />
                <span className="f"><span className="rn">v.</span><span className="t"><em>Other</em></span><span className="d">Tell us below</span></span>
              </label>
            </div>
          </fieldset>

          {/* III. Brief */}
          <fieldset className="bg-group">
            <div className="head">
              <div className="rn">iii.</div>
              <h3>Your product</h3>
              <p>A paragraph is enough. Tell us what it is, who it is for, and when it needs to ship.</p>
            </div>
            <div>
              <div className="bg-field">
                <label htmlFor="f-brief">What are you packing? *</label>
                <textarea
                  id="f-brief"
                  name="brief"
                  placeholder="Ex. A rigid coffret for the launch of a new EDP, cream Gmund stock, champagne foil. Velvet insert for a 100ml flacon. Launch September."
                  required
                />
                <div className="hint">Include product dimensions, delivery country and target date if known.</div>
              </div>

              <div className="bg-row">
                <div className="bg-field">
                  <label htmlFor="f-qty">Estimated quantity</label>
                  <input id="f-qty" name="qty" type="number" min={1} step={1} inputMode="numeric" placeholder="Units per design" />
                </div>
                <div className="bg-field">
                  <label>Need by</label>
                  <div className="bg-chips">
                    <label className="bg-chip"><input type="radio" name="ship" value="lt4" /><span className="f"><span className="rn">i.</span>Under 4 wks</span></label>
                    <label className="bg-chip"><input type="radio" name="ship" value="4-8" /><span className="f"><span className="rn">ii.</span>4 – 8 wks</span></label>
                    <label className="bg-chip"><input type="radio" name="ship" value="8+" /><span className="f"><span className="rn">iii.</span>8 wks +</span></label>
                    <label className="bg-chip"><input type="radio" name="ship" value="exploratory" /><span className="f"><span className="rn">iv.</span>Exploratory</span></label>
                  </div>
                </div>
              </div>
            </div>
          </fieldset>

          {/* IV. Specification */}
          <fieldset className="bg-group">
            <div className="head">
              <div className="rn">iv.</div>
              <h3>Box and finish</h3>
              <p>Rough is fine. We will firm these up on a call — nothing here is binding.</p>
            </div>
            <div>
              <div className="bg-field">
                <label>Structure <span className="opt">· optional</span></label>
                <div className="bg-chips">
                  <label className="bg-chip"><input type="checkbox" name="structure" value="rigid" /><span className="f">Rigid</span></label>
                  <label className="bg-chip"><input type="checkbox" name="structure" value="folding" /><span className="f">Folding</span></label>
                  <label className="bg-chip"><input type="checkbox" name="structure" value="drawer" /><span className="f">Drawer</span></label>
                  <label className="bg-chip"><input type="checkbox" name="structure" value="slipcase" /><span className="f">Slipcase</span></label>
                  <label className="bg-chip"><input type="checkbox" name="structure" value="book" /><span className="f">Book-style</span></label>
                  <label className="bg-chip"><input type="checkbox" name="structure" value="magnetic" /><span className="f">Magnetic</span></label>
                  <label className="bg-chip"><input type="checkbox" name="structure" value="cloth" /><span className="f">Cloth-bound</span></label>
                  <label className="bg-chip"><input type="checkbox" name="structure" value="not-sure" /><span className="f">Not sure</span></label>
                </div>
              </div>
              <div className="bg-field">
                <label>Finishing you are considering <span className="opt">· optional</span></label>
                <div className="bg-chips">
                  <label className="bg-chip"><input type="checkbox" name="finishing" value="hot-foil" /><span className="f">Hot-foil</span></label>
                  <label className="bg-chip"><input type="checkbox" name="finishing" value="emboss" /><span className="f">Emboss / deboss</span></label>
                  <label className="bg-chip"><input type="checkbox" name="finishing" value="soft-touch" /><span className="f">Soft-touch</span></label>
                  <label className="bg-chip"><input type="checkbox" name="finishing" value="uv" /><span className="f">Spot UV</span></label>
                  <label className="bg-chip"><input type="checkbox" name="finishing" value="screen" /><span className="f">Screen print</span></label>
                  <label className="bg-chip"><input type="checkbox" name="finishing" value="ribbon" /><span className="f">Ribbon / tassel</span></label>
                  <label className="bg-chip"><input type="checkbox" name="finishing" value="velvet" /><span className="f">Velvet insert</span></label>
                  <label className="bg-chip"><input type="checkbox" name="finishing" value="not-sure" /><span className="f">Not sure</span></label>
                </div>
              </div>
            </div>
          </fieldset>

          {/* V. Attachments */}
          <fieldset id="samples" className="bg-group" style={{ borderBottom: 0 }}>
            <div className="head">
              <div className="rn">v.</div>
              <h3>Artwork and references</h3>
              <p>Design files, dielines, similar boxes for reference, ideas. Up to five files, 3 MiB total. For larger files, add a download link in the notes.</p>
            </div>
            <div>
              <AttachmentInput />

              <div className="bg-field" style={{ marginTop: 22 }}>
                <label htmlFor="f-notes">Caveats or context <span className="opt">· optional</span></label>
                <textarea
                  id="f-notes"
                  name="notes"
                  rows={4}
                  placeholder="Ex. We are presenting to retail buyers in June; we prefer not to send print-ready artwork until after contract."
                />
              </div>
            </div>
          </fieldset>

          {/* Submit */}
          <div className="bg-submit">
            <label className="agree">
              <input type="checkbox" name="agree" defaultChecked />
              <span>
                Huamei may hold my enquiry on file for twelve months. We will not share
                details with third parties.{" "}
                <Link href="/privacy" style={{ borderBottom: ".5px solid var(--rule)" }}>
                  Privacy
                </Link>
                .
              </span>
            </label>
            <div className="actions">
              <SubmitButton />
            </div>
          </div>
        </BeginForm>

        {/* ============ ASIDE ============ */}
        <aside className="bg-aside">
          <div className="card">
            <h5>What to expect <span className="rn">i.</span></h5>
            <div className="t">
              A project review by email.
            </div>
            <p>
              Our team will check the details and clarify any open questions before quoting.
            </p>
          </div>

          <div className="card">
            <h5>Quotation details <span className="rn">ii.</span></h5>
            <dl>
              {quoteTerms.map(({ label, value }) => (
                <div key={label} className="r"><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>

          <div className="card">
            <h5>Or write <em>directly</em> <span className="rn">iii.</span></h5>
            <div className="direct">
              <a href="mailto:jackychan@huamei.io">jackychan@huamei.io</a>
              <span className="sub">Project enquiries</span>
            </div>
            <div className="direct" style={{ marginTop: 6 }}>
              <a href="tel:+13108966923">+1 310 896 6923</a>
              <span className="sub">Office</span>
            </div>
          </div>
        </aside>
      </div>

      {/* What happens next */}
      <section className="bg-next">
        <h3>
          What happens <em>next.</em>
        </h3>
        <div className="steps">
          <div className="s">
            <span className="n">i.</span>
            <span className="d">Brief</span>
            <span className="h"><em>Read</em> &amp; reply</span>
            <p>Confirm the product, dimensions, quantity and delivery destination.</p>
          </div>
          <div className="s">
            <span className="n">ii.</span>
            <span className="d">Review</span>
            <span className="h">Agree on a spec</span>
            <p>Check structure, finishing options and pricing.</p>
          </div>
          <div className="s">
            <span className="n">iii.</span>
            <span className="d">Sampling</span>
            <span className="h">Review a sample</span>
            <p>Choose a plain or printed sample and confirm charges before dispatch.</p>
          </div>
          <div className="s">
            <span className="n">iv.</span>
            <span className="d">Production</span>
            <span className="h">Approve the run</span>
            <p>Approve artwork and samples, then agree on production and shipping dates.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
