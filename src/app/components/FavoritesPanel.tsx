"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Heart, X, Trash2 } from "lucide-react";
import { useFavorites } from "@/lib/favorites";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./FavoritesPanel.module.css";

type Card = { id: number; title: string; zone: string; href: string; image: string; price: string | null; monthly: boolean };
let cache: { at: number; items: Map<number, Card> } | undefined;
let pending: Promise<Map<number, Card>> | undefined;

function loadCatalog() {
  if (cache && Date.now() - cache.at < 120000) return Promise.resolve(cache.items);
  if (!pending) {
    pending = fetch("/api/favorites", { signal: AbortSignal.timeout(12000) })
      .then(async response => {
        if (!response.ok) throw Error("Catalog unavailable");
        const { properties } = await response.json() as { properties?: Card[] };
        if (!Array.isArray(properties)) throw Error("Invalid catalog");
        const items = new Map(properties.map(card => [card.id, card]));
        cache = { at: Date.now(), items };
        return items;
      })
      .finally(() => { pending = undefined; });
  }
  return pending;
}

export default function FavoritesPanel({ close }: { close: () => void }) {
  const node = useRef<HTMLDialogElement>(null);
  const [cards, setCards] = useState<Map<number, Card> | null>(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const { favoriteIds, removeFavorite } = useFavorites();
  const { language } = useLanguage();
  const en = language === "en";
  const needsCatalog = favoriteIds.length > 0;

  useLayoutEffect(() => {
    const dialog = node.current;
    const previousFocus = document.activeElement;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    dialog?.showModal();
    root.style.overflow = "hidden";
    return () => {
      dialog?.close();
      root.style.overflow = overflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected && !previousFocus.closest("[inert]")) {
        previousFocus.focus({ preventScroll: true });
      } else {
        document.querySelector<HTMLButtonElement>("[data-open-favorites]")?.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    if (!needsCatalog) return;
    let active = true;
    loadCatalog().then(data => {
      if (active) setCards(data);
    }).catch(() => {
      if (active) setError(true);
    });
    return () => { active = false; };
  }, [needsCatalog, retry]);

  return (
    <dialog ref={node} className={styles.drawer} data-favorites-panel aria-labelledby="favorites-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div className={styles.inside}>
        <header className={styles.header}>
          <div>
            <h2 id="favorites-title">{en ? "Saved places" : "Alojamientos guardados"}</h2>
            <p>{en ? "Saved on this device" : "Guardados en este dispositivo"} · {favoriteIds.length}</p>
          </div>
          <button type="button" autoFocus className={styles.icon} aria-label={en ? "Close favorites" : "Cerrar favoritos"} onClick={close}>
            <X size={21} aria-hidden="true" />
          </button>
        </header>

        <div className={styles.body}>
          {!needsCatalog ? (
            <div className={styles.empty}>
              <Heart size={26} aria-hidden="true" />
              <strong>{en ? "No saved places yet" : "Aún no tienes favoritos"}</strong>
              <p>{en ? "Tap the heart on a listing to find it here later." : "Pulsa el corazón en un alojamiento para encontrarlo aquí después."}</p>
            </div>
          ) : error ? (
            <div className={styles.empty}>
              <p role="alert">{en ? "Couldn't load the listings. Your favorites are saved." : "No se pudieron cargar los anuncios. Tus favoritos siguen guardados."}</p>
              <button type="button" className={styles.retry} onClick={() => { setError(false); setRetry(previous => previous + 1); }}>
                {en ? "Try again" : "Reintentar"}
              </button>
            </div>
          ) : !cards ? (
            <p className={styles.status} role="status">{en ? "Loading saved places…" : "Cargando tus alojamientos…"}</p>
          ) : (
            <ul className={styles.list}>
              {[...favoriteIds].reverse().map(id => {
                const card = cards.get(id);
                return (
                  <li key={id} className={styles.row}>
                    {card ? (
                      <Link href={card.href} prefetch={false} onNavigate={close} className={styles.item}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={card.image} alt="" loading="lazy" decoding="async" onError={(event) => { if (!event.currentTarget.src.endsWith("/zona-default.jpg")) event.currentTarget.src = "/zona-default.jpg"; }} />
                        <span>
                          <strong>{card.title}</strong>
                          {card.zone && <small>{card.zone}</small>}
                          {card.price && <small className={styles.price}>{card.price}{card.monthly ? (en ? " / month" : " / mes") : ""}</small>}
                        </span>
                      </Link>
                    ) : (
                      <div className={styles.missing}>
                        <strong>{en ? "Listing" : "Alojamiento"} #{id}</strong>
                        <small>{en ? "Not listed in the current catalog" : "No aparece en el catálogo actual"}</small>
                      </div>
                    )}
                    <button className={styles.icon + " " + styles.remove} type="button"
                      aria-label={(en ? "Remove " : "Quitar de favoritos: ") + (card?.title || id)}
                      onClick={() => removeFavorite(id)}>
                      <Trash2 size={18} aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
