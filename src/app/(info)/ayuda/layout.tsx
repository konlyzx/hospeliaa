import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Centro de Ayuda y Soporte | Hospelia',
  description: 'Resuelve tus dudas sobre reservas, pagos, cancelaciones y más. Encuentra respuestas rápidas o contacta a nuestro equipo de soporte 24/7.',
  keywords: 'ayuda hospelia, soporte reservas, preguntas frecuentes cali, contacto hospelia, atención al cliente',
};

export default function AyudaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
