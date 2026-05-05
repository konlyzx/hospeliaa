import { Metadata } from 'next';
import LandingPageTemplate from '@/components/LandingPageTemplate';

export const metadata: Metadata = {
  title: 'Alquiler de Apartamentos Amoblados en Cali - Comodidad y Estilo',
  description: 'Encuentra los mejores apartamentos amoblados en Cali, equipados y listos para habitar. Disfruta de la comodidad y el estilo en las zonas más exclusivas de la ciudad. ¡Reserva hoy mismo!',
  keywords: 'apartamentos amoblados cali, alquiler amoblado cali, vivienda amoblada cali',
};

export default async function ApartamentosAmobladosCaliPage(props: { searchParams: Promise<{ page?: string; order?: string }> }) {
  const searchParams = await props.searchParams;
  return (
    <LandingPageTemplate
      title="Apartamentos Amoblados en Cali"
      subtitle="Comodidad y estilo en cada rincón. Tu hogar listo para vivir."
      query="Cali"
      searchParams={searchParams}
      basePath="/apartamentos-amoblados-en-cali"
    />
  );
}
