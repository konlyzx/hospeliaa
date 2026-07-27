import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidad | Hospelia',
  description: 'Conoce cómo Hospelia recopila, usa y protege tus datos personales. Comprometidos con tu privacidad y seguridad.',
  keywords: 'política de privacidad hospelia, protección de datos, privacidad hospelia, tratamiento de datos personales',
};

export default function PrivacidadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
