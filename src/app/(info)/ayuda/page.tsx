import type { Metadata } from 'next'
import { InfoLink, InfoPage, InfoSection } from '@/app/components/InfoPage'

export const metadata: Metadata = {
  title: 'Ayuda con tu estadía | Hospelia',
  description: 'Resuelve dudas sobre cómo buscar alojamiento, reservar o cambiar una estadía en Cali.',
  alternates: { canonical: '/ayuda' },
}

const questions = [
  ['¿Cómo busco un alojamiento?', 'Abre el catálogo de inicio y filtra por ubicación, tipo de operación o presupuesto. En cada ficha puedes revisar las fotos, las características y la forma de consultar por esa propiedad.'],
  ['¿Qué conviene confirmar antes de reservar?', 'Indica las fechas, cuántas personas viajan y qué servicios necesitas. Pide que te confirmen la disponibilidad, el total de la estadía y las condiciones antes de pagar.'],
  ['¿Cómo cambio o cancelo mi reserva?', 'Revisa las condiciones del canal donde reservaste. Si reservaste directamente con Hospelia, contáctanos con la propiedad y tus fechas para revisar las opciones.'],
  ['¿Puedo anunciar mi propiedad?', 'En Hazte anfitrión puedes enviar los datos de tu propiedad para que el equipo revise tu solicitud.'],
]

export default function AyudaPage() {
  return (
    <InfoPage label="Soporte" title="Ayuda con tu estadía" intro="Encuentra respuestas antes de reservar o cuando necesites ayuda con una estadía.">
      <InfoSection title="Preguntas frecuentes">
        {questions.map(([question, answer]) => (
          <details key={question} className="rounded-[10px] bg-slate-50 px-4 py-3">
            <summary className="cursor-pointer font-semibold text-[#102c52] focus-visible:outline-2 focus-visible:outline-blue-700">{question}</summary>
            <p className="mt-2">{answer}</p>
          </details>
        ))}
      </InfoSection>
      <InfoSection title="¿Necesitas ayuda con un caso concreto?">
        <p><InfoLink href="/contacto">Habla con Hospelia</InfoLink> o <InfoLink href="/#propiedades">vuelve al catálogo</InfoLink>.</p>
      </InfoSection>
    </InfoPage>
  )
}
