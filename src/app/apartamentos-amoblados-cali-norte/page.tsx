import { Metadata } from 'next';
import Script from 'next/script';
import LandingPageTemplate from '@/components/LandingPageTemplate';

const PAGE_URL = 'https://hospelia.co/apartamentos-amoblados-cali-norte';

export const metadata: Metadata = {
  title: 'Apartamentos Amoblados en el Norte de Cali | Alquiler – Hospelia',
  description:
    'Alquiler de apartamentos amoblados en el norte de Cali: Bochalema, Santa Teresita, Ciudad Jardín Norte y más. Mensual, temporal o por días con servicios incluidos.',
  keywords:
    'apartamentos amoblados cali norte, apartamentos amoblados en el norte de cali, alquiler amoblado norte cali, apartamentos bochalema cali, apartamentos santa teresita cali',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Apartamentos Amoblados en el Norte de Cali | Hospelia',
    description:
      'Alquiler de apartamentos amoblados en el norte de Cali. Bochalema, Santa Teresita, Granada y más. Servicios incluidos y reserva online.',
    url: PAGE_URL,
    type: 'website',
    locale: 'es_CO',
    images: [
      {
        url: 'https://hospelia.co/img/logo-hospelia.webp',
        width: 1200,
        height: 630,
        alt: 'Apartamentos amoblados norte de Cali – Hospelia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apartamentos Amoblados en el Norte de Cali | Hospelia',
    description:
      'Alquiler mensual y temporal de apartamentos amoblados en el norte de Cali. Bochalema, Santa Teresita y zonas financieras.',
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
      name: '¿Cuáles son los mejores barrios del norte de Cali para alquilar un apartamento amoblado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Los mejores barrios del norte de Cali para apartamentos amoblados son Bochalema, Santa Teresita, El Ingenio, Granada y Versalles. Son zonas con alta demanda por su seguridad, acceso comercial y cercanía a centros empresariales.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Por qué elegir el norte de Cali para alquilar amoblado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El norte de Cali es la zona más dinámica de la ciudad, con acceso a centros comerciales como Chipichape y Unicentro, zonas financieras, restaurantes y vida nocturna. Ideal para ejecutivos y profesionales en tránsito.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto cuesta alquilar un apartamento amoblado en el norte de Cali?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Los precios de apartamentos amoblados en el norte de Cali oscilan entre $1.500.000 y $3.800.000 COP mensuales. En Hospelia encontrarás opciones para estancias cortas o largas con todos los servicios incluidos.',
      },
    },
  ],
};

export default async function ApartamentosAmobladosCaliNortePage(props: { searchParams: Promise<{ page?: string; order?: string }> }) {
  const searchParams = await props.searchParams;
  return (
    <>
      <Script
        id="faq-norte-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LandingPageTemplate
        title="Apartamentos Amoblados en el Norte de Cali"
        subtitle="Bochalema, Santa Teresita, Granada — zonas exclusivas con todo al alcance."
        query="Norte Cali"
        searchParams={searchParams}
        basePath="/apartamentos-amoblados-cali-norte"
        seoContent={{
          intro: 'Hospelia ofrece los mejores <strong>apartamentos amoblados en el norte de Cali</strong>. Zonas como Bochalema, Santa Teresita, Granada y Versalles son perfectas para ejecutivos, turistas y profesionales que buscan confort, seguridad y fácil acceso a toda la ciudad.',
          neighborhoods: [
            { name: 'Bochalema', desc: 'Zona residencial exclusiva con calles arborizadas y alta seguridad.' },
            { name: 'Santa Teresita', desc: 'Barrio emblemático del norte, cerca de Chipichape y El Holguines.' },
            { name: 'Granada', desc: 'Zona gastronómica y empresarial, corazón de la vida nocturna y el comercio.' },
            { name: 'El Ingenio', desc: 'Moderno barrio residencial con fácil acceso a la Calle 5a y centros financieros.' },
          ],
          faqs: faqJsonLd.mainEntity,
        }}
      />
    </>
  );
}
