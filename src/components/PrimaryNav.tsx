"use client";

import { CatalogueLink } from "@/components/CatalogueLink";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { quoteForPage } from "@/lib/catalogue-quote";
import "./buyer-shell.css";

const links = [
  ["Packaging", "/#packaging"],
  ["Industries", "/#industries"],
  ["Our work", "/#work"],
  ["Materials & finishes", "/#finishes"],
  ["Our factory", "/#factory"],
];

function NavigationLinks() {
  return links.map(([label, href]) => <a key={href} href={href}>{label}</a>);
}

function NewsLinks() {
  return (
    <>
      <Link href="/news" prefetch={false}>Packaging Q&amp;A</Link>
      <Link href="/company-updates" prefetch={false}>Company updates</Link>
      <Link href="/research" prefetch={false}>Packaging Research</Link>
    </>
  );
}

export function PrimaryNav() {
  const menu = useRef<HTMLDetailsElement>(null);
  const news = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => {
    const panels = [menu.current, news.current].filter((panel): panel is HTMLDetailsElement => !!panel);
    for (const panel of panels) panel.open = false;
    const dismiss = (event: Event) => {
      for (const panel of panels) {
        if (event.target instanceof Node && !panel.contains(event.target)) panel.open = false;
      }
    };
    const escape = (event: KeyboardEvent) => {
      const panel = panels.find((item) => item.open);
      if (event.key === "Escape" && panel) {
        panel.open = false;
        panel.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [pathname]);

  return (
    <header className="buyer-header">
      <div className="buyer-bar">
        <CatalogueLink className="buyer-logo" href="/" aria-label="Huamei Packaging home">
          <Image unoptimized src="/catalogue/assets/huamei-logo-dark.png" alt="Huamei" width={146} height={35} />
        </CatalogueLink>
        <nav className="buyer-links" aria-label="Main navigation">
          <NavigationLinks />
          <details className="buyer-news" ref={news}>
            <summary>News &amp; Q&amp;A</summary>
            <div><NewsLinks /></div>
          </details>
          <CatalogueLink href="/#ordering">How to order</CatalogueLink>
        </nav>
        <a
          className="buyer-quote"
          href={quoteForPage(pathname)}
          onClick={(event) => {
            const quote = document.querySelector<HTMLAnchorElement>("main a[data-reference-quote]");
            if (quote) event.currentTarget.href = quote.href;
          }}
        >Request a quote</a>
        <details className="buyer-mobile" ref={menu}>
          <summary aria-label="Menu"><span aria-hidden="true" /></summary>
          <nav aria-label="Mobile navigation">
            <NavigationLinks />
            <NewsLinks />
            <CatalogueLink href="/#ordering">How to order</CatalogueLink>
          </nav>
        </details>
      </div>
    </header>
  );
}
