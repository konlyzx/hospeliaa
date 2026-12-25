"use client";

import { useEffect, useId, useRef, useState } from "react";
import PropertyLink from "./PropertyLink";
import { ArrowUpRight, Bath, BedDouble, Check, ChevronDown, Heart, LayoutGrid, List, MapPin, Maximize2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { toDestProperty } from "@/utils/propertyUtils";
import type { WasiProperty } from "@/services/wasi";
import ListingPreview from "./ListingPreview";
import { generateSlug } from "@/utils/textUtils";
import styles from "./HomeListings.module.css";

export type ListingMode = "list" | "grid";
export type ListingSort = "date_desc" | "price_asc" | "price_desc";

export function ResultsToolbar({ mode, onModeChange, sort, onSortChange, shown, total, loading, filtered, onClear }: {
  mode: ListingMode;
  onModeChange: (mode: ListingMode) => void;
  sort: ListingSort;
  onSortChange: (sort: ListingSort) => void;
  shown: number;
  total: number;
  loading: boolean;
  filtered: boolean;
  onClear: () => void;
}) {
  const { language } = useLanguage();
  const en = language === "en";
  const [open, setOpen] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const values = [
    { id: "date_desc" as const, text: en ? "Most recent" : "M\u00e1s recientes" },
    { id: "price_asc" as const, text: en ? "Price: low to high" : "Precio: menor a mayor" },
    { id: "price_desc" as const, text: en ? "Price: high to low" : "Precio: mayor a menor" },
  ];
  const selected = values.find(({id}) => id === sort) ?? values[0];

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!dropdown.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function close() {
    setOpen(false);
    control.current?.focus({ preventScroll: true });
  }

  return (
    <header className={styles.resultsHeader}>
      <div className={styles.intro}>
        <h2 id="listings-title">{en ? "Places to stay in Cali" : "Alojamientos en Cali"}</h2>
        {!loading && (
          <div className={styles.count}>
            <span role="status">
              {en ? "Showing" : "Mostrando"} {shown}{!filtered && total > shown && (en ? ` of ${total}` : ` de ${total}`)} {en ? "properties" : shown === 1 ? "propiedad" : "propiedades"}
            </span>
            {filtered && <button type="button" onClick={onClear}>{en ? "Clear search" : "Limpiar b\u00fasqueda"}</button>}
          </div>
        )}
      </div>
      {!loading && shown > 0 && (
        <div className={styles.actions}>
          <div className={styles.mode} role="group" aria-label={en ? "View" : "Vista"} data-mode={mode}>
            <span className={styles.modeIndicator} aria-hidden />
            <button type="button" aria-pressed={mode === "list"} onClick={() => onModeChange("list")}><List size={17} aria-hidden />{en ? "List" : "Lista"}</button>
            <button type="button" aria-pressed={mode === "grid"} onClick={() => onModeChange("grid")}><LayoutGrid size={16} aria-hidden />{en ? "Cards" : "Tarjetas"}</button>
          </div>
          <div ref={dropdown} className={styles.sort} onKeyDown={(event) => {
            if (open && event.key === "Escape") {
              event.preventDefault();
              close();
            }
          }}>
            <button ref={control} type="button" className={styles.sortTrigger} aria-expanded={open}
              aria-label={(en ? "Sort by: " : "Ordenar por: ") + selected.text}
              aria-controls={open ? panelId : undefined}
              onClick={() => setOpen((previous) => !previous)}>
              {selected.text}<ChevronDown size={17} aria-hidden />
            </button>
            {open && (
              <div id={panelId} className={styles.sortPanel} role="group" aria-label={en ? "Sort by" : "Ordenar por"}>
                {values.map(({id, text}) => (
                  <button type="button" key={id} aria-pressed={sort === id} onClick={() => {
                    onSortChange(id);
                    close();
                  }}>
                    {text}{sort === id && <Check size={16} aria-hidden />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default function HomeListings({ mode, properties, operation, favorites, onToggleFavorite }: {
  mode: ListingMode;
  properties: WasiProperty[];
  operation: "" | "rent" | "sale";
  favorites: ReadonlySet<number>;
  onToggleFavorite: (id: number) => void;
}) {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <ul className={styles.listings} data-view={mode} aria-label={en ? "Properties" : "Propiedades"}>
      {properties.map((raw) => {
        const property = toDestProperty(raw);
        const { codigo_unico: id, titulo: title, ciudad, zona, alcobas, banos, area_total, tipo } = property;
        const rent = operation === "rent" || (operation !== "sale" && !property.precio_venta && property.precio_alquiler > 0);
        const price = rent ? property.precio_alquiler : property.precio_venta;
        const iso = rent ? property.moneda_alquiler : property.moneda_venta;
        const currency = /^[A-Z]{3}$/.test(iso) ? iso : "COP";
        const cost = price > 0 ? new Intl.NumberFormat(en ? "en-CO" : "es-CO", { style: "currency", currency, maximumFractionDigits: 0 }).format(price) : null;
        const url = `/propiedad/${generateSlug(title)}-${id}`;
        const location = [...new Set([zona, ciudad].filter(Boolean))].join(", ");
        const favorite = favorites.has(id);
        return (
          <li key={id} className={styles.card}>
            <ListingPreview
              className={styles.media}
              mode={mode}
              property={raw}
              cover={property.imagen}
              href={url}
              english={en}
            >
              {cost && <span className={styles.badge}>{rent ? (en ? "For rent" : "Renta") : (en ? "For sale" : "Venta")}</span>}
              <button className={styles.favorite} type="button" aria-label={en ? "Favorite" : "Favorito"}
                aria-pressed={favorite} onClick={() => onToggleFavorite(id)}>
                <Heart size={18} strokeWidth={1.75} fill={favorite ? "currentColor" : "none"} aria-hidden />
              </button>
            </ListingPreview>
            <div className={styles.content}>
              <div className={styles.summary}>
                {location && <p className={styles.location}><MapPin size={14} aria-hidden />{location}</p>}
                <h3><PropertyLink href={url}>{title}</PropertyLink></h3>
                {tipo && <span className={styles.typeLabel}>{tipo}</span>}
              </div>
              <ul className={styles.facts} aria-label={en ? "Features" : "Caracter\u00edsticas"}>
                {alcobas > 0 && <li><BedDouble size={16} aria-hidden />{alcobas} {en ? "bd" : "hab."}</li>}
                {banos > 0 && <li><Bath size={16} aria-hidden />{banos} {en ? "ba" : banos === 1 ? "ba\u00f1o" : "ba\u00f1os"}</li>}
                {area_total > 0 && <li><Maximize2 size={15} aria-hidden />{area_total} m&sup2;</li>}
              </ul>
              <div className={styles.cardFooter}>
                <span className={styles.price}>{cost ?? (en ? "Ask for price" : "Consultar precio")}{cost && rent && <small>{en ? " / month" : " / mes"}</small>}</span>
                <PropertyLink href={url} className={styles.detail} aria-label={(en ? "View " : "Ver detalles: ") + title}>
                  <span>{en ? "Details" : "Detalles"}</span><ArrowUpRight size={16} aria-hidden />
                </PropertyLink>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
