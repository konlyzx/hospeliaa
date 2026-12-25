"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import styles from "./PropertyPhotoViewer.module.css";

type Photo = { id: string; url: string; thumbnail?: string };
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PropertyPhotoViewer({ photos, start, title, onClose }: {
  photos: Photo[];
  start: number;
  title: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const requestedRef = useRef(start);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const [requested, setRequested] = useState(start);
  const [visible, setVisible] = useState<number | null>(null);
  const [failed, setFailed] = useState<number | null>(null);
  const [railEdges, setRailEdges] = useState({ first: true, last: false });

  useLayoutEffect(() => {
    const node = dialog.current;
    const previouslyFocused = document.activeElement;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    node?.showModal();
    root.style.overflow = "hidden";
    return () => {
      node?.close();
      root.style.overflow = overflow;
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, []);

  function select(index: number) {
    if (requestedRef.current === index) return;
    requestedRef.current = index;
    setFailed(null);
    setRequested(index);
  }

  function advance(step: number) {
    select((requestedRef.current + step + photos.length) % photos.length);
  }

  function updateRail() {
    const node = rail.current;
    if (node) setRailEdges({ first: node.scrollLeft < 2, last: node.scrollLeft + node.clientWidth >= node.scrollWidth - 2 });
  }

  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    updateRail();
    const observer = new ResizeObserver(updateRail);
    observer.observe(node);
    const scrollWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if (node.scrollWidth <= node.clientWidth) return;
      event.preventDefault();
      node.scrollLeft += event.deltaY * (event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? node.clientWidth : 1);
    };
    node.addEventListener("wheel", scrollWheel, { passive: false });
    return () => {
      observer.disconnect();
      node.removeEventListener("wheel", scrollWheel);
    };
  }, []);

  useLayoutEffect(() => {
    const node = rail.current;
    const thumb = node?.querySelector<HTMLButtonElement>(`[data-thumbnail="${requested}"]`);
    if (!node || !thumb) return;
    const left = thumb.offsetLeft - node.clientLeft;
    const right = left + thumb.offsetWidth;
    if (left < node.scrollLeft + 4 || right > node.scrollLeft + node.clientWidth - 4) {
      node.scrollTo({ left: left - (node.clientWidth - thumb.offsetWidth) / 2, behavior: reducedMotion() ? "instant" : "smooth" });
    }
  }, [requested]);

  useEffect(() => {
    if (visible === null || visible !== requested || photos.length < 2) return;
    for (const offset of new Set([-1, 1].map(step => (visible + step + photos.length) % photos.length))) {
      const preloaded = new window.Image();
      preloaded.fetchPriority = "low";
      preloaded.src = photos[offset].url;
    }
  }, [photos, requested, visible]);

  async function showWhenReady(node: HTMLImageElement, index: number) {
    try { await node.decode(); } catch { /* Fall back to the successful load event. */ }
    if (node.isConnected && requestedRef.current === index && node.naturalWidth > 0) setVisible(index);
  }

  function slideRail(step: number) {
    const node = rail.current;
    if (node) node.scrollBy({ left: Math.max(72, node.clientWidth * .75) * step, behavior: reducedMotion() ? "instant" : "smooth" });
  }

  function finishSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start || photos.length < 2) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.4) advance(dx > 0 ? -1 : 1);
  }

  const layers = visible === null || visible === requested ? [requested] : [visible, requested];
  return (
    <dialog ref={dialog} className={styles.viewer} aria-label="Fotos de la propiedad" data-property-photo-viewer
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={(event) => {
        if (photos.length < 2 || event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          advance(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div className={styles.layout}>
        <header className={styles.head}>
          <button type="button" autoFocus className={styles.icon} aria-label="Cerrar visor" onClick={onClose}>
            <X size={23} aria-hidden="true" />
          </button>
          <span className={styles.counter} aria-live="polite">{(visible ?? requested) + 1} / {photos.length}</span>
        </header>
        <div className={styles.stage}
          onPointerDown={(event) => {
            if (event.pointerType !== "touch" || (event.target as Element).closest("button")) return;
            gesture.current = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerUp={finishSwipe} onPointerCancel={() => { gesture.current = null; }}>
          {layers.map(index => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={photos[index].id} className={styles.full} data-visible={visible === index}
              aria-hidden={visible !== index} src={photos[index].url} alt={`Foto ${index + 1} de ${title}`}
              fetchPriority="high" decoding="async" draggable={false}
              onLoad={(event) => { void showWhenReady(event.currentTarget, index); }}
              onError={() => { if (requestedRef.current === index) setFailed(index); }} />
          ))}
          {visible !== requested && (
            <div className={styles.status} data-initial={visible === null} role="status">
              {failed === requested ? "No se pudo cargar esta foto." : "Cargando foto…"}
              {failed === requested && visible !== null && " La foto anterior sigue visible."}
            </div>
          )}
          {photos.length > 1 && <>
            <button type="button" className={styles.icon + " " + styles.prev} aria-label="Foto anterior" onClick={() => advance(-1)}>
              <ChevronLeft size={23} aria-hidden="true" />
            </button>
            <button type="button" className={styles.icon + " " + styles.next} aria-label="Foto siguiente" onClick={() => advance(1)}>
              <ChevronRight size={23} aria-hidden="true" />
            </button>
          </>}
        </div>
        {photos.length > 1 ? (
          <nav className={styles.filmstrip} aria-label="Miniaturas de la galería">
            <button type="button" className={styles.icon + " " + styles.railButton} aria-label="Desplazar miniaturas a la izquierda"
              disabled={railEdges.first} onClick={() => slideRail(-1)}><ChevronLeft size={18} aria-hidden="true" /></button>
            <div ref={rail} className={styles.rail} onScroll={updateRail} data-photo-rail>
              {photos.map((photo, index) => (
                <button type="button" key={photo.id} className={styles.thumb} data-thumbnail={index} aria-label={`Ver foto ${index + 1}`}
                  aria-pressed={requested === index} onClick={() => select(index)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.thumbnail || photo.url} alt="" loading="lazy" decoding="async" draggable={false} />
                </button>
              ))}
            </div>
            <button type="button" className={styles.icon + " " + styles.railButton} aria-label="Desplazar miniaturas a la derecha"
              disabled={railEdges.last} onClick={() => slideRail(1)}><ChevronRight size={18} aria-hidden="true" /></button>
          </nav>
        ) : null}
      </div>
    </dialog>
  );
}
