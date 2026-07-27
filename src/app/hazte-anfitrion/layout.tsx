import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hazte Anfitrión | Hospelia',
  description: 'Publica tu propiedad en Hospelia y empieza a recibir huéspedes. Únete a la comunidad de anfitriones en Cali y genera ingresos con tu alojamiento.',
  keywords: 'hazte anfitrion hospelia, publicar propiedad cali, arrendar apartamento cali, anfitrión hospelia, ganar dinero alquilando cali',
};

export default function HazteAnfitrionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
