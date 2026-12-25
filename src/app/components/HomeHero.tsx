"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import HeroFrame from "./HeroFrame";
import { Search, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./HomeHero.module.css";

export type HeroSearch = {
  operation: "" | "rent" | "sale";
  maxPrice?: number;
  area: string;
};
type Field = "operation" | "price" | "area";

function SearchBar({ areas, search, onSearch, english }: {
  areas: string[];
  search: HeroSearch;
  onSearch: (value: HeroSearch) => void;
  english: boolean;
}) {
  const [operation, setOperation] = useState(search.operation);
  const [price, setPrice] = useState(search.maxPrice?.toString() ?? "");
  const [area, setArea] = useState(search.area);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Field | null>(null);
  const dock = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const panelId = useId();

  const type = [
    { value: "" as const, label: english ? "All properties" : "Todas las propiedades" },
    { value: "rent" as const, label: english ? "Rent" : "En renta" },
    { value: "sale" as const, label: english ? "Buy" : "En venta" },
  ];
  const labels = {
    operation: english ? "What are you looking for?" : "Qu\u00e9 buscas",
    price: english ? "Budget" : "Presupuesto",
    area: english ? "Where" : "D\u00f3nde",
  };
  const allAreas = english ? "All of Cali" : "Todo Cali";
  const anyPrice = english ? "No maximum" : "Sin l\u00edmite";
  const matchingAreas = areas.filter((name) =>
    name.toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").includes(query.trim().toLocaleLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")),
  );
  const presets = operation === "sale" ? [200000000, 350000000, 600000000] : [1500000, 2500000, 4000000];
  const money = (amount: number) => new Intl.NumberFormat(english ? "en-CO" : "es-CO", { maximumFractionDigits: 0 }).format(amount);

  useEffect(() => {
    if (!active) return;
    const onOutside = (event: PointerEvent) => {
      if (!dock.current?.contains(event.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", onOutside);
    const frame = requestAnimationFrame(() => {
      const current = panel.current;
      current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
      if (current && current.getBoundingClientRect().bottom > window.innerHeight - 10) {
        current.scrollIntoView({ block: "nearest" });
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [active]);

  function close() {
    setActive(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = Number(price);
    setActive(null);
    onSearch({ operation, area, maxPrice: Number.isFinite(parsed) && parsed > 0 ? parsed : undefined });
  }

  const fields: { key: Field; value: string }[] = [
    { key: "operation", value: type.find((option) => option.value === operation)!.label },
    { key: "price", value: price ? "$" + money(Number(price)) : anyPrice },
    { key: "area", value: area || allAreas },
  ];

  const activeIndex = fields.findIndex((field) => field.key === active);

  return (
    <div ref={dock} className={styles.dock}>
      <form
        className={styles.search}
        aria-label={english ? "Search properties" : "Buscar propiedades"}
        data-open={Boolean(active)}
        data-hero-search-open={Boolean(active)}
        onSubmit={apply}
        onKeyDown={(event) => {
          if (event.key === "Escape" && active) {
            event.preventDefault();
            close();
          }
        }}
      >
        <span className={styles.segmentRail} aria-hidden="true">
          <span className={styles.segmentActive} data-visible={activeIndex !== -1}
            style={{ transform: `translateX(${Math.max(0, activeIndex) * 100}%)` }} />
        </span>
        {fields.map(({ key, value }) => (
          <div key={key} className={styles.segmentGroup} data-field={key} data-active={active === key}>
            <button
              type="button"
              className={styles.segment}
              aria-expanded={active === key}
              aria-controls={active === key ? panelId : undefined}
              onClick={(event) => {
                trigger.current = event.currentTarget;
                if (key === "area") setQuery("");
                setActive((current) => current === key ? null : key);
              }}
            >
              <span>{labels[key]}</span>
              <span>{value}</span>
            </button>
            {key === "area" && (
              <button type="submit" className={styles.submit} aria-label={english ? "Search" : "Buscar"}>
                <Search size={18} strokeWidth={2} aria-hidden />
                <span>{english ? "Search" : "Buscar"}</span>
              </button>
            )}
          </div>
        ))}

        {active && (
          <section id={panelId} ref={panel} className={styles.panel} data-field={active} aria-label={labels[active]}>
            {active === "operation" && (
              <div className={styles.options}>
                <strong>{labels.operation}</strong>
                {type.map(({ value, label }) => (
                  <button key={value} type="button" aria-pressed={operation === value}
                    onClick={() => {
                      if (operation !== value && (operation === "sale" || value === "sale")) setPrice("");
                      setOperation(value);
                      close();
                    }}>
                    {label}{operation === value && <Check size={17} aria-hidden />}
                  </button>
                ))}
              </div>
            )}
            {active === "price" && (
              <div className={styles.pricePanel}>
                <label htmlFor={panelId + "-price"}>{english ? "Maximum price in COP" : "Precio m\u00e1ximo en COP"}</label>
                <div className={styles.priceInput}>
                  <span aria-hidden>$</span>
                  <input id={panelId + "-price"} name="price" data-autofocus type="text" inputMode="numeric"
                    value={price ? money(Number(price)) : ""} placeholder={anyPrice}
                    onChange={(event) => setPrice(event.target.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 11))} />
                </div>
                <div className={styles.presets}>
                  {presets.map((amount) => (
                    <button key={amount} type="button" aria-pressed={Number(price) === amount}
                      onClick={() => setPrice(String(amount))}>{"$" + money(amount)}</button>
                  ))}
                </div>
                <div className={styles.panelActions}>
                  <button type="button" onClick={() => setPrice("")}>{english ? "Clear price" : "Quitar l\u00edmite"}</button>
                  <button type="button" onClick={close}>{english ? "Done" : "Listo"}</button>
                </div>
              </div>
            )}
            {active === "area" && (
              <div className={styles.options}>
                <label htmlFor={panelId + "-area"}>{english ? "Find an area in Cali" : "Busca una zona de Cali"}</label>
                <input id={panelId + "-area"} className={styles.areaInput} data-autofocus type="search"
                  value={query} onChange={(event) => setQuery(event.target.value)}
                  placeholder={english ? "Search neighborhoods" : "Escribe el nombre de una zona"} />
                <div className={styles.areaOptions}>
                  {!query.trim() && (
                    <button type="button" aria-pressed={!area} onClick={() => { setArea(""); close(); }}>
                      {allAreas}{!area && <Check size={17} aria-hidden />}
                    </button>
                  )}
                  {matchingAreas.map((name) => (
                    <button key={name} type="button" aria-pressed={area === name} onClick={() => { setArea(name); close(); }}>
                      {name}{area === name && <Check size={17} aria-hidden />}
                    </button>
                  ))}
                  {query.trim() && !matchingAreas.length && <p role="status">{english ? "No matching areas." : "No encontramos esa zona."}</p>}
                </div>
              </div>
            )}
          </section>
        )}
      </form>
    </div>
  );
}

export default function HomeHero({ areas, search, onSearch }: {
  areas: string[];
  search: HeroSearch;
  onSearch: (value: HeroSearch) => void;
}) {
  const { language } = useLanguage();
  const english = language === "en";

  return (
    <HeroFrame
      titleId="home-hero-title"
      image="/img/hero-hospelia-apartamento-cali.webp"
      title={english ? "Furnished apartments" : "Apartamentos amoblados"}
      subtitle={english ? "Feel at home in Cali." : "Si\u00e9ntete en casa en Cali."}
      description={english ? "Verified stays, ready to move into." : "Alojamientos verificados y listos para habitar."}
    >
      <SearchBar key={JSON.stringify(search)} areas={areas} search={search} onSearch={onSearch} english={english} />
    </HeroFrame>
  );
}
