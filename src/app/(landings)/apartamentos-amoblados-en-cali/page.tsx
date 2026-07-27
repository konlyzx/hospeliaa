import { Metadata } from 'next';
import Script from 'next/script';
import LandingPageTemplate from '@/components/LandingPageTemplate';

const PAGE_URL = 'https://hospelia.co/apartamentos-amoblados-en-cali';

export const metadata: Metadata = {
  title: 'Apartamentos Amoblados en Cali | Alquiler Mensual y Temporal – Hospelia',
  description:
    'Encuentra apartamentos amoblados en Cali con servicios incluidos. Alquiler mensual, temporal o por días en el norte, sur y zonas financieras. ¡Reserva hoy en Hospelia!',
  keywords:
    'apartamentos amoblados en cali, alquiler de apartamentos amoblados en cali, apartamentos amoblados cali sur, apartamentos amoblados cali norte, apartamentos amoblados cali por meses, alquiler temporal cali, apartamentos amoblados economicos cali',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Apartamentos Amoblados en Cali | Hospelia',
    description:
      'Alquiler de apartamentos amoblados en Cali con servicios incluidos. Norte, sur y zonas universitarias. Reserva online fácil y rápido.',
    url: PAGE_URL,
    type: 'website',
    locale: 'es_CO',
    images: [
      {
        url: 'https://hospelia.co/img/logo-hospelia.webp',
        width: 1200,
        height: 630,
        alt: 'Apartamentos amoblados en Cali – Hospelia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apartamentos Amoblados en Cali | Hospelia',
    description:
      'Alquiler mensual y temporal de apartamentos amoblados en Cali. Norte, sur, zonas financieras y universitarias.',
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
      name: '¿Dónde puedo encontrar apartamentos amoblados en Cali con servicios incluidos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En Hospelia puedes encontrar apartamentos amoblados en Cali con servicios incluidos como agua, luz, internet y gas. Contamos con opciones en el norte, sur, Ciudad Jardín, Valle del Lili y zonas financieras de la ciudad.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto cuesta el alquiler mensual promedio de un apartamento amoblado en Cali?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'El precio promedio de un apartamento amoblado en Cali varía entre $1.500.000 y $4.000.000 COP mensuales, dependiendo del barrio, tamaño y servicios incluidos. En Hospelia encontrarás opciones para todos los presupuestos.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué barrios de Cali son mejores para alquilar un apartamento amoblado?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Los mejores barrios para alquilar apartamentos amoblados en Cali son: el norte (Ciudad Jardín, Santa Teresita, Bochalema), el sur (Valle del Lili, Pance, Ciudad Capri) y zonas céntricas como El Peñón y Granada, ideales por su acceso a servicios, universidades y zonas financieras.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo alquilar un apartamento amoblado en Cali por días o semanas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. Hospelia ofrece alquiler de apartamentos amoblados en Cali por días, semanas o meses. Son ideales para viajes de negocios, turismo o estancias temporales mientras defines tu residencia definitiva.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Qué servicios básicos suelen incluir los apartamentos amoblados en Cali?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'La mayoría de los apartamentos amoblados en Cali incluyen mobiliario completo, electrodomésticos, internet de alta velocidad, televisión por cable y servicios públicos (agua, luz, gas). Algunos también incluyen servicio de limpieza y parqueadero.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Cómo reservar un apartamento amoblado en Cali por internet?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'En Hospelia puedes reservar un apartamento amoblado en Cali fácilmente: elige tu apartamento, selecciona las fechas y completa el proceso de reserva en línea. El proceso es 100% digital, seguro y sin intermediarios.',
      },
    },
  ],
};

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Hospelia',
  url: 'https://hospelia.co',
  logo: 'https://hospelia.co/img/logo-hospelia.webp',
  description:
    'Plataforma de alquiler de apartamentos amoblados en Cali, Colombia. Alquiler mensual, temporal y por días con servicios incluidos.',
  areaServed: {
    '@type': 'City',
    name: 'Cali',
    addressCountry: 'CO',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cali',
    addressRegion: 'Valle del Cauca',
    addressCountry: 'CO',
  },
  sameAs: ['https://www.instagram.com/hospelia.co'],
};

export default async function ApartamentosAmobladosCaliPage(props: { searchParams: Promise<{ page?: string; order?: string }> }) {
  const searchParams = await props.searchParams;
  return (
    <>
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Script
        id="localbusiness-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <LandingPageTemplate
        title="Apartamentos Amoblados en Cali"
        subtitle="Alquiler mensual, temporal y por días con servicios incluidos. Norte, sur y zonas universitarias."
        query="Cali"
        searchParams={searchParams}
        basePath="/apartamentos-amoblados-en-cali"
        seoContent={{
          intro: 'Hospelia es la plataforma líder en <strong>apartamentos amoblados en Cali</strong>. Encuentra opciones de alquiler mensual, temporal o por días en los mejores barrios: Ciudad Jardín, Bochalema, Valle del Lili, El Peñón, Santa Teresita y más. Todos nuestros apartamentos incluyen mobiliario completo, internet de alta velocidad y servicios públicos.',
          neighborhoods: [
            { name: 'Cali Norte', desc: 'Ciudad Jardín, Bochalema, Santa Teresita — zonas residenciales exclusivas con fácil acceso a centros comerciales.' },
            { name: 'Cali Sur', desc: 'Valle del Lili, Pance, Ciudad Capri — tranquilidad, naturaleza y cercanía a la Clínica Imbanaco y Univalle.' },
            { name: 'Zona Universitaria', desc: 'San Fernando, El Lido — ideal para estudiantes y académicos cerca de Univalle y universidades privadas.' },
            { name: 'Zona Financiera', desc: 'El Peñón, Granada — corazón empresarial de Cali, perfecto para ejecutivos y viajes de negocios.' },
          ],
          faqs: faqJsonLd.mainEntity,
        }}
      />
    </>
  );
}
