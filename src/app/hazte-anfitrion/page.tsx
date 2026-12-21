"use client";

import React from "react";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import dropdownStyles from "../components/HomeListings.module.css";
import Footer from "../components/Footer";
import HeroFrame from "../components/HeroFrame";
import HostReviews from "./HostReviews";
import heroStyles from "../components/HomeHero.module.css";
import styles from "./HostPage.module.css";
import { FaUserFriends, FaShieldAlt, FaChartLine, FaDollarSign, FaSpinner } from 'react-icons/fa';


const hostKinds = ["Apartamento","Casa","Habitación","Otro"] as const;
type HostKind = (typeof hostKinds)[number];

function HostKindDropdown({ value, disabled, onChange }: { value: HostKind; disabled: boolean; onChange: (value: HostKind) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const expanded = open && !disabled;
  return (
    <div ref={root} className={`${dropdownStyles.sort} ${styles.kindDropdown}`}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (expanded && event.key === "Escape") {
          event.preventDefault();
          close();
        }
      }}>
      <input type="hidden" name="tipoAlojamiento" value={value} />
      <button id="tipoAlojamiento" ref={trigger} type="button" disabled={disabled}
        aria-expanded={expanded} aria-labelledby="host-kind-label host-kind-value"
        aria-controls={expanded ? "host-kind-options" : undefined}
        className={dropdownStyles.sortTrigger} onClick={() => setOpen((previous) => !previous)}>
        <span id="host-kind-value">{value}</span><ChevronDown size={17} aria-hidden />
      </button>
      {expanded && (
        <div id="host-kind-options" className={`${dropdownStyles.sortPanel} ${styles.kindPanel}`} role="group" aria-labelledby="host-kind-label">
          {hostKinds.map((kind) => (
            <button key={kind} type="button" aria-pressed={kind === value} onClick={() => {
              onChange(kind);
              close();
            }}>
              {kind}{kind === value && <Check size={16} aria-hidden />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HazteAnfitrion() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nombres: "",
    email: "",
    telefono: "",
    ubicacion: "",
    tipoAlojamiento: "Apartamento" as HostKind,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // FormData del formulario para envío a FormSubmit (correo)
      const form = e.target as HTMLFormElement;
      const formDataToSend = new FormData(form);

      // Datos para Wasi CRM con identificador de fuente
      const wasiData = {
        nombres: formData.nombres,
        email: formData.email,
        telefono: formData.telefono,
        ubicacion: formData.ubicacion,
        tipoAlojamiento: formData.tipoAlojamiento,
        source: 'hazte-anfitrion' // Identificador para crear etiqueta de Anfitrión
      };

      // Enviar a ambos servicios en paralelo (igual que PopupReserva):
      // FormSubmit -> correo, /api/wasi/client -> CRM
      const [formSubmitResponse, wasiResponse] = await Promise.allSettled([
        fetch('https://formsubmit.co/hospelia007@gmail.com', {
          method: 'POST',
          body: formDataToSend
        }),
        fetch('/api/wasi/client', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(wasiData)
        })
      ]);

      let emailOk = false;
      let crmOk = false;
      const errors: string[] = [];

      if (formSubmitResponse.status === 'fulfilled' && formSubmitResponse.value.ok) {
        emailOk = true;
      } else {
        errors.push('correo');
      }

      if (wasiResponse.status === 'fulfilled' && wasiResponse.value.ok) {
        try {
          const wasiResult = await wasiResponse.value.json();
          crmOk = !!wasiResult.success;
          if (!crmOk) errors.push('CRM');
        } catch {
          // Respuesta OK pero no JSON: el registro probablemente se creó
          crmOk = true;
        }
      } else {
        errors.push('CRM');
      }

      if (emailOk || crmOk) {
        setSubmitted(true);

        // Cerrar el mensaje después de 5 segundos
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            nombres: "",
            email: "",
            telefono: "",
            ubicacion: "",
            tipoAlojamiento: "Apartamento",
          });
        }, 5000);
      } else {
        throw new Error(`No se pudo enviar el formulario (${errors.join(' y ')}). Por favor intenta de nuevo.`);
      }

    } catch (err) {
      console.error('Error al procesar formulario de anfitrión:', err);
      setError(err instanceof Error ? err.message : 'Error al enviar el formulario');
    } finally {
      setLoading(false);
    }
  };

  const beneficios = [
    {
      titulo: "Consigue más clientes para tu alojamiento",
      icono: <FaUserFriends size={40} className="text-white mb-4" />,
    },
    {
      titulo: "Renta con seguridad y confianza",
      icono: <FaShieldAlt size={40} className="text-white mb-4" />,
    },
    {
      titulo: "Superamos las fluctuaciones estacionales con estrategias innovadoras",
      icono: <FaChartLine size={40} className="text-white mb-4" />,
    },
    {
      titulo: "Genera más ingresos mientras disfrutas tu día a día",
      icono: <FaDollarSign size={40} className="text-white mb-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <main>

      <HeroFrame
        titleId="host-hero-title"
        image="/img/hero-hospelia-apartamento-cali.webp"
        title="Publica tu alojamiento"
        subtitle="en Cali con Hospelia."
        description="Cuéntanos sobre tu propiedad y recibe orientación para publicar tu alojamiento."
      >
        <div className={heroStyles.dock}>
          <div className={heroStyles.search} data-variant="article">
            <div className={heroStyles.articleField}>
              <div className={styles.ctaText}>
                <strong>Empieza con tu alojamiento</strong>
                <span>Déjanos tus datos</span>
              </div>
              <a href="#contact-form" className={styles.cta}>
                Registrar <span className="sr-only">mi alojamiento</span>
              </a>
            </div>
          </div>
        </div>
      </HeroFrame>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {beneficios.map((beneficio, index) => (
              <div
                key={index}
                className="bg-blue-500 p-8 rounded-lg text-white text-center shadow-xl transform hover:scale-105 transition-transform duration-300"
              >
                <div className="flex justify-center items-center mb-4">
                  {beneficio.icono}
                </div>
                <h3 className="text-xl font-semibold">{beneficio.titulo}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact-form" aria-labelledby="host-form-title" className="scroll-mt-24 bg-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="mb-8 text-center sm:mb-12">
            <h2 id="host-form-title" className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Déjanos tus datos y uno de nuestros asesores se pondrá en contacto para que publiques tu alojamiento completamente GRATIS.
            </h2>
          </div>

          {submitted ? (
            <div role="status" className="rounded-[10px] bg-white p-5 text-center shadow-md sm:p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">¡Registro exitoso!</h3>
              <p className="text-gray-600">
                Gracias por tu interés. Uno de nuestros asesores se pondrá en contacto contigo pronto
                para ayudarte a publicar tu alojamiento completamente GRATIS.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} aria-label="Registro de anfitriones" aria-busy={loading} className="space-y-6 rounded-[10px] bg-white p-5 shadow-md sm:p-8">
              {/* Configuración FormSubmit (envío al correo) */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="Nuevo registro de Anfitrión - Hospelia" />
              <input type="hidden" name="_template" value="table" />
              <div>
                <label htmlFor="nombres" className="block text-sm font-medium text-gray-700 mb-1">
                  NOMBRES *
                </label>
                <input
                  type="text"
                  id="nombres"
                  name="nombres"
                  autoComplete="name"
                  value={formData.nombres}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  EMAIL *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
                />
              </div>
              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-1">
                  NÚMERO DE TELÉFONO *
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  autoComplete="tel"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
                />
              </div>
              <div>
                <label htmlFor="ubicacion" className="block text-sm font-medium text-gray-700 mb-1">
                  UBICACIÓN *
                </label>
                <input
                  type="text"
                  id="ubicacion"
                  name="ubicacion"
                  autoComplete="off"
                  value={formData.ubicacion}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50"
                />
              </div>
              <div>
                <label id="host-kind-label" htmlFor="tipoAlojamiento" className="block text-sm font-medium text-gray-700 mb-1">
                  TIPO DE ALOJAMIENTO *
                </label>
                <HostKindDropdown value={formData.tipoAlojamiento} disabled={loading} onChange={(value) => setFormData((previous) => ({ ...previous, tipoAlojamiento: value }))} />
              </div>

                {error && (
                  <div role="alert" className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                  {loading ? (
                    <>
                      <FaSpinner className="animate-spin mr-2" />
                      Registrando...
                    </>
                  ) : (
                    '¡Registra tu Alojamiento Ahora!'
                  )}
              </button>
            </form>
          )}
        </div>
      </section>

      <HostReviews />
      </main>

      <Footer />
    </div>
  );
}
