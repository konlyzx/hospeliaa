import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Términos y Condiciones | Hospelia',
  description: 'Lee los términos y condiciones de uso de la plataforma Hospelia. Políticas de reserva, cancelación, responsabilidades y más.',
  keywords: 'términos y condiciones hospelia, políticas de uso, condiciones de reserva, términos legales hospelia',
};

export default function TerminosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
