import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre Nosotros | Hospelia',
  description: 'Hospelia conecta viajeros con los mejores apartamentos amoblados en Cali. Conoce nuestra historia, equipo y compromiso con el turismo local sostenible.',
  keywords: 'sobre hospelia, historia hospelia, apartamentos amoblados cali, turismo cali, alojamiento cali',
};

export default function SobreNosotrosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
