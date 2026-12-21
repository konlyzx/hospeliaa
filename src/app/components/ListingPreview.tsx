
"use client";

import { createPortal } from "react-dom";
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import PropertyLink from "./PropertyLink";
import { getImageProps } from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Eye, Pause, Play, X } from "lucide-react";
import type { WasiProperty } from "@/services/wasi";
import { propertyPhotos } from "@/lib/property-photos";
import { cleanDescription } from "@/utils/textUtils";
import styles from "./ListingPreview.module.css";

type Kind = "hover" | "manual";
const detailCache = new Map<number, WasiProperty>();
const optimizedHosts = new Set(["image.wasi.co", "images.wasi.co", "images.unsplash.com", "wp.hospelia.co", "firebasestorage.googleapis.com", "lh3.googleusercontent.com", "www.crc-2024.com", "pplx-res.cloudinary.com"]);
const fallbackPhoto = "/zona-default.jpg";
const panelSizes = "(max-width: 404px) calc(100vw - 24px), 380px";

function canOptimize(src: string) {
  if (src.startsWith("/") && !src.startsWith("//")) return true;
  try {
    const url = new URL(src);
    return url.protocol === "https:" && (optimizedHosts.has(url.hostname) ||
      (url.hostname === "hospelia.co" && url.pathname.startsWith("/images/")));
  } catch { return false; }
}

function photoProps(src: string, sizes: string, lazy: boolean, direct = false) {
  return getImageProps({
    src, alt: "", width: 760, height: 466, sizes,
    loading: lazy ? "lazy" : "eager",
    unoptimized: direct || !canOptimize(src),
  }).props;
}
const pendingDetails = new Map<number, Promise<WasiProperty | undefined>>();

function requestDetails(id: number) {
  const inFlight = pendingDetails.get(id);
  if (inFlight) return inFlight;
  const request = fetch("/api/wasi/properties", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
    signal: AbortSignal.timeout(8000),
  }).then((r) => r.ok ? r.json() : null).then((result) => {
    const value = result?.success && result.data?.[id] as WasiProperty | undefined;
    if (!value || Number(value.id_property) !== id) return;
    if (detailCache.size >= 40) detailCache.delete(detailCache.keys().next().value!);
    detailCache.set(id, value);
    return value;
  }).catch(() => undefined).finally(() => pendingDetails.delete(id));
  pendingDetails.set(id, request);
  return request;
}

function previewPhotos(property: WasiProperty, cover?: string) {
  return propertyPhotos(property, cover === fallbackPhoto ? undefined : cover).slice(0, 9).map(({ url }) => url);
}

function previewFeatures(property: WasiProperty, english: boolean) {
  const internal = property.features?.internal;
  const external = property.features?.external;
  const names = [...(Array.isArray(internal) ? internal : []), ...(Array.isArray(external) ? external : [])]
    .map((feature) => feature?.nombre || feature?.name || "")
    .filter((label) => typeof label === "string" && label.trim().length > 0)
    .map((label) => label.trim().slice(0, 70));
  const garages = Number(property.garages);
  if (garages > 0) names.push(garages + (english ? " parking spaces" : garages === 1 ? " parqueadero" : " parqueaderos"));
  return [...new Set(names)].slice(0, 6);
}

