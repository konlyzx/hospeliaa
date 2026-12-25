"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { activateFloatingPanel, useFloatingDismiss } from "./useFloatingDismiss";
import { useLanguage } from "@/contexts/LanguageContext";
import styles from "./Chatbot.module.css";
import { areaFrom, budgetFrom, findLodgings, type CatalogPreferences } from "./chatbot-catalog";

type Intent = "catalog" | "zones" | "north" | "south" | "booking" | "price" | "amenities" | "pets" | "host" | "contact" | "fallback";
type Action = { label: string; href: string };
type Reply = { text: string; actions?: Action[] };
type Message = { id: number; question: string; intent: Intent; answer?: Reply; looking?: boolean };
type Reveal = { id: number; fraction: number };

const replies: Record<"es" | "en", Record<Intent, Reply>> = {
  es: {
    catalog: { text: "Empieza por el catálogo. Puedes filtrar por zona y presupuesto, y comparar las opciones en la ficha de cada alojamiento.", actions: [{ label: "Ver alojamientos", href: "/#propiedades" }] },
    zones: { text: "Puedes explorar el norte o el sur de Cali desde el catálogo.", actions: [{ label: "Norte de Cali", href: "/#propiedades/norte" }, { label: "Sur de Cali", href: "/#propiedades/sur" }] },
    north: { text: "Aquí puedes ver las opciones del norte de Cali que aparecen en el catálogo.", actions: [{ label: "Ver norte de Cali", href: "/#propiedades/norte" }] },
    south: { text: "Aquí puedes ver las opciones del sur de Cali que aparecen en el catálogo.", actions: [{ label: "Ver sur de Cali", href: "/#propiedades/sur" }] },
    booking: { text: "Abre la ficha del alojamiento y consulta por tus fechas. Si ya reservaste, el equipo puede ayudarte a revisar las condiciones de tu reserva.", actions: [{ label: "Ver alojamientos", href: "/#propiedades" }, { label: "Contactar al equipo", href: "/contacto" }] },
    price: { text: "El precio publicado aparece en cada ficha. Antes de reservar, confirma con el equipo el total para tus fechas y qué incluye.", actions: [{ label: "Ver de menor a mayor precio", href: "/#propiedades/menor-precio" }] },
    amenities: { text: "El mobiliario, el internet y otros servicios dependen del alojamiento. Revisa su ficha y confirma con el equipo lo que necesitas antes de reservar.", actions: [{ label: "Ver alojamientos", href: "/#propiedades" }] },
    pets: { text: "La política de mascotas puede variar por alojamiento. Consulta con el equipo indicando la propiedad y el tipo de mascota.", actions: [{ label: "Contactar al equipo", href: "/contacto" }] },
    host: { text: "En Hazte anfitrión puedes compartir los datos de tu propiedad para que el equipo revise tu solicitud.", actions: [{ label: "Hazte anfitrión", href: "/hazte-anfitrion" }] },
    contact: { text: "Puedes hablar con el equipo por WhatsApp o ver todos los canales de contacto.", actions: [{ label: "Abrir WhatsApp", href: "https://wa.me/573017546634" }, { label: "Ver contacto", href: "/contacto" }] },
    fallback: { text: "No tengo una respuesta segura para esa consulta. Prueba con «precios», «zonas» o «reservas», o pregunta al equipo de Hospelia.", actions: [{ label: "Contactar al equipo", href: "/contacto" }] },
  },
  en: {
    catalog: { text: "Start with the catalog. You can filter by area or budget and compare options on their listing pages.", actions: [{ label: "Browse properties", href: "/#propiedades" }] },
    zones: { text: "You can browse listings in the north or south of Cali.", actions: [{ label: "North Cali", href: "/#propiedades/norte" }, { label: "South Cali", href: "/#propiedades/sur" }] },
    north: { text: "Here are the listings in the north of Cali.", actions: [{ label: "Browse North Cali", href: "/#propiedades/norte" }] },
    south: { text: "Here are the listings in the south of Cali.", actions: [{ label: "Browse South Cali", href: "/#propiedades/sur" }] },
    booking: { text: "Open the listing and ask about your dates. If you've already booked, the team can help you check your booking terms.", actions: [{ label: "Browse properties", href: "/#propiedades" }, { label: "Contact the team", href: "/contacto" }] },
    price: { text: "Check the advertised price on the listing. Before booking, confirm the total for your dates and what it includes.", actions: [{ label: "Browse by lowest price", href: "/#propiedades/menor-precio" }] },
    amenities: { text: "Furnishings, Wi-Fi and other amenities vary by listing. Check the property details and confirm what you need before booking.", actions: [{ label: "Browse properties", href: "/#propiedades" }] },
    pets: { text: "Pet policies depend on the property. Tell the team which listing you’re considering and what kind of pet you have.", actions: [{ label: "Contact the team", href: "/contacto" }] },
    host: { text: "Share your property information on the host page and the team will review your request.", actions: [{ label: "Become a host", href: "/hazte-anfitrion" }] },
    contact: { text: "You can reach the team on WhatsApp or view all contact options.", actions: [{ label: "Open WhatsApp", href: "https://wa.me/573017546634" }, { label: "Contact options", href: "/contacto" }] },
    fallback: { text: "I don’t have a reliable answer for that. Try asking about prices, areas or bookings, or contact the Hospelia team.", actions: [{ label: "Contact the team", href: "/contacto" }] },
  },
};

