"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./PropertyBooking.module.css";

const toDate = (date: string) => new Date(date + "T00:00:00Z");
const iso = (date: Date) => date.toISOString().slice(0, 10);
const moveDays = (value: string, amount: number) => {
  const date = toDate(value);
  date.setUTCDate(date.getUTCDate() + amount);
  return iso(date);
};
const moveMonth = (value: string, amount: number) => {
  const date = toDate(value);
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + amount);
  return iso(date);
};
const monthStart = (value: string) => value.slice(0, 7) + "-01";
const monthFormat = new Intl.DateTimeFormat("es-CO", { month: "long", year: "numeric", timeZone: "UTC" });
const dayFormat = new Intl.DateTimeFormat("es-CO", { dateStyle: "full", timeZone: "UTC" });
const weekdays = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

export function compactDate(value: string) {
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(toDate(value));
}

export default function BookingCalendar({ label, value, min, choose }: {
  label: string;
  value: string;
  min: string;
  choose: (date: string) => void;
}) {
  const initial = value && value >= min ? value : min;
  const [month, setMonth] = useState(monthStart(initial));
  const [focused, setFocused] = useState(initial);
  const [focusVersion, setFocusVersion] = useState(0);
  const dayRef = useRef<HTMLButtonElement>(null);
  const offset = (toDate(month).getUTCDay() + 6) % 7;
  const days = (toDate(moveMonth(month, 1)).getTime() - toDate(month).getTime()) / 86400000;

  useEffect(() => {
    const frame = requestAnimationFrame(() => dayRef.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [focusVersion]);

  function monthChange(by: number) {
    const target = moveMonth(month, by);
    if (target < monthStart(min)) return;
    setMonth(target);
    setFocused(target < min ? min : target);
  }

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, day: string) {
    const shift: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let target: string;
    if (Object.hasOwn(shift, event.key)) target = moveDays(day, shift[event.key]);
    else if (event.key === "Home" || event.key === "End") {
      const weekday = (toDate(day).getUTCDay() + 6) % 7;
      target = moveDays(day, (event.key === "Home" ? 0 : 6) - weekday);
    } else return;
    event.preventDefault();
    if (target < min) target = min;
    setMonth(monthStart(target));
    setFocused(target);
    setFocusVersion(number => number + 1);
  }

  return (
    <>
      <div className={styles.calendarTop}>
        <button className={styles.iconButton} type="button" aria-label="Mes anterior" onClick={() => monthChange(-1)}
          disabled={month <= monthStart(min)}><ChevronLeft size={18} aria-hidden="true" /></button>
        <p aria-live="polite">{monthFormat.format(toDate(month))}</p>
        <button className={styles.iconButton} type="button" aria-label="Mes siguiente" onClick={() => monthChange(1)}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.days} role="group" aria-label={"Calendario de " + label.toLowerCase()}>
        {weekdays.map(day => <span key={day} className={styles.weekday} aria-hidden="true">{day}</span>)}
        {Array.from({ length: offset }, (_, index) => <span key={"space" + index} aria-hidden="true" />)}
        {Array.from({ length: days }, (_, index) => {
          const date = moveDays(month, index);
          return (
            <button key={date} ref={date === focused ? dayRef : undefined} data-booking-date={date} type="button"
              className={styles.day} disabled={date < min} tabIndex={focused === date ? 0 : -1}
              aria-label={dayFormat.format(toDate(date))} aria-pressed={value === date}
              onClick={() => choose(date)} onKeyDown={event => handleKeys(event, date)}>
              {index + 1}
            </button>
          );
        })}
      </div>
    </>
  );
}
