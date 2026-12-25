import { Metadata } from 'next';

export const metadata: Metadata = {
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  title: 'Mis Favoritos | Hospelia',
  description: 'Guarda y gestiona tus apartamentos amoblados favoritos en Cali. Accede rápido a tus alojamientos preferidos y compara opciones.',
  keywords: 'favoritos hospelia, guardar apartamentos cali, lista de deseos alojamiento, comparar apartamentos cali',
};

export default function FavoritosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