export default function ListingPreview({ className, property, cover, href, english, mode, children }: {
  className: string;
  property: WasiProperty;
  cover?: string;
  href: string;
  english: boolean;
  mode: "list" | "grid";
  children: ReactNode;
}) {
  const [kind, setKind] = useState<Kind | null>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const thumbnail = useRef<HTMLImageElement>(null);
  const [thumbnailFailed, setThumbnailFailed] = useState(0);
  const [cachedCover, setCachedCover] = useState<string>();
  const thumbnailUrl = thumbnailFailed > 1 ? fallbackPhoto : cover || fallbackPhoto;
  const sizes = mode === "list"
    ? "(max-width: 620px) 34vw, (max-width: 1150px) 26vw, 300px"
    : "(max-width: 500px) calc(100vw - 34px), (max-width: 900px) 48vw, (max-width: 1280px) 32vw, 400px";

  function openPreview(next: Kind) {
    const image = thumbnail.current;
    setCachedCover(image?.complete && image.naturalWidth > 0 && thumbnailUrl !== fallbackPhoto
      ? image.currentSrc
      : undefined);
    setKind(next);
  }
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const popupId = useId();
  const clearTimers = () => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
  };

  useEffect(() => () => clearTimers(), []);

  function close(restore = false) {
    clearTimers();
    setKind(null);
    if (restore) trigger.current?.focus({ preventScroll: true });
  }
  function scheduleClose() {
    clearTimers();
    if (kind === "hover") hideTimer.current = setTimeout(() => setKind(null), 260);
  }

  return (
    <div className={className} ref={anchor}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse" || !matchMedia("(min-width: 768px) and (hover: hover)").matches) return;
        clearTimers();
        if (!kind) showTimer.current = setTimeout(() => openPreview("hover"), 220);
      }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") scheduleClose(); }}
    >
      <PropertyLink href={href} aria-label={property.title} tabIndex={-1}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...photoProps(thumbnailUrl, sizes, true, thumbnailFailed === 1)}
          ref={thumbnail} onError={() => {
            if (thumbnailUrl !== fallbackPhoto) setThumbnailFailed((previous) => canOptimize(thumbnailUrl) ? previous + 1 : 2);
          }} />
      </PropertyLink>
      {children}
      <button ref={trigger} type="button" className={styles.previewButton}
          aria-label={english ? "Quick preview" : "Vista previa"}
          aria-expanded={Boolean(kind)} aria-controls={kind ? popupId : undefined}
          onClick={() => { clearTimers(); if (kind === "manual") close(true); else openPreview("manual"); }}>
          <Eye size={16} aria-hidden />
        </button>
      {kind && createPortal(
        <PreviewPanel id={popupId} anchor={anchor} kind={kind} property={property} cover={cover} cachedCover={cachedCover}
          href={href} english={english} clearTimers={clearTimers} scheduleClose={scheduleClose} close={close} />,
        document.body,
      )}
    </div>
  );
}

