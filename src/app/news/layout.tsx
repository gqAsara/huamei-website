import type { ReactNode } from "react";
import { PrimaryNav } from "@/components/PrimaryNav";
import { Footer } from "@/components/Footer";
import "./news.css";

export default function NewsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="news-skip" href="#news-content">Skip to content</a>
      <PrimaryNav />
      <div className="news-shell">{children}</div>
      <Footer />
    </>
  );
}
