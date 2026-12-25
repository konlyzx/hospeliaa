"use client";

import { useMemo, useSyncExternalStore } from "react";

const KEY = "hospelia-favorites";
const EVENT = "favoritesUpdated";
const empty: readonly number[] = [];
let previous: string | null | undefined;
let snapshot: readonly number[] = empty;
let inMemory: readonly number[] | undefined;

function normalize(raw: string | null): readonly number[] {
  if (!raw) return empty;
  try {
    const input = JSON.parse(raw);
    if (!Array.isArray(input)) return empty;
    return [...new Set(input.flatMap((value) => {
      if (typeof value !== "number" && (typeof value !== "string" || !/^\d+$/.test(value.trim()))) return [];
      const id = Number(value);
      return Number.isSafeInteger(id) && id > 0 ? [id] : [];
    }))];
  } catch {
    return empty;
  }
}

function getSnapshot() {
  if (inMemory) return inMemory;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw !== previous) {
      previous = raw;
      snapshot = normalize(raw);
    }
    return snapshot;
  } catch {
    return empty;
  }
}

function subscribe(onChange: () => void) {
  const storage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) {
      inMemory = undefined;
      onChange();
    }
  };
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", storage);
  };
}

function update(ids: readonly number[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
    inMemory = undefined;
  } catch {
    inMemory = ids;
  }
  window.dispatchEvent(new Event(EVENT));
}

function toggleFavorite(id: number) {
  const value = Number(id);
  if (!Number.isSafeInteger(value) || value <= 0) return;
  const current = getSnapshot();
  update(current.includes(value) ? current.filter((next) => next !== value) : [...current, value]);
}

function removeFavorite(id: number) {
  const current = getSnapshot();
  if (current.includes(id)) update(current.filter((next) => next !== id));
}

export function useFavorites() {
  const favoriteIds = useSyncExternalStore(subscribe, getSnapshot, () => empty);
  const favorites = useMemo(() => new Set(favoriteIds), [favoriteIds]);
  return { favoriteIds, favorites, toggleFavorite, removeFavorite };
}