function findIntent(question: string): Intent {
  const query = question.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/\b(mascot\w*|perr\w*|gat\w*|pets?|dogs?|cats?)\b/.test(query)) return "pets";
  if (/\b(whatsapp|contact\w*|asesor\w*|telefono|llamar|correo|email|phone)\b/.test(query)) return "contact";
  if (/\b(anfitrion\w*|publicar|anunciar|host|hosting)\b/.test(query)) return "host";
  if (/\b(preci\w*|cuanto|cost\w*|presupuesto|prices?|budget)\b/.test(query)) return "price";
  if (/\b(servicio\w*|amoblado\w*|internet|wifi|parqueadero|parking|amenities)\b/.test(query)) return "amenities";
  if (/\b(reserv\w*|disponib\w*|fecha\w*|cancel\w*|visit\w*|book\w*|dates?|availab\w*)\b/.test(query)) return "booking";
  if (/\b(norte|north)\b/.test(query)) return "north";
  if (/\b(sur|south)\b/.test(query)) return "south";
  if (/\b(zona\w*|barri\w*|ubicac\w*|donde|area\w*|neighborhood\w*|location\w*)\b/.test(query)) return "zones";
  if (/\b(alojamiento\w*|apartamento\w*|catalogo|alquiler|rent\w*|apartments?|catalog|propiedad\w*|listings?)\b/.test(query)) return "catalog";
  return "fallback";
}

function Mascot() {
  const [failed, setFailed] = useState(false);
  return <span className={styles.avatar} aria-hidden="true">
    {failed ? "H" : <Image src="/img/home/hospelia-quokka.webp" alt="" width={56} height={56} unoptimized onError={() => setFailed(true)} />}
  </span>;
}

