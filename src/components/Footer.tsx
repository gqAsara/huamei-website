import { CatalogueLink } from "@/components/CatalogueLink";
import Image from "next/image";
import { LiveChatButton } from "./LiveChat";

const sections = [
  ["Packaging", [
    ["Rigid boxes", "/craft/rigid"], ["Magnetic boxes", "/craft/magnetic"],
    ["Drawer boxes", "/craft/drawer"], ["Folding cartons", "/craft/folding"],
    ["Paper bags", "/craft/shoppers"], ["Custom inserts", "/craft/inserts"],
  ]],
  ["Explore", [
    ["Our work", "/#work"], ["Materials & finishes", "/#finishes"], ["Factory & equipment", "/house/factory"],
    ["Quality standards", "/house/standards"], ["Certifications", "/house/certifications"],
  ]],
  ["News & Q&A", [
    ["Packaging Q&A", "/news"], ["Company updates", "/company-updates"],
    ["Packaging Research", "/research"], ["Packaging guides", "/blogs"],
  ]],
  ["Work with us", [
    ["How to order", "/#ordering"], ["Request a quote", "/#quote"],
    ["Detailed project brief", "/begin"], ["Box specifications", "/order"],
    ["Contact", "/house#contact"], ["Client portal", "/portal"],
  ]],
] as const;

export function Footer() {
  return (
    <footer className="buyer-footer">
      <div className="buyer-columns">
        <div className="buyer-contact">
          <CatalogueLink className="buyer-logo" href="/" aria-label="Huamei Packaging home">
            <Image unoptimized src="/catalogue/assets/huamei-logo-dark.png" alt="Huamei" width={146} height={35} />
          </CatalogueLink>
          <p>Paper packaging manufacturer<br />Established in 1992</p>
          <a href="mailto:jackychan@huamei.io">jackychan@huamei.io</a>
          <LiveChatButton>Chat with us</LiveChatButton>
        </div>
        {sections.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2>{title}</h2>
            {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        ))}
      </div>
      <div className="buyer-legal">
        <span>Huamei Packaging</span>
        <a href="/imprint">Imprint</a>
        <a href="/privacy">Privacy</a>
      </div>
    </footer>
  );
}