function PreviewPanel({ id, anchor, kind, property, cover, cachedCover, href, english, clearTimers, scheduleClose, close }: {
  id: string;
  anchor: React.RefObject<HTMLDivElement | null>;
  kind: Kind;
  property: WasiProperty;
  cover?: string;
  cachedCover?: string;
  href: string;
  english: boolean;
  clearTimers: () => void;
  scheduleClose: () => void;
  close: (restore?: boolean) => void;
}) {
  const panel = useRef<HTMLElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [detail, setDetail] = useState<WasiProperty>(() => detailCache.get(property.id_property) ?? property);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [loading, setLoading] = useState(false);
  const [unavailablePhotos, setUnavailablePhotos] = useState<string[]>([]);
  const [directPhotos, setDirectPhotos] = useState<string[]>([]);
  const description = cleanDescription(detail.observations || property.observations || "");
  const features = previewFeatures(detail, english);
  const photos = previewPhotos(detail, cover).filter((url) => !unavailablePhotos.includes(url));
  const current = photos.length ? index % photos.length : 0;
  const visibleImage = photos[current] || fallbackPhoto;
  const nextPhoto = photos.length > 1 ? photos[(current + 1) % photos.length] : undefined;
  const reuseThumbnail = current === 0 && Boolean(cachedCover && visibleImage === cover);
  const picture = reuseThumbnail
    ? { src: cachedCover!, decoding: "async" as const }
    : photoProps(visibleImage, panelSizes, false, directPhotos.includes(visibleImage));

  useEffect(() => {
    if (!nextPhoto) return;
    // Warm only the next slide, at the same responsive size as the popup.
    const props = photoProps(nextPhoto, panelSizes, false, directPhotos.includes(nextPhoto));
    const image = new window.Image();
    image.fetchPriority = "low";
    if (props.sizes) image.sizes = props.sizes;
    if (props.srcSet) image.srcset = props.srcSet;
    image.src = props.src;
  }, [nextPhoto, directPhotos]);

  useEffect(() => {
    const propertyId = Number(property.id_property);
    if (!Number.isSafeInteger(propertyId) || propertyId < 1 || detailCache.has(propertyId)) return;
    if (property.observations && previewPhotos(property, cover).length > 1 && previewFeatures(property, english).length) return;
    let open = true;
    setLoading(true);
    requestDetails(propertyId).then((data) => {
      if (open) {
        if (data) setDetail(data);
        setLoading(false);
      }
    });
    return () => { open = false; };
  }, [property, cover, english]);

  useEffect(() => {
    if (photos.length < 2 || paused) return;
    const interval = window.setInterval(() => setIndex((previous) => (previous + 1) % photos.length), 3200);
    return () => window.clearInterval(interval);
  }, [photos.length, paused]);

  useLayoutEffect(() => {
    function place() {
      const node = panel.current;
      const source = anchor.current;
      if (!node || !source) return;
      const bounds = source.getBoundingClientRect();
      const viewport = document.documentElement.clientWidth;
      const available = window.innerHeight;
      const width = Math.min(380, viewport - 24);
      const centered = viewport < 768;
      const left = centered ? (viewport - width) / 2
        : (bounds.right + width + 20 <= viewport ? bounds.right + 8 : bounds.left - width - 8);
      node.style.width = width + "px";
      node.style.maxHeight = Math.max(170, available - (centered ? 26 : 104)) + "px";
      node.style.left = Math.max(12, Math.min(left, viewport - width - 12)) + "px";
      node.style.top = Math.max(centered ? 13 : 78, Math.min(
        centered ? (available - node.offsetHeight) / 2 : bounds.top,
        available - node.offsetHeight - 12,
      )) + "px";
      node.style.visibility = "visible";
    }
    place();
    const size = new ResizeObserver(place);
    if (panel.current) size.observe(panel.current);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, { passive: true });
    return () => {
      size.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place);
    };
  }, [anchor]);

  useEffect(() => {
    if (kind === "manual") closeButton.current?.focus({ preventScroll: true });
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close(kind === "manual");
    }
    function onOutside(event: PointerEvent) {
      if (!anchor.current?.contains(event.target as Node) && !panel.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [anchor, close, kind]);

  const title = property.title;
  return (
    <aside ref={panel} id={id} data-property-preview role="dialog" aria-label={(english ? "Preview: " : "Vista previa: ") + title}
      className={styles.panel} onPointerEnter={clearTimers} onPointerLeave={scheduleClose}>
      <div className={styles.photo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={visibleImage} {...picture} data-cached={reuseThumbnail || undefined}
          alt={(english ? "Property photo " : "Foto del alojamiento ") + (current + 1)}
          onError={() => {
            if (visibleImage === fallbackPhoto) return;
            if (canOptimize(visibleImage) && !directPhotos.includes(visibleImage) && !reuseThumbnail) {
              setDirectPhotos((images) => [...images, visibleImage]);
            } else setUnavailablePhotos((images) => [...images, visibleImage]);
          }} />
        <button ref={closeButton} type="button" className={styles.close} onClick={() => close(kind === "manual")}
          aria-label={english ? "Close preview" : "Cerrar vista previa"}><X size={17} aria-hidden /></button>
        {photos.length > 1 && (
          <div className={styles.gallery}>
            <button type="button" onClick={() => { setPaused(true); setIndex((current + photos.length - 1) % photos.length); }}
              aria-label={english ? "Previous photo" : "Foto anterior"}><ChevronLeft size={18} aria-hidden /></button>
            <span>{current + 1} / {photos.length}</span>
            <button type="button" onClick={() => { setPaused(true); setIndex((current + 1) % photos.length); }}
              aria-label={english ? "Next photo" : "Siguiente foto"}><ChevronRight size={18} aria-hidden /></button>
            <button type="button" onClick={() => setPaused(!paused)}
              aria-label={paused ? (english ? "Play slideshow" : "Reproducir fotos") : (english ? "Pause slideshow" : "Pausar fotos")}>
              {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
            </button>
          </div>
        )}
      </div>
      <div className={styles.body}>
        <h3>{title}</h3>
        <h4>{english ? "About this place" : "Acerca del alojamiento"}</h4>
        {description ? <p className={styles.description}>{description.length > 285 ? description.slice(0, 285).trimEnd() + "…" : description}</p>
          : <p>{loading ? (english ? "Loading details…" : "Cargando detalles…") : (english ? "See the property page for more information." : "Consulta la ficha para ver más información.")}</p>}
        {features.length > 0 && (
          <>
            <h4>{english ? "Features" : "Características"}</h4>
            <ul className={styles.features}>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </>
        )}
        <PropertyLink href={href} className={styles.detail} onClick={() => close()}>
          {english ? "View full property" : "Ver alojamiento completo"}<ArrowUpRight size={16} aria-hidden />
        </PropertyLink>
      </div>
    </aside>
  );
}

