"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Users, ArrowUpRight, Plus, Minus } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { bookingError, bookingMessage, colombiaToday, dayAfter } from "@/lib/property-facts";
import BookingCalendar, { compactDate } from "./BookingCalendar";
import styles from "./PropertyBooking.module.css";

const whatsapp = "https://wa.me/573017546634";
type Field = "arrival" | "departure" | "guests";
const fields: Field[] = ["arrival", "departure", "guests"];
const labels = { arrival: "Llegada", departure: "Salida", guests: "Huéspedes" };

export default function PropertyBooking({ title, id, price, period, rent }: {
  title: string;
  id: number;
  price?: string;
  period?: string;
  rent: boolean;
}) {
  const [today, setToday] = useState("");
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("1");
  const [open, setOpen] = useState<Field | null>(null);
  const [error, setError] = useState("");
  const [above, setAbove] = useState(false);
  const dock = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const activeTrigger = useRef<Field | null>(null);
  const panelId = useId();
  const noteId = useId();
  useEffect(() => setToday(colombiaToday()), []);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!dock.current?.contains(event.target as Node)) setOpen(null);
    };
    const place = () => {
      const bounds = dock.current?.getBoundingClientRect();
      const panel = popup.current;
      if (!bounds || !panel) return;
      const needed = panel.offsetHeight + 12;
      setAbove(window.innerHeight - bounds.bottom < needed && bounds.top >= needed);
    };
    const frame = requestAnimationFrame(place);
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, { passive: true });
    const observer = new ResizeObserver(place);
    if (popup.current) observer.observe(popup.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place);
    };
  }, [open]);

  const inquiry = `Hola, quisiera consultar por ${title} (ID: ${id}).`;
  const count = Number(guests);
  const safeCount = Number.isSafeInteger(count) && count > 0 ? count : 1;
  const dateFor = { arrival, departure };
  const display = {
    arrival: arrival ? compactDate(arrival) : "Seleccionar fecha",
    departure: departure ? compactDate(departure) : "Seleccionar fecha",
    guests: safeCount + (safeCount === 1 ? " huésped" : " huéspedes"),
  };

  function show(field: Field) {
    activeTrigger.current = field;
    setToday(colombiaToday());
    setOpen(field);
  }

  function close() {
    setOpen(null);
    if (activeTrigger.current) {
      dock.current?.querySelector<HTMLButtonElement>(`[data-trigger="${activeTrigger.current}"]`)?.focus({ preventScroll: true });
    }
  }

  function chooseDate(value: string) {
    setError("");
    if (open === "arrival") {
      setArrival(value);
      if (!departure || departure <= value) {
        setDeparture("");
        show("departure");
        return;
      }
    } else setDeparture(value);
    close();
  }

  function changeGuests(by: number) {
    setGuests(previous => {
      const current = Number(previous);
      const starting = Number.isSafeInteger(current) && current > 0 ? current : 1;
      const next = Math.max(1, starting + by);
      return Number.isSafeInteger(next) ? String(next) : previous;
    });
    setError("");
  }

  return (
    <aside className={styles.card} aria-labelledby="booking-title">
      <header>
        <p className={styles.eyebrow}>{price ? "Precio anunciado" : "Precio por consultar"}</p>
        {price && <p className={styles.price}>{price}{period && <span> / {period}</span>}</p>}
        <h2 id="booking-title">{rent ? "Consulta tu estadía" : "Consulta por esta propiedad"}</h2>
      </header>
      {rent ? (
        <form action={whatsapp} method="get" target="_blank" rel="noopener noreferrer" noValidate
          aria-describedby={noteId}
          onSubmit={(event) => {
            const current = colombiaToday();
            const reason = bookingError(arrival, departure, guests, current);
            if (reason) {
              event.preventDefault();
              setError(reason);
              show(!arrival || arrival < current ? "arrival" : !departure || departure <= arrival ? "departure" : "guests");
            } else {
              setOpen(null);
            }
          }}>
          <div ref={dock} className={styles.dock}
            onKeyDown={(event) => {
              if (event.key === "Escape" && open) { event.preventDefault(); close(); }
            }}
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(null);
            }}>
            <div className={styles.fields}>
              {fields.map(field => (
                <button type="button" key={field} data-trigger={field} className={styles.field}
                    aria-expanded={open === field} aria-controls={open === field ? panelId : undefined}
                    onClick={() => open === field ? close() : show(field)}>
                  <span className={styles.fieldText}>
                    <span className={styles.label}>{labels[field]}</span>
                    <span className={styles.summary}>{display[field]}</span>
                  </span>
                  {field === "guests" && <Users size={17} aria-hidden="true" />}
                </button>
              ))}
            </div>
            {open && today && (
              <div id={panelId} ref={popup} role="group" aria-label={"Configurar " + labels[open].toLowerCase()}
                className={styles.panel} data-above={above}>
                {open === "guests" ? (
                  <>
                    <div className={styles.guestRow}>
                      <label htmlFor={panelId + "-guests"}>Huéspedes</label>
                      <div className={styles.counter}>
                        <button type="button" className={styles.iconButton} aria-label="Quitar un huésped"
                          disabled={safeCount === 1} onClick={() => changeGuests(-1)}><Minus size={17} aria-hidden="true" /></button>
                        <input id={panelId + "-guests"} type="number" inputMode="numeric" value={guests} min={1} step={1}
                          onChange={(event) => { setGuests(event.currentTarget.value); setError(""); }}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") { event.preventDefault(); if (count === safeCount) close(); }
                          }} />
                        <button type="button" className={styles.iconButton} aria-label="Añadir un huésped"
                          onClick={() => changeGuests(1)}><Plus size={17} aria-hidden="true" /></button>
                      </div>
                    </div>
                    <button className={styles.panelDone} type="button" disabled={count !== safeCount} onClick={close}>Listo</button>
                  </>
                ) : (
                  <BookingCalendar key={open} label={labels[open]} value={dateFor[open]}
                    min={open === "departure" ? dayAfter(arrival && arrival >= today ? arrival : today) : today}
                    choose={chooseDate} />
                )}
              </div>
            )}
          </div>
          <input type="hidden" name="text" value={bookingMessage(title, id, arrival, departure, guests)} />
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button type="submit" className={styles.submit}>
            <FaWhatsapp size={19} aria-hidden="true" />Solicitar reserva
          </button>
          <p id={noteId} className={styles.note}>
            Se abre WhatsApp con tu solicitud lista para enviar. El equipo confirma disponibilidad, horarios y condiciones.
          </p>
        </form>
      ) : (
        <a className={styles.submit} href={whatsapp + "?text=" + encodeURIComponent(inquiry)} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp size={19} aria-hidden="true" />Consultar por WhatsApp
        </a>
      )}
      <a className={styles.phone} href="tel:+573017546634">Llamar a Hospelia <ArrowUpRight size={15} aria-hidden="true" /></a>
    </aside>
  );
}
