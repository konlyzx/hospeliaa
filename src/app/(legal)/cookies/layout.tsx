import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Cookies | Hospelia',
  description: 'Información sobre el uso de cookies en Hospelia. Gestiona tus preferencias y conoce cómo mejoramos tu experiencia.',
  keywords: 'política de cookies hospelia, cookies hospelia, gestión de cookies, preferencias de cookies',
};

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
