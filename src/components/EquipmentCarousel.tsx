"use client";

import Image from "next/image";
import { useGalleryPages } from "./useGalleryPages";
import type { Equipment } from "@/lib/equipment";

export default function EquipmentCarousel({ items }: { items: Equipment[] }) {
  const { trackRef, page, totalPages, next, prev } = useGalleryPages(items.length, 5);

  return (
    <div className="eq-carousel">
      <div className="eq-head">
        <div className="eq-meta">
          <span className="rn">No.</span>
          <span className="page">
            {String(page + 1).padStart(2, "0")} / {String(totalPages).padStart(2, "0")}
          </span>
          <span className="dot">&middot;</span>
          <span className="count">{items.length} machines on register</span>
        </div>
        <div className="eq-controls">
          <button
            type="button"
            aria-label="Previous"
            onClick={prev}
            disabled={page === 0}
          >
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

      <div className="eq-track" ref={trackRef}>
        {items.map((it) => (
          <article className="eq-card" key={it.row}>
            <div className="eq-photo">
              <Image
                src={it.image}
                alt={`${it.model} — ${it.brand ?? "unbranded"}`}
                fill
                sizes="(max-width: 960px) 50vw, 240px"
              />
            </div>
            <div className="eq-rn">No. {String(it.row).padStart(2, "0")}</div>
            <h4 className="eq-model">{it.model}</h4>
            {it.brand && <div className="eq-brand">{it.brand}</div>}
            <div className="eq-foot">
              <span className="serial">{it.serial}</span>
              <span className="dot">&middot;</span>
              <span className="year">{it.year}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
