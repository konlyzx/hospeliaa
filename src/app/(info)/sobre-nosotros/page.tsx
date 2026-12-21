import type { Metadata } from 'next'
import { InfoLink, InfoPage, InfoSection } from '@/app/components/InfoPage'

export const metadata: Metadata = {
  title: 'Sobre Hospelia | Hospelia',
  description: 'Conoce Hospelia, un catálogo de alojamientos y apartamentos amoblados en Cali.',
  alternates: { canonical: '/sobre-nosotros' },
}

export default function SobreNosotrosPage() {
  return (
    <InfoPage label="Hospelia" title="Sobre Hospelia" intro="Reunimos alojamientos y apartamentos amoblados en Cali para que puedas encontrar un lugar que encaje con tu estadía.">
      <InfoSection title="Para quienes llegan a Cali">
        <p>Consulta las opciones disponibles y compara ubicación, precio y características. Si una propiedad te interesa, su ficha te indica cómo preguntar por disponibilidad y condiciones.</p>
        <p><InfoLink href="/#propiedades">Explorar alojamientos</InfoLink> · <InfoLink href="/blog">Leer las guías de Cali</InfoLink></p>
      </InfoSection>
      <InfoSection title="Para propietarios">
        <p>Si tienes una propiedad en Cali y quieres ofrecerla a huéspedes, puedes compartir sus datos con nuestro equipo.</p>
        <p><InfoLink href="/hazte-anfitrion">Hazte anfitrión</InfoLink> · <InfoLink href="/contacto">Contactar a Hospelia</InfoLink></p>
      </InfoSection>
    </InfoPage>
  )
}
