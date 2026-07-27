"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const banners = [
  "/img/banners/banner-apartamentos-amoblados.png",
  "/img/banners/banner-sientete-casa.png",
  "/img/banners/banner-encuentra-cali.png",
];

export default function BlogHero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % banners.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative overflow-hidden text-white h-[300px] sm:h-[340px] mt-20">
      {/* Background images with crossfade */}
      {banners.map((src, index) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
          style={{ opacity: index === current ? 1 : 0 }}
        >
          <Image
            src={src}
            alt=""
            fill
            className="object-cover object-center"
            priority={index === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Dark blue overlay — consistent for all viewports */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-blue-800/50 to-indigo-900/40" />

      {/* Content */}
      <div className="relative z-10 h-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-[700px]">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight drop-shadow-lg">
            Blog de apartamentos<br className="hidden sm:block" /> amoblados en Cali
          </h1>

          <p className="mt-3 text-base sm:text-lg text-white/95 max-w-[600px] drop-shadow-md">
            Guías sobre dónde hospedarte en Cali, alquiler por días, zonas recomendadas y consejos para una estadía segura.
          </p>

          <div className="mt-5 flex flex-row gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-white text-blue-700 text-sm font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
            >
              Ver alojamientos
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center px-5 py-2.5 border border-white/70 text-white text-sm font-semibold rounded-lg hover:bg-white/15 transition-colors backdrop-blur-sm shadow-lg"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 shadow-md ${
              index === current
                ? "w-7 bg-white"
                : "w-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
