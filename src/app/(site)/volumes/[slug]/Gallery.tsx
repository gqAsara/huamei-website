"use client";

import Image from "next/image";
import { useState } from "react";

type GalleryProps = { name: string; photos: string[]; views: string[] };

export function Gallery({ name, photos, views }: GalleryProps) {
  const [selected, select] = useState(0);
  return (
    <figure className="archive-photos">
      <a className="archive-main" href={photos[selected]} aria-label={`View full image of ${name}, ${views[selected]}`}>
        <Image
          src={photos[selected]}
          alt={`${name}, ${views[selected]}`}
          fill
          unoptimized
          loading="eager"
        />
        <span aria-hidden="true">↗</span>
      </a>
      <figcaption aria-live="polite" aria-atomic="true">
        <span>{views[selected]}</span>
        <span>{selected + 1} / {photos.length}</span>
      </figcaption>
      <div className="archive-thumbs" role="group" aria-label="Choose a view">
        {photos.map((src, index) => (
          <a key={src} href={src} aria-label={views[index]}
            aria-current={index === selected ? "true" : undefined}
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              select(index);
            }}
          >
            <Image src={src} alt="" fill unoptimized />
          </a>
        ))}
      </div>
    </figure>
  );
}
