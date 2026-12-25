import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./HomeHero.module.css";

export default function HeroFrame({ titleId, image, title, subtitle, description, children }: {
  titleId: string;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.frame} aria-labelledby={titleId}>
      <div className={styles.scene} aria-hidden="true">
        <Image src={image} alt="" fill sizes="100vw" preload className={styles.photo} />
      </div>
      <div className={styles.heading}>
        <h1 id={titleId}><strong>{title}</strong><span>{subtitle}</span></h1>
        <p>{description}</p>
      </div>
      {children}
    </section>
  );
}
