import type { Metadata } from 'next'
import { InfoLink, InfoPage, InfoSection } from '@/app/components/InfoPage'

export const metadata: Metadata = {
  title: 'Contacto | Hospelia',
  description: 'Canales de contacto de Hospelia para consultas sobre alojamientos o reservas en Cali.',
  alternates: { canonical: '/contacto' },
}

export default function ContactoPage() {
  return (
    <InfoPage label="Soporte" title="Contacto" intro="Escríbenos si tienes dudas sobre un alojamiento o necesitas ayuda con una reserva.">
      <InfoSection title="Habla con el equipo">
        <p>WhatsApp: <InfoLink href="https://wa.me/573017546634">+57 301 754 6634</InfoLink></p>
        <p>Teléfono: <InfoLink href="tel:+573017546634">+57 301 754 6634</InfoLink></p>
        <p>Correo: <InfoLink href="mailto:info@hospelia.co">info@hospelia.co</InfoLink></p>
      </InfoSection>
      <InfoSection title="Qué incluir en tu consulta">
        <p>Si estás buscando alojamiento, cuéntanos las fechas, cuántas personas viajan y en qué sector te gustaría quedarte. Si ya reservaste, indica el alojamiento y el canal de reserva.</p>
        <p><InfoLink href="/ayuda">Ver preguntas frecuentes</InfoLink></p>
      </InfoSection>
    </InfoPage>
  )
}
