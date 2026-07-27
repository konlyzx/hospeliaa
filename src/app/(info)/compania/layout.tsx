import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nuestra Compañía | Hospelia',
  description: 'Conoce al equipo detrás de Hospelia. Misión, visión, valores y nuestra historia conectando viajeros con los mejores alojamientos en Cali, Colombia.',
  keywords: 'quienes somos hospelia, equipo hospelia, misión visión valores, empresa de alojamientos cali',
};

export default function CompaniaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
