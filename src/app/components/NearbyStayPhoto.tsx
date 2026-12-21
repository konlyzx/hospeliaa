"use client";

import { useState } from "react";
import styles from "./NearbyStays.module.css";

export default function NearbyStayPhoto({ sources }: { sources: string[] }) {
  const [current, setCurrent] = useState(0);
  return (
    <div className={styles.photo}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={sources[current]} alt="" loading="lazy" decoding="async"
        onError={() => setCurrent(index => index < sources.length - 1 ? index + 1 : index)} />
    </div>
  );
}
