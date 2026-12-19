import type { ReactNode } from "react";
import { PrimaryNav } from "@/components/PrimaryNav";
import { Footer } from "@/components/Footer";
import "../news/news.css";
import "./research.css";

export default function ResearchLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="news-skip" href="#research">Skip to content</a>
      <PrimaryNav />
      <div className="news-shell">
        <main id="research" className="news-page research">{children}</main>
      </div>
      <Footer />
    </>
  );
}
