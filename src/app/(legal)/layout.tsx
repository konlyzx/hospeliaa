import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | Hospelia',
    default: 'Términos Legales | Hospelia',
  },
};

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
