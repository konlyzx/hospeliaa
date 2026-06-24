import { Metadata } from 'next';
import Script from 'next/script';
import LandingPageTemplate from '@/components/LandingPageTemplate';

const PAGE_URL = 'https://hospelia.co/apartamentos-amoblados-cali-sur';

export const metadata: Metadata = {
  title: 'Apartamentos Amoblados en el Sur de Cali | Alquiler – Hospelia',
  description:
    'Encuentra apartamentos amoblados en el sur de Cali: Valle del Lili, Ciudad Capri, Pance y más. Alquiler mensual o temporal con servicios incluidos. ¡Reserva en Hospelia!',
  keywords:
    'apartamentos amoblados cali sur, apartamentos amoblados en el sur de cali, apartamentos amoblados valle del lili, alquiler amoblado sur cali, apartamentos amoblados cali sur por meses',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Apartamentos Amoblados en el Sur de Cali | Hospelia',
    description:
      'Alquiler de apartamentos amoblados en el sur de Cali. Valle del Lili, Pance, Ciudad Capri y más. Servicios incluidos y reserva online.',
    url: PAGE_URL,
    type: 'website',
    locale: 'es_CO',
    images: [
      {
        url: 'https://hospelia.co/img/logo-hospelia.webp',
        width: 1200,
        height: 630,
        alt: 'Apartamentos amoblados sur de Cali – Hospelia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apartamentos Amoblados en el Sur de Cali | Hospelia',
    description:
      'Alquiler mensual y temporal de apartamentos amoblados en el sur de Cali. Valle del Lili, Pance y zonas residenciales.',
    images: ['https://hospelia.co/img/logo-hospelia.webp'],
    site: '@hospelia',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Cuáles son los mejores barrios del sur de Cali para alquilar un apartamento amoblado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Los mejores barrios del sur de Cali para alquilar apartamentos amoblados son Valle del Lili, Pance, Ciudad Capri, Ciudad Jardín Sur y Caney. Son zonas residenciales tranquilas con excelente acceso a servicios, colegios y centros comerciales.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Por qué elegir un apartamento amoblado en el sur de Cali?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El sur de Cali es una zona residencial exclusiva, con acceso a la Clínica Imbanaco, Univalle, colegios bilingües y los mejores centros comerciales de la ciudad. Ideal para familias, ejecutivos y estudiantes universitarios.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto cuesta un apartamento amoblado en el sur de Cali por mes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El precio de un apartamento amoblado en el sur de Cali varía entre $1.800.000 y $4.500.000 COP mensuales, dependiendo del barrio, tamaño y servicios incluidos. En Hospelia encontrarás las mejores opciones para tu presupuesto.',
      },
    },
  ],
};

export default async function ApartamentosAmobladosCaliSurPage(props: { searchParams: Promise<{ page?: string; order?: string }> }) {
  const searchParams = await props.searchParams;
  return (
    <>
      <Script
        id="faq-sur-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LandingPageTemplate
        title="Apartamentos Amoblados en el Sur de Cali"
        subtitle="Zonas residenciales exclusivas: Valle del Lili, Pance, Ciudad Capri y más."
        query="Sur Cali"
        searchParams={searchParams}
        basePath="/apartamentos-amoblados-cali-sur"
        seoContent={{
          intro: 'Hospelia ofrece los mejores <strong>apartamentos amoblados en el sur de Cali</strong>. Encuentra opciones de alquiler mensual y temporal en barrios como Valle del Lili, Pance, Ciudad Capri y Ciudad Jardín. Zonas tranquilas, seguras y cerca de los mejores servicios de la ciudad.',
          neighborhoods: [
            { name: 'Valle del Lili', desc: 'Zona residencial premium cercana a la Clínica Imbanaco y centros comerciales.' },
            { name: 'Pance', desc: 'Entorno natural único en las afueras del sur, ideal para familias.' },
            { name: 'Ciudad Capri', desc: 'Barrio moderno con acceso rápido a Univalle y colegios bilingües.' },
            { name: 'Ciudad Jardín', desc: 'Una de las zonas más exclusivas de Cali, con excelente gastronomía y comercio.' },
          ],
          faqs: faqJsonLd.mainEntity,
        }}
      />
    </>
  );
}
