"use client";

import { useEffect, useRef, useState } from "react";

// Each carousel shows fewer items per row on phones. Read the actual card
// spacing so a swipe and a button click advance by the same visible group.
export function useGalleryPages(count: number, desktopColumns: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [columns, setColumns] = useState(desktopColumns);
  const totalPages = Math.max(1, Math.ceil(count / columns));

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const sync = () => {
      const first = track.children[0] as HTMLElement | undefined;
      const second = track.children[1] as HTMLElement | undefined;
      if (!first || !second) return;
      const stride = second.offsetLeft - first.offsetLeft;
      if (stride <= 0) return;
      const visible = Math.max(1, Math.round((track.clientWidth + stride - first.offsetWidth) / stride));
      const last = Math.max(0, Math.ceil(count / visible) - 1);
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      setColumns(visible);
      setPage(atEnd ? last : Math.max(0, Math.min(last, Math.round(track.scrollLeft / (stride * visible)))));
    };
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    track.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", sync);
    };
  }, [count]);

  function move(target: number) {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const child = track?.children[target * columns] as HTMLElement | undefined;
    if (!track || !first || !child) return;
    track.scrollTo({ left: child.offsetLeft - first.offsetLeft });
  }
  return { trackRef, page, totalPages, next: () => move(page + 1), prev: () => move(page - 1) };
}