export default function Chatbot() {
  const { language } = useLanguage();
  const en = language === "en";
  const id = useId();
  const pathname = usePathname();
  const panel = useRef<HTMLElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const sequence = useRef(0);
  const controller = useRef<AbortController | null>(null);
  const preferences = useRef<CatalogPreferences | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const pending = reveal !== null;
  const pendingId = reveal?.id;
  const lastMessage = messages.at(-1);
  const currentReply = pending && lastMessage && !lastMessage.looking ? (lastMessage.answer ?? replies[en ? "en" : "es"][lastMessage.intent]).text : "";
  const suggested: { label: string; intent: Intent }[] = [
    { label: en ? "Browse properties" : "Buscar alojamiento", intent: "catalog" },
    { label: en ? "Areas of Cali" : "Zonas de Cali", intent: "zones" },
    { label: en ? "How do I book?" : "¿Cómo reservo?", intent: "booking" },
  ];

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => closeButton.current?.focus({ preventScroll: true }));
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open, reveal]);

  useEffect(() => {
    if (!open || pendingId === undefined || !currentReply) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = 0;
    function finish() {
      setReveal(null);
      setAnnouncement(currentReply);
    }
    if (reduce) {
      timer = window.setTimeout(finish, 120);
    } else {
      timer = window.setTimeout(() => {
        let step = 0;
        const steps = Math.max(6, Math.min(14, Math.ceil(currentReply.length / 14)));
        function next() {
          if (++step >= steps) { finish(); return; }
          setReveal({ id: pendingId!, fraction: step / steps });
          timer = window.setTimeout(next, 60);
        }
        next();
      }, 440);
    }
    return () => window.clearTimeout(timer);
  }, [open, pendingId, currentReply]);

  function close(restoreFocus = true) {
    setOpen(false);
    setReveal(null);
    setAnnouncement("");
    if (restoreFocus) launcher.current?.focus({ preventScroll: true });
  }

  useFloatingDismiss("assistant", open, launcher, panel, close);
  useEffect(() => { setOpen(false); setReveal(null); setAnnouncement(""); }, [pathname]);

  function toggle() {
    if (open) return close();
    activateFloatingPanel("assistant");
    setOpen(true);
  }

  function send(question: string, intent?: Intent) {
    const text = question.trim();
    if (!text || pending) return;
    const next = intent ?? findIntent(text);
    const askingCatalog = next === "catalog" || next === "north" || next === "south";
    const zone = areaFrom(text);
    const budget = budgetFrom(text);
    const current = preferences.current;
    const followUp = Boolean(current && (zone || budget || next === "fallback"));
    const areaQuestion = en ? "What part of Cali would you like to stay in? Tell me a neighborhood, north or south, or say anywhere." : "¿En qué zona de Cali te gustaría quedarte? Dime el barrio, norte o sur, o si te sirve cualquier zona.";
    const suppliedArea = Boolean(zone || (next === "north" || next === "south"));
    const looking = (askingCatalog && suppliedArea) || (followUp && (Boolean(current?.area || zone) || (next === "fallback" && !budget))) || (askingCatalog && next === "catalog" && /\b(en|in)\s+\S+/i.test(text));
    if (askingCatalog || followUp) {
      preferences.current = { ...current, ...(zone ? { area: zone } : {}), ...(budget ? { budget } : {}) };
    }
    const message: Message = {
      id: ++sequence.current, question: text, intent: next,
      looking,
      answer: !looking && (askingCatalog || followUp) ? { text: areaQuestion } : undefined,
    };
    setMessages((previous) => [...previous.slice(-19), message]);
    setInput("");
    setAnnouncement(en ? "Preparing a reply." : "Preparando respuesta.");
    setReveal({ id: message.id, fraction: 0 });
    if (!looking) return;
    const request = new AbortController();
    controller.current?.abort();
    controller.current = request;
    const prefs = preferences.current ?? {};
    const update = (answer: Reply) => setMessages(previous => previous.map(row => row.id === message.id ? { ...row, looking: false, answer } : row));
    void findLodgings(prefs, text, AbortSignal.any([request.signal, AbortSignal.timeout(8500)]))
      .then(({ area, results }) => {
        if (request.signal.aborted) return;
        if (!area) {
          update({ text: areaQuestion });
          return;
        }
        preferences.current = { ...prefs, area };
        const areaName = { cali: "Cali", norte: en ? "North Cali" : "el norte de Cali", sur: en ? "South Cali" : "el sur de Cali" }[area] ?? area;
        const confirm = en ? "Confirm availability on the property page." : "Confirma la disponibilidad en la ficha.";
        const prompt = !prefs.budget ? (en ? "What's your maximum monthly budget in COP?" : "¿Cuál es tu presupuesto máximo mensual en pesos colombianos?")
          : (en ? "Would you like to try a different area or budget?" : "¿Quieres probar con otra zona o ajustar tu presupuesto?");
        update(results.length ? {
          text: (en ? "Here are a few listings I found in " : "Encontré estas opciones en ") + areaName + ". " + confirm + " " + prompt,
          actions: results,
        } : {
          text: (en ? "I didn't find matching listings in " : "No encontré coincidencias en ") + areaName + (prefs.budget ? (en ? " within that budget. " : " dentro de ese presupuesto. ") : ". ") + prompt,
          actions: [{ label: en ? "Browse the catalog" : "Ver todo el catálogo", href: "/#propiedades" }],
        });
      }).catch(() => {
        if (!request.signal.aborted) update({
          text: en ? "I couldn’t load listings just now. Try the catalog or contact the team." : "No pude cargar los alojamientos en este momento. Puedes abrir el catálogo o contactar al equipo.",
          actions: [{ label: en ? "Browse the catalog" : "Abrir catálogo", href: "/#propiedades" }],
        });
      });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(input);
  }

  function onAction(href: string) {
    if (!href.startsWith("/")) return;
    // Native fragment navigation also works on the current page.
    setOpen(false);
  }

  return (
    <>
      <button ref={launcher} type="button" className={styles.launcher} data-floating-shortcut
        aria-expanded={open} aria-controls={id}
        aria-label={open ? (en ? "Close Hospelia assistant" : "Cerrar asistente de Hospelia") : (en ? "Open Hospelia assistant" : "Abrir asistente de Hospelia")}
        onClick={toggle}>
        {open ? <X size={21} aria-hidden /> : <Mascot />}
      </button>
      <section ref={panel} id={id} role="dialog" aria-labelledby={id + "-title"} className={styles.panel}
          data-open={open} aria-hidden={!open} inert={!open}>
          <header className={styles.header}>
            <span className={styles.mark}><Mascot /></span>
            <div>
              <h2 id={id + "-title"}>{en ? "Hospelia Assistant" : "Asistente de Hospelia"}</h2>
              <p>{en ? "Automated help" : "Guía automática"}</p>
            </div>
            <button ref={closeButton} type="button" className={styles.iconButton}
              aria-label={en ? "Close chat" : "Cerrar chat"} onClick={() => close()}><X size={20} aria-hidden /></button>
          </header>
          <div ref={log} className={styles.log} role="log" aria-live="off" aria-label={en ? "Conversation" : "Conversación"}>
            <div className={styles.answer}>
              {en ? "Hi. I can help you browse stays in Cali, understand how to book or find the right contact." : "Hola. Puedo orientarte para buscar alojamiento en Cali, consultar cómo reservar o contactar al equipo."}
            </div>
            {messages.map(({ id: messageId, question, intent, answer, looking }) => {
              const reply = answer ?? replies[en ? "en" : "es"][intent];
              const active = reveal?.id === messageId || looking;
              const words = reply.text.split(" ");
              const preview = active ? words.slice(0, Math.max(1, Math.ceil(words.length * (reveal?.fraction ?? 0)))).join(" ") : reply.text;
              return (
                <div className={styles.exchange} key={messageId}>
                  <p className={styles.question}>{question}</p>
                  <div className={styles.answer}>
                    <p aria-hidden={active || undefined}>
                      {active && (reveal?.fraction ?? 0) === 0 ? (
                        <span className={styles.preparing}>
                          <span className={styles.dots}><i /><i /><i /></span>
                          {en ? "Preparing a reply" : "Preparando respuesta"}
                        </span>
                      ) : preview}
                    </p>
                    {!active && reply.actions?.map(({ label, href }) => (
                      <a key={href} className={styles.action} href={href}
                        target={href.startsWith("https://") ? "_blank" : undefined}
                        rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
                        onClick={() => onAction(href)}>
                        {label}<ArrowUpRight size={14} aria-hidden />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <span role="status" aria-atomic="true" style={{ position: "absolute", width: 1, height: 1, maxWidth: 1, maxHeight: 1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", clipPath: "inset(50%)", whiteSpace: "nowrap", margin: -1, padding: 0, border: 0 }}>{announcement}</span>
          <div className={styles.bottom}>
            {messages.length === 0 && (
              <div className={styles.suggestions} aria-label={en ? "Suggested questions" : "Preguntas sugeridas"}>
                {suggested.map(({ intent, label }) => <button key={intent} type="button" onClick={() => send(label, intent)}>{label}</button>)}
              </div>
            )}
            <form onSubmit={submit} className={styles.form}>
              <input aria-label={en ? "Your question" : "Tu pregunta"} placeholder={en ? "Write a question" : "Escribe una pregunta"}
                value={input} onChange={(event) => setInput(event.target.value)} maxLength={280} autoComplete="off" />
              <button type="submit" disabled={!input.trim() || pending} aria-label={en ? "Send question" : "Enviar pregunta"}><ArrowUp size={19} aria-hidden /></button>
            </form>
            <a className={styles.contact} href="/contacto" onClick={() => onAction("/contacto")}>
              {en ? "Talk to the Hospelia team" : "Hablar con el equipo"}
              <ArrowUpRight size={13} aria-hidden />
            </a>
          </div>
      </section>
    </>
  );
}
