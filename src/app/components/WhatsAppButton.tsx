"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackWhatsAppConversion } from "@/utils/googleAds";
import { activateFloatingPanel, useFloatingDismiss } from "./useFloatingDismiss";
import styles from "./WhatsAppButton.module.css";

const whatsappLink = "https://wa.me/573017546634?text=" + encodeURIComponent("Hola, me interesa consultar por un alojamiento de Hospelia en Cali.");

export default function WhatsAppButton() {
  const { language } = useLanguage();
  const en = language === "en";
  const id = useId();
  const pathname = usePathname();
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  function close(restoreFocus = true) {
    setOpen(false);
    if (restoreFocus) launcher.current?.focus({ preventScroll: true });
  }

  useFloatingDismiss("whatsapp", open, launcher, panel, close);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => closeButton.current?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => { setOpen(false); }, [pathname]);

  function toggle() {
    if (open) return close();
    activateFloatingPanel("whatsapp");
    setOpen(true);
  }

  return (
    <>
      <button ref={launcher} type="button" className={styles.launcher} data-floating-shortcut
        onClick={toggle} aria-expanded={open} aria-controls={id}
        aria-label={open ? (en ? "Close WhatsApp options" : "Cerrar opciones de WhatsApp") : (en ? "Contact on WhatsApp" : "Contactar por WhatsApp")}>
        {open ? <X size={22} aria-hidden /> : <FaWhatsapp size={25} aria-hidden />}
      </button>
      <section ref={panel} id={id} className={styles.panel} role="dialog" aria-labelledby={id + "-title"}
        data-open={open} aria-hidden={!open} inert={!open}>
        <header>
          <span className={styles.mark}><FaWhatsapp size={20} aria-hidden /></span>
          <h2 id={id + "-title"}>{en ? "Hospelia on WhatsApp" : "Hospelia por WhatsApp"}</h2>
          <button ref={closeButton} type="button" className={styles.close}
            aria-label={en ? "Close WhatsApp panel" : "Cerrar panel de WhatsApp"} onClick={() => close()}><X size={20} aria-hidden /></button>
        </header>
        <p>{en ? "Ask our team about a stay, availability or an existing booking." : "Consulta con el equipo por un alojamiento, disponibilidad o una reserva."}</p>
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={() => { close(false); trackWhatsAppConversion(whatsappLink); }}>
          {en ? "Open WhatsApp" : "Abrir WhatsApp"}<ArrowUpRight size={16} aria-hidden />
        </a>
      </section>
    </>
  );
}
