"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./NearbyStays.module.css";

export default function NearbyStaysRail({ children, count }: { children: ReactNode; count: number }) {
  const rail = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState({ current: 1, total: 1 });

  function metrics() {
    const el = rail.current;
    if (!el) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const width = el.firstElementChild?.getBoundingClientRect().width || el.clientWidth;
    const items = Math.max(1, Math.round((el.clientWidth + gap) / (width + gap)));
    const total = Math.max(1, Math.ceil(count / items));
    const max = el.scrollWidth - el.clientWidth;
    const pageWidth = el.clientWidth + gap;
    const current = max <= 1 || el.scrollLeft <= 1 ? 1 :
      el.scrollLeft >= max - 2 ? total : Math.min(total, Math.round(el.scrollLeft / pageWidth) + 1);
    return { el, total, current, max, pageWidth };
  }

  function sync() {
    const result = metrics();
    if (!result) return;
    setPages(previous => previous.current === result.current && previous.total === result.total ?
      previous : { current: result.current, total: result.total });
  }

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    sync();
    return () => observer.disconnect();
  }, [count]);

  function move(by: number) {
    const result = metrics();
    if (!result) return;
    const { el, total, current, max, pageWidth } = result;
    const next = Math.max(1, Math.min(current + by, total));
    el.scrollTo({ left: next === total ? max : (next - 1) * pageWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section className={styles.section} aria-labelledby="nearby-title" data-nearby-stays>
      <header className={styles.head}>
        <h2 id="nearby-title">Más alojamientos cercanos</h2>
        {pages.total > 1 && (
          <div className={styles.controls} aria-label="Navegación entre alojamientos">
            <span aria-live="polite" aria-label={`Página ${pages.current} de ${pages.total}`}>{pages.current} / {pages.total}</span>
            <button type="button" aria-controls="nearby-cards" aria-label="Alojamientos anteriores" disabled={pages.current === 1} onClick={() => move(-1)}>
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" aria-controls="nearby-cards" aria-label="Más alojamientos" disabled={pages.current === pages.total} onClick={() => move(1)}>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </header>
      <ul id="nearby-cards" ref={rail} className={styles.rail} onScroll={sync}>{children}</ul>
    </section>
  );
}
