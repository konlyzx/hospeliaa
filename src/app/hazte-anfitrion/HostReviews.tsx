"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import styles from "./HostReviews.module.css";

const googleReviews = "https://www.google.com/maps/place/Hospelia+Alquiler+de+apartamentos+vacacionales+en+cali/data=!4m8!3m7!1s0x8e30a1b5807e40ab:0x815fbeb811c63594!8m2!3d3.387049!4d-76.5392475!9m1!1b1!16s%2Fg%2F11lkz88y33";
// Review excerpts and translations supplied from the public listing.
const reviews = [
  {
    "author": "Yolanda Valencia Ramirez",
    "stars": 5,
    "note": "Extracto de Google Maps",
    "excerpt": "¡Increíble experiencia con Hospelia! Alquilé un hermoso apartamento para mi estancia en Cali y quedé muy satisfecha. Desde la facilidad de reserva hasta la atención impecable del equipo, todo fue perfecto. La propiedad era exactamente como…"
  },
  {
    "author": "Martha Zuñiga",
    "stars": 5,
    "note": "Reseña en Google Maps",
    "excerpt": "Me hospedó hace poco, me encantó . La atención por parte del personal de hospelia excelente. Los recomiendo."
  },
  {
    "author": "Daniel Alexander Trujillo Zuñiga",
    "stars": 5,
    "note": "Reseña en Google Maps",
    "excerpt": "Me gusto mucho el apartamento donde me hospedé con mi familia, buen servicio, los recomiendo."
  },
  {
    "author": "Gregorio Quintero",
    "stars": 5,
    "note": "Reseña en Google Maps · Editada",
    "excerpt": "Excelentes alojamientos en Cali, este fue uno de los alojamientos que reservè y fue tal cual en las fotos, ademas que muy agradable la zona y el barrio"
  },
  {
    "author": "Tatiana Meneses",
    "stars": 5,
    "note": "Extracto de Google Maps",
    "excerpt": "muy grata la experiencia en el apartamento, excelente atención y buen servicio al cliente, los recomiendo 👌🏼…"
  },
  {
    "author": "Angelica Morales",
    "stars": 5,
    "note": "Reseña en Google Maps",
    "excerpt": "Me encanto la experiencia que viví con Hospelia"
  },
  {
    "author": "Joan Mendoza",
    "stars": 5,
    "note": "Reseña en Google Maps",
    "excerpt": "Todo me gusto. 100% recomendado"
  },
  {
    "author": "Stephania Abadia Palacios",
    "stars": 5,
    "note": "Reseña en Google Maps",
    "excerpt": "Excelente servicio."
  },
  {
    "author": "Sonia Sepulveda Rodriguez",
    "stars": 5,
    "note": "Reseña en Google Maps",
    "excerpt": "Excelente servicio"
  },
  {
    "author": "Francesco Flore",
    "stars": 5,
    "note": "Extracto · Traducido por Google del italiano",
    "excerpt": "¡Nuestra experiencia con Hospelia fue extraordinaria! Tuvimos una estancia inolvidable en Cali. La plataforma facilitó y agilizó la reserva de alojamiento. La casa en la que nos alojamos era excepcional: limpia, bien amueblada y equipada…"
  }
];

export default function HostReviews() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [play, setPlay] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlay(!motion.matches);
    update();
    motion.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .4 });
    if (root.current) observer.observe(root.current);
    return () => { observer.disconnect(); motion.removeEventListener("change", update); };
  }, []);

  const running = play && inView && !hovered && !focused;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % reviews.length), 6500);
    return () => window.clearInterval(timer);
  }, [running]);

  function step(by: number) {
    setPlay(false);
    setActive(index => (index + by + reviews.length) % reviews.length);
  }

  return (
    <section ref={root} aria-labelledby="host-reviews-title" className={styles.section}>
      <header className={styles.heading}>
        <h2 id="host-reviews-title">Reseñas de Hospelia en Google</h2>
        <p className={styles.rating}>
          <Star size={17} fill="currentColor" aria-hidden="true" />
          <strong>4,3 de 5</strong><span>·</span><span>15 reseñas en Google Maps</span>
        </p>
      </header>
      <div role="region" aria-roledescription="carrusel" aria-label="Extractos de opiniones en Google"
        className={styles.card}
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
        <div className={styles.viewport} aria-live={running ? "off" : "polite"}>
          <div className={styles.track} style={{ transform: "translateX(-" + active * 100 + "%)" }}>
            {reviews.map(({ author, stars, excerpt, note }, index) => (
              <article key={author} className={styles.slide} aria-roledescription="diapositiva"
                aria-hidden={index !== active} inert={index !== active} aria-label={`Reseña ${index + 1} de ${reviews.length}`}>
                <div className={styles.author}>
                  <span className={styles.initial} aria-hidden="true">{author.slice(0, 1)}</span>
                  <div><h3>{author}</h3><p>{note}</p></div>
                </div>
                <div className={styles.stars} aria-label={stars + " de 5 estrellas"} role="img">
                  {Array.from({ length: stars }, (_, i) => <Star key={i} size={15} fill="currentColor" aria-hidden="true" />)}
                </div>
                <blockquote>“{excerpt}”</blockquote>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.footer}>
          <a href={googleReviews} target="_blank" rel="noopener noreferrer">
            Ver todas las reseñas en Google <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <div className={styles.controls}>
            <button type="button" aria-label={play ? "Pausar reseñas" : "Reproducir reseñas"} onClick={() => setPlay(value => !value)}>
              {play ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
            </button>
            <button type="button" aria-label="Reseña anterior" onClick={() => step(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
            <span aria-hidden="true">{active + 1} / {reviews.length}</span>
            <button type="button" aria-label="Reseña siguiente" onClick={() => step(1)}><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
