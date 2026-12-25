import type { Metadata } from 'next'
import { InfoLink, InfoPage, InfoSection } from '@/app/components/InfoPage'

export const metadata: Metadata = {
  title: 'Accesibilidad | Hospelia',
  description: 'Cómo navegar por Hospelia y reportar una dificultad de accesibilidad.',
  alternates: { canonical: '/accesibilidad' },
}

export default function AccesibilidadPage() {
  return (
    <InfoPage label="Soporte" title="Accesibilidad" intro="Queremos que puedas buscar y consultar alojamientos sin barreras.">
      <InfoSection title="Navegación y búsqueda">
        <p>Puedes recorrer los enlaces y controles con Tab, activar un enlace con Enter y cerrar los menús del buscador principal con Escape.</p>
        <p>Si necesitas confirmar si un apartamento tiene ascensor, entrada sin escalones u otra característica de acceso, pregunta por esa propiedad antes de reservar.</p>
      </InfoSection>
      <InfoSection title="Reportar una dificultad">
        <p>Si algo te impide usar el sitio, <InfoLink href="/contacto">avísanos</InfoLink>. Incluye la página, el dispositivo y lo que intentabas hacer. Podemos ayudarte a consultar un alojamiento por otro canal.</p>
      </InfoSection>
    </InfoPage>
  )
}
