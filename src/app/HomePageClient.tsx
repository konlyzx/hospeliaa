"use client";
import React, { useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback, useSyncExternalStore, lazy, Suspense } from "react";
import HomeHero, { type HeroSearch } from "./components/HomeHero";
import Footer from "./components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import type { WasiProperty } from "@/services/wasi";
import HLoader from "./components/HLoader";
import { trackFunnelEvent } from '@/utils/googleAds';
import { useLanguage } from '@/contexts/LanguageContext';
import { useRecommendations } from '@/contexts/RecommendationContext';
import HomeListings, { ResultsToolbar, type ListingMode, type ListingSort } from "./components/HomeListings";

import { matchesCatalogPreset, presetFromHash, presetLabel, type CatalogPreset } from "@/lib/catalog-presets";

import { useFavorites } from "@/lib/favorites";
import { PropertyNavigationContext } from "./components/PropertyLink";

const compactListings = "(max-width: 1023px), (hover: none) and (pointer: coarse)";

function subscribeToListingViewport(onChange: () => void) {
  const media = window.matchMedia(compactListings);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function defaultListingMode(): ListingMode {
  return window.matchMedia(compactListings).matches ? "grid" : "list";
}

function canOpenPropertyTab() {
  return !window.matchMedia(compactListings).matches;
}

function sameTabProperty() { return false; }

const initialFilters = {
  search: "",
  for_rent: false,
  for_sale: false,
  min_price: undefined as number | undefined,
  max_price: undefined as number | undefined,
  bedrooms: undefined as number | undefined,
  sorting: "date_desc" as ListingSort,
};

type HomeReturn = {
  hash: string;
  top: number;
  preset: CatalogPreset | null;
  filters: typeof initialFilters;
  view: ListingMode | null;
};

function serverListingMode(): ListingMode {
  return "list";
}






// Lazy loading para componentes no críticos
const BlogSection = lazy(() => import("./components/BlogSection"));
const TravelGuides = lazy(() => import("./components/TravelGuides"));
const TrustedBy = lazy(() => import("./components/TrustedBy"));
const StickyCTA = lazy(() => import("./components/StickyCTA"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const FAQ = lazy(() => import("./components/FAQ"));
// const TrustedBy = lazy(() => import("./components/TrustedBy"));

// Componente de loading optimizado
const LazyComponentLoader = () => (
  <div className="w-full h-32 bg-gray-50 animate-pulse rounded-lg flex items-center justify-center">
    <div className="text-gray-400">Cargando...</div>
  </div>
);

interface ApiResponse {
  success: boolean;
  data: {
    total: number;
    status: string;
    [key: string]: WasiProperty | number | string;
  };
  total: number;
}


function propertyArea(property: WasiProperty) {
  return property.zone_label?.trim() || property.location_label?.trim() || "";
}

function catalogPrice(property: WasiProperty, operation: HeroSearch["operation"]) {
  const rent = Number(property.rent_price) || 0;
  const sale = Number(property.sale_price) || 0;
  return operation === "rent" ? rent : operation === "sale" ? sale : sale || rent;
}

export default function Home() {
  const { language } = useLanguage();
  const en = language === "en";
  const { trackActivity } = useRecommendations();
  const [properties, setProperties] = useState<WasiProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const viewportMode = useSyncExternalStore(subscribeToListingViewport, defaultListingMode, serverListingMode);
  const [chosenViewMode, setViewMode] = useState<ListingMode | null>(null);
  const viewMode = chosenViewMode ?? viewportMode;
  const newPropertyTab = useSyncExternalStore(subscribeToListingViewport, canOpenPropertyTab, sameTabProperty);
  const returnScroll = useRef<number | null>(null);
  const [showDeferredSections, setShowDeferredSections] = useState(false);
  const { favorites, toggleFavorite: basToggleFavorite } = useFavorites();

  // Wrapper para toggleFavorite que incluye tracking
  const toggleFavorite = (propertyId: number) => {
    const wasFavorite = favorites.has(propertyId);
    basToggleFavorite(propertyId);

    if (!wasFavorite) {
      // Solo trackear cuando se agrega a favoritos
      trackActivity({
        type: 'favorite',
        propertyId: propertyId,
      });
    }
  };

  // Filtros para la búsqueda
  const [preset, setPreset] = useState<CatalogPreset | null>(null);
  const [filters, setFilters] = useState(initialFilters);

  function saveCatalogPosition() {
    const snapshot: HomeReturn = {
      hash: window.location.hash,
      top: window.scrollY,
      preset,
      filters,
      view: chosenViewMode,
    };
    window.history.replaceState({ ...window.history.state, hospeliaHomeReturn: snapshot }, "");
  }

  useLayoutEffect(() => {
    if (loading || returnScroll.current === null) return;
    const top = returnScroll.current;
    returnScroll.current = null;
    window.scrollTo({ top, behavior: "instant" });
  }, [loading]);

  useEffect(() => {
    let wasCatalogLink = false;
    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      const hash = window.location.hash;
      const nextPreset = presetFromHash(hash);
      if (!nextPreset && hash !== "#propiedades" && !wasCatalogLink) return;
      wasCatalogLink = Boolean(nextPreset) || hash === "#propiedades";
      setPreset(nextPreset);
      setFilters({
        search: "",
        for_rent: Boolean(nextPreset),
        for_sale: false,
        min_price: undefined,
        max_price: undefined,
        bedrooms: undefined,
        sorting: nextPreset === "menor-precio" ? "price_asc" : "date_desc",
      });
      if (wasCatalogLink) {
        frame = requestAnimationFrame(() => document.getElementById("propiedades")?.scrollIntoView());
      }
    };
    const saved = window.history.state?.hospeliaHomeReturn as HomeReturn | undefined;
    if (saved?.hash === window.location.hash && Number.isFinite(saved.top)) {
      wasCatalogLink = Boolean(presetFromHash(saved.hash)) || saved.hash === "#propiedades";
      returnScroll.current = saved.top;
      setPreset(saved.preset);
      setFilters(saved.filters);
      setViewMode(saved.view);
    } else {
      sync();
    }
    window.addEventListener("hashchange", sync);
    window.addEventListener("hospelia:catalog", sync);
    window.addEventListener("popstate", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("hospelia:catalog", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  function clearPreset() {
    setPreset(null);
    if (presetFromHash(window.location.hash)) {
      window.history.replaceState(window.history.state, "", "#propiedades");
    }
  }

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {

      // Construir parámetros para la API
      const params = new URLSearchParams({
        city: "132", // ID de Cali
        availability: "1", // Disponibles
        scope: "3", // Scope público
        take: "100", // El catálogo debe incluir todo el inventario actual de Cali
        order: "desc",
        order_by: "created_at"
      });

      const response = await fetch(`/api/wasi/properties?${params.toString()}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ApiResponse = await response.json();

      if (data.success && data.data) {
        const propertiesArray = Object.entries(data.data)
          .filter(([key]) => !["total", "status"].includes(key))
          .map(([, value]) => value as WasiProperty);

        setProperties(propertiesArray);
        setTotal(data.total || propertiesArray.length);
        trackFunnelEvent('search_results', { result_count: propertiesArray.length });
      } else {
        console.warn("⚠️ No se encontraron propiedades", data);
        setProperties([]);
        setTotal(0);
      }
    } catch (err) {
      console.error("❌ Error al cargar propiedades:", err);
      setError(
        "No se pudieron cargar las propiedades. Por favor, recarga la página."
      );
      setProperties([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, []);

  // useEffect para cargar propiedades al montar el componente
  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  useEffect(() => {
    const schedule = () => setShowDeferredSections(true);

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const idleId = (window as any).requestIdleCallback(schedule, { timeout: 2000 });
      return () => (window as any).cancelIdleCallback?.(idleId);
    }

    const timeoutId = setTimeout(schedule, 1500);
    return () => clearTimeout(timeoutId);
  }, []);

  const operation: HeroSearch["operation"] = filters.for_rent ? "rent" : filters.for_sale ? "sale" : "";

  const sortProperties = (results: WasiProperty[]) => [...results].sort((a, b) => {
    if (filters.sorting !== "date_desc") {
      const priceA = catalogPrice(a, operation);
      const priceB = catalogPrice(b, operation);
      if (!priceA || !priceB) return Number(Boolean(priceB)) - Number(Boolean(priceA));
      return filters.sorting === "price_asc" ? priceA - priceB : priceB - priceA;
    }
    const dateA = new Date(a.created_at || "").getTime() || 0;
    const dateB = new Date(b.created_at || "").getTime() || 0;
    return dateB - dateA || b.id_property - a.id_property;
  });

  const areas = useMemo(
    () => Array.from(new Set(properties.map(propertyArea).filter(Boolean))).sort((a, b) => a.localeCompare(b, "es")),
    [properties],
  );

  function searchFromHero({ operation, maxPrice, area }: HeroSearch) {
    clearPreset();
    setFilters((previous) => ({
      ...previous,
      for_rent: operation === "rent",
      for_sale: operation === "sale",
      min_price: undefined,
      max_price: maxPrice,
      bedrooms: undefined,
      search: area,
    }));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("propiedades")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  // Aplicar filtros a las propiedades
  const filteredProperties = useMemo(() => {
    let filtered = preset ? properties.filter((property) => matchesCatalogPreset(property, preset)) : [...properties];
    if (filters.search) {
      filtered = filtered.filter((property) => propertyArea(property) === filters.search);
    }

    // Filtro por tipo de negocio
    if (filters.for_rent && !filters.for_sale) {
      filtered = filtered.filter(property => property.for_rent === "true");
    } else if (filters.for_sale && !filters.for_rent) {
      filtered = filtered.filter(property => property.for_sale === "true");
    } else if (filters.for_rent && filters.for_sale) {
      filtered = filtered.filter(property =>
        property.for_rent === "true" || property.for_sale === "true"
      );
    }

    // Filtro por habitaciones
    if (filters.bedrooms) {
      filtered = filtered.filter(property => {
        const bedrooms = parseInt(property.bedrooms || "0");
        return bedrooms >= filters.bedrooms!;
      });
    }

    // Filtro por precio
    if (filters.min_price || filters.max_price) {
      filtered = filtered.filter(property => {
        const price = catalogPrice(property, operation);
        if (price === 0) return false; // Excluir propiedades sin precio

        const meetsMin = !filters.min_price || price >= filters.min_price;
        const meetsMax = !filters.max_price || price <= filters.max_price;

        return meetsMin && meetsMax;
      });
    }

    return filtered;
  }, [properties, operation, preset, filters.search, filters.for_rent, filters.for_sale, filters.bedrooms, filters.min_price, filters.max_price]);

  // Memoizar las propiedades ordenadas
  const sortedProperties = useMemo(() => {
    return sortProperties(filteredProperties);
  }, [filteredProperties, filters.sorting, operation]);

  function clearFilters() {
    clearPreset();
    setFilters((previous) => ({
      ...previous,
      search: "",
      for_rent: false,
      for_sale: false,
      min_price: undefined,
      max_price: undefined,
      bedrooms: undefined,
      sorting: "date_desc",
    }));
  }

  return (
    <div className="bg-white min-h-screen">
      <HomeHero
        areas={areas}
        search={{
          operation: filters.for_rent ? "rent" : filters.for_sale ? "sale" : "",
          maxPrice: filters.max_price,
          area: filters.search,
        }}
        onSearch={searchFromHero}
      />

      <section id="propiedades" data-results-section aria-labelledby="listings-title" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
        <ResultsToolbar
          mode={viewMode}
          onModeChange={setViewMode}
          sort={filters.sorting}
          onSortChange={(sorting) => setFilters((previous) => ({ ...previous, sorting }))}
          shown={sortedProperties.length}
          total={total}
          loading={loading}
          filtered={Boolean(preset || filters.search || filters.for_rent || filters.for_sale || filters.max_price)}
          onClear={clearFilters}
        />

        {preset && (
          <p className="mb-5 inline-flex rounded-[10px] bg-slate-100 px-3 py-2 text-sm font-semibold text-[#102c52]">
            {presetLabel(preset, en)}
          </p>
        )}
        {/* Loading skeleton mejorado */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[600px]">
            <div className="text-center">
              <HLoader size="large" className="mb-8" />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className="text-gray-600 text-xl mb-2">Cargando propiedades...</p>
                <p className="text-gray-500 text-sm">Esto puede tomar unos segundos</p>
              </motion.div>
            </div>
          </div>
        ) : sortedProperties.length > 0 ? (
          <PropertyNavigationContext.Provider value={{ newTab: newPropertyTab, saveHome: saveCatalogPosition }}>
          <HomeListings
            mode={viewMode}
            properties={sortedProperties}
            operation={filters.for_rent ? "rent" : filters.for_sale ? "sale" : ""}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
          </PropertyNavigationContext.Provider>
        ) : (
          <div className="min-h-[400px]">
            <div className="flex justify-center items-center py-12">
              <div className="text-center">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <p className="text-gray-600 text-xl mb-2">{error ? (en ? "The catalog could not be loaded" : "No se pudo cargar el catálogo") : (en ? "No properties match these filters" : "No hay alojamientos que coincidan con estos filtros")}</p>
                  <p className="text-gray-500 text-sm">Intenta ajustar los filtros para ver más opciones</p>
                </motion.div>
              </div>
            </div>

            <a href="https://api.whatsapp.com/send?phone=573017546634" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white">Pídenos ayuda para encontrar alojamiento</a>
          </div>
        )}
      </section>

      {showDeferredSections && (
        <>
          {/* Guías de Viaje Educativas */}
          <Suspense fallback={<LazyComponentLoader />}><TravelGuides /></Suspense>

          {/* Trusted By Section */}
          <Suspense fallback={<LazyComponentLoader />}>
            <TrustedBy />
          </Suspense>
        </>
      )}

      {/* Footer */}
      <Footer />

      {showDeferredSections && (
        <>
          <Suspense fallback={null}><StickyCTA /></Suspense>
        </>
      )}
    </div>
  );
}

