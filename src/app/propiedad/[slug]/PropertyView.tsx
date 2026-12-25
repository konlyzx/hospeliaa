"use client";

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { propertyPhotos } from "@/lib/property-photos";
import { useFavorites } from "@/lib/favorites";
import Footer from '@/app/components/Footer';
import { motion } from 'framer-motion';
import type { WasiProperty } from '@/services/wasi';
import { cleanDescription } from '@/utils/textUtils';
import PropertyPhotoViewer from "@/app/components/PropertyPhotoViewer";
import PropertyBooking from '@/app/components/PropertyBooking';
import { featureLabels, furnishedStatus, positiveNumber, wasiFlag } from '@/lib/property-facts';
import { FaCheckCircle, FaShare, FaHeart, FaMapMarkerAlt, FaBed, FaBath, FaRegHeart, FaArrowLeft } from 'react-icons/fa';

interface PropertyViewProps {
  property: WasiProperty;
  children?: React.ReactNode;
}

export default function PropertyView({ property, children }: PropertyViewProps) {
  const router = useRouter();

  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const { favorites, toggleFavorite } = useFavorites();

  const allImages = useMemo(() => propertyPhotos(property), [property]);
  const isRent = wasiFlag(property.for_rent) === "yes";
  const isSale = wasiFlag(property.for_sale) === "yes";
  const internal = featureLabels(property.features?.internal);
  const external = featureLabels(property.features?.external);
  const furnished = furnishedStatus(property.furnished, cleanDescription(property.title), [...internal, ...external]);
  const beds = positiveNumber(property.bedrooms);
  const baths = positiveNumber(property.bathrooms);
  const area = positiveNumber(property.area);
  const built = positiveNumber(property.built_area);
  const floor = positiveNumber(property.floor);
  const parking = positiveNumber(property.garages);
  const amount = isRent ? positiveNumber(property.rent_price) : isSale ? positiveNumber(property.sale_price) : undefined;
  const price = amount ? new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: /^[A-Z]{3}$/.test(property.iso_currency || '') ? property.iso_currency : 'COP',
    maximumFractionDigits: 0,
  }).format(amount) : undefined;
  const rentTerm = property.rents_type_label?.trim().toLowerCase();
  const period = isRent && price ? (/^(monthly|mensual)$/.test(rentTerm || '') ? "mes"
    : /^(daily|diario|diaria|por día)$/.test(rentTerm || '') ? "día"
    : /^(weekly|semanal)$/.test(rentTerm || '') ? "semana" : undefined) : undefined;
  const operation = isRent && isSale ? 'Renta y venta' : isRent ? 'Renta' : isSale ? 'Venta' : 'Propiedad';
  const details = [
    ...(area ? [{ title: "Área total", value: area + " m²" }] : []),
    ...(built ? [{ title: "Área construida", value: built + " m²" }] : []),
    ...(floor && Number.isInteger(floor) ? [{ title: "Piso", value: floor }] : []),
    ...(parking && Number.isInteger(parking) ? [{ title: "Parqueaderos", value: parking }] : []),
    ...(furnished ? [{ title: "Amoblado", value: furnished === "yes" ? "Sí" : "No" }] : []),
  ];
  const amenityGroups = [{ title: "Internas", items: internal }, { title: "Externas", items: external }].filter(({items}) => items.length);
  const amenityCount = amenityGroups.reduce((count, { items }) => count + items.length, 0);

  const handleImageError = (
    event: React.SyntheticEvent<HTMLImageElement>,
    fallbackSrc: string
  ) => {
    if (!event.currentTarget.src.includes(fallbackSrc)) {
      event.currentTarget.src = fallbackSrc;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-8">
        {/* Back Button */}
        <button 
          onClick={() => {
            if (window.history.length > 1 && document.referrer.startsWith(window.location.origin + "/")) {
              window.history.back();
            } else {
              router.push("/#propiedades");
            }
          }}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors mb-6 group cursor-pointer"
        >
          <FaArrowLeft className="text-sm group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Volver</span>
        </button>

        {/* Title Header */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-2">
                {cleanDescription(property.title)}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                <div className="flex items-center font-medium">
                  <FaMapMarkerAlt className="mr-1.5 text-gray-500" />
                  <span className="underline decoration-gray-300 underline-offset-2">
                    {property.zone_label || property.city_label}, {property.region_label}
                  </span>
                </div>
                <span className="text-gray-300">•</span>
                <span className="text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded text-xs">
                  ID: {property.id_property}
                </span>
              </div>
            </div>
            
            <div className="hidden lg:block text-right">
               <div className="flex items-center justify-end gap-3 mb-2">
                 <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-sm font-medium underline decoration-gray-300 underline-offset-2">
                   <FaShare /> Compartir
                 </button>
                 <button 
                   type="button"
                   aria-pressed={favorites.has(property.id_property)}
                   onClick={() => toggleFavorite(property.id_property)}
                   className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 text-sm font-medium underline decoration-gray-300 underline-offset-2"
                 >
                   {favorites.has(property.id_property) ? <FaHeart className="text-red-500" /> : <FaRegHeart />} 
                   {favorites.has(property.id_property) ? 'Guardado' : 'Guardar'}
                 </button>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Gallery Grid - 1 Large + 4 Small */}
        <motion.div
          className="relative rounded-2xl overflow-hidden mb-10 h-[300px] sm:h-[400px] md:h-[500px]"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {allImages.length > 0 ? (
            <div className="grid grid-cols-4 grid-rows-2 gap-2 h-full" data-property-gallery>
              {/* Main Large Image */}
              <button
                type="button"
                aria-label="Abrir foto 1"
                className={`col-span-4 row-span-2 relative cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ${allImages.length > 1 ? "sm:col-span-2" : ""}`}
                onClick={() => { setSelectedImageIndex(0); setShowAllPhotos(true); }}
              >
                <img
                  src={allImages[0]?.url || '/zona-default.jpg'}
                  alt={cleanDescription(property.title)}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="eager"
                  decoding="async"
                  onError={(event) => handleImageError(event, '/zona-default.jpg')}
                />
              </button>

              {/* Smaller Images (Hidden on mobile, visible on sm+) */}
              {allImages.slice(1, 5).map((image, index) => (
                <button
                  type="button"
                  key={image.id}
                  aria-label={`Abrir foto ${index + 2}`}
                  className={`hidden sm:block relative cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ${allImages.length <= 3 ? "col-span-2" : "col-span-1"} ${allImages.length === 2 ? "row-span-2" : "row-span-1"}`}
                  onClick={() => {
                    setSelectedImageIndex(index + 1);
                    setShowAllPhotos(true);
                  }}
                >
                  <img
                    src={image.url || '/zona-default.jpg'}
                    alt={`Vista ${index + 2}`}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    onError={(event) => handleImageError(event, '/zona-default.jpg')}
                  />
                </button>
              ))}

              {/* View All Photos Button */}
              <button
                onClick={() => { setSelectedImageIndex(0); setShowAllPhotos(true); }}
                className="absolute bottom-4 right-4 bg-white border border-gray-800 text-gray-800 px-4 py-1.5 rounded-lg text-sm font-medium shadow-md hover:bg-gray-100 transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                Mostrar todas las fotos
              </button>
            </div>
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-2xl">
              <span className="text-gray-500">Sin imágenes disponibles</span>
            </div>
          )}
        </motion.div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12" data-property-content>
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-10">
            
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-2xl font-bold text-[#102c52]">
                {operation}{(property.zone_label || property.city_label) && " en " + (property.zone_label || property.city_label)}
              </h2>
              {Boolean(beds || baths) && <ul className="mt-3 flex flex-wrap gap-2">
                {beds && <li className="flex items-center gap-2 rounded-[10px] bg-slate-100 px-3 py-1.5 text-sm text-[#102c52]">
                  <FaBed aria-hidden="true" /> {beds} {beds === 1 ? "habitación" : "habitaciones"}
                </li>}
                {baths && <li className="flex items-center gap-2 rounded-[10px] bg-slate-100 px-3 py-1.5 text-sm text-[#102c52]">
                  <FaBath aria-hidden="true" /> {baths} {baths === 1 ? "baño" : "baños"}
                </li>}
              </ul>}
            </div>

            {/* About Section */}
            {property.observations && (
              <div className="border-b border-gray-200 pb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Acerca de este alojamiento</h3>
                <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed">
                  <p>
                    {(() => {
                      const description = cleanDescription(property.observations);
                      if (showFullDescription || description.length <= 300) {
                        return description;
                      }
                      return description.slice(0, 300) + '...';
                    })()}
                  </p>
                  {cleanDescription(property.observations).length > 300 && (
                    <button
                      onClick={() => setShowFullDescription(!showFullDescription)}
                      className="mt-2 text-gray-900 font-semibold underline flex items-center gap-1"
                    >
                      {showFullDescription ? 'Mostrar menos' : 'Mostrar más'}
                      <svg className={`w-4 h-4 transition-transform ${showFullDescription ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            )}

            {details.length > 0 && (
              <section className="border-b border-gray-200 pb-8" aria-labelledby="property-details-title">
                <h3 id="property-details-title" className="mb-5 text-xl font-bold text-[#102c52]">Detalles de la propiedad</h3>
                <dl className="grid grid-cols-1 gap-x-12 gap-y-4 md:grid-cols-2">
                  {details.map(({title, value}) => (
                    <div key={title} className="flex justify-between gap-3 py-1">
                      <dt className="text-slate-600">{title}</dt>
                      <dd className="text-right font-semibold text-[#102c52]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {amenityCount > 0 && (
              <section aria-labelledby="property-features-title">
                <h3 id="property-features-title" className="mb-5 text-xl font-bold text-[#102c52]">Características</h3>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {amenityGroups.map(({ title, items }) => (
                    <div key={title}>
                      <h4 className="mb-3 font-semibold text-[#102c52]">{title}</h4>
                      <ul className="space-y-3">
                        {items.slice(0, showAllFeatures ? undefined : 5).map(label => (
                          <li key={label} className="flex items-center gap-3 text-slate-700">
                            <FaCheckCircle className="shrink-0 text-blue-700" aria-hidden="true" />{label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {amenityGroups.some(({ items }) => items.length > 5) && (
                  <button type="button" aria-expanded={showAllFeatures} onClick={() => setShowAllFeatures(!showAllFeatures)}
                    className="mt-5 rounded-[10px] border border-slate-300 px-4 py-2 text-sm font-bold text-[#102c52] hover:bg-slate-50">
                    {showAllFeatures ? "Mostrar menos" : "Ver las " + amenityCount + " características"}
                  </button>
                )}
              </section>
            )}
          </div>
          <div className="min-w-0 lg:col-start-3 lg:row-start-1">
            <div className="lg:sticky lg:top-28" data-sticky-booking>
              <PropertyBooking title={cleanDescription(property.title)} id={property.id_property} price={price} period={period} rent={isRent || !isSale} />
            </div>
          </div>
        </div>

        {children}


      </div>

      {showAllPhotos && allImages.length > 0 && <PropertyPhotoViewer photos={allImages}
        start={selectedImageIndex} title={cleanDescription(property.title)} onClose={() => setShowAllPhotos(false)} />}
      <Footer />
    </div>
  );
}
