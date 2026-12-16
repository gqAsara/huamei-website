"use client";

import Image from "next/image";
import { useGalleryPages } from "./useGalleryPages";
import type { Certification } from "@/lib/certifications";

export default function CertificationCarousel({ items }: { items: Certification[] }) {
  const { trackRef, page, totalPages, next, prev } = useGalleryPages(items.length, 4);

  return (
    <div className="cert-carousel">
      <div className="cert-head">
        <div className="cert-meta">
          <span className="rn">No.</span>
          <span className="page">
            {String(page + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
          </span>
          <span className="dot">&middot;</span>
          <span className="count">{items.length} on file</span>
        </div>
        <div className="cert-controls">
          <button type="button" aria-label="Previous" onClick={prev} disabled={page === 0}>
            ←
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={next}
            disabled={page === totalPages - 1}
          >
            →
          </button>
        </div>
      </div>

      <div className="cert-track" ref={trackRef}>
        {items.map((c, i) => (
          <article className="cert-card" key={c.id}>
            <div className="cert-photo">
              <Image
                src={c.image}
                alt={`${c.name} — ${c.body}`}
                fill
                sizes="(max-width: 960px) 50vw, 280px"
              />
            </div>
            <div className="cert-rn">No. {String(i + 1).padStart(2, "0")}</div>
            <h4 className="cert-name">{c.name}</h4>
            <div className="cert-body">{c.body}</div>
            <div className="cert-scope">{c.scope}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
