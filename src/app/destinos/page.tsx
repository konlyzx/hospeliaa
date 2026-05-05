import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import DestinationCover from '@/app/components/DestinationCover';

export const metadata: Metadata = {
  title: 'Destinos en Cali | Guía Completa de Zonas y Barrios para Alojarte',
  description: 'Explora los mejores destinos y zonas para alojarte en Cali con Hospelia. Guía completa de barrios, precios, seguridad y características de cada zona. Encuentra apartamentos amoblados en las ubicaciones más estratégicas.',
  keywords: ['destinos cali', 'barrios cali', 'zonas cali', 'apartamentos por zona', 'donde hospedarse cali', 'mejores zonas cali'],
  alternates: { canonical: 'https://hospelia.co/destinos' }
};

const destinations = [
  { 
    slug: 'apartamentos-en-el-sur-de-cali', 
    title: 'Sur de Cali', 
    description: 'La zona de mayor desarrollo y valorización. Ideal para estudiantes y profesionales jóvenes.',
    features: ['Universidades', 'Zonas comerciales', 'Transporte público', 'Precios accesibles'],
    avgPrice: '$900.000 - $1.800.000'
  },
  { 
    slug: 'apartamentos-por-dias-en-cali', 
    title: 'Por Días', 
    description: 'Opciones flexibles para estancias cortas. Perfectas para turismo y negocios temporales.',
    features: ['Flexibilidad', 'Todo incluido', 'Sin compromiso', 'Cancelación gratuita'],
    avgPrice: '$80.000 - $150.000 por noche'
  },
  { 
    slug: 'apartamentos-en-bochalema', 
    title: 'Bochalema', 
    description: 'Tranquilidad y naturaleza en una zona moderna. Cercanía a universidades y parques.',
    features: ['Seguridad', 'Áreas verdes', 'Universidades', 'Vida tranquila'],
    avgPrice: '$800.000 - $1.500.000'
  },
  { 
    slug: 'apartamentos-cerca-de-univalle', 
    title: 'Cerca de Univalle', 
    description: 'Ubicación estratégica cerca a la universidad. Perfecta para estudiantes y académicos.',
    features: ['Universidad del Valle', 'Transporte', 'Comercios', 'Vida estudiantil'],
    avgPrice: '$700.000 - $1.400.000'
  },
];

export default function DestinosPage() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: destinations.map((d, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: d.title,
      url: `https://hospelia.co/destinos/${d.slug}`
    }))
  };

  return (
    <div className="bg-white min-h-screen">
      <Header />
      
      {/* Schema.org ItemList */}
      <Script
        id="schema-itemlist-destinos"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListSchema)
        }}
      />

      <section className="bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 text-white min-h-[80vh] flex items-center relative">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Destinos Populares en Cali</h1>
          <p className="mt-2 text-white/90">Encuentra el lugar perfecto en la zona que más te guste.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Comprehensive Guide Section */}
        <div className="mb-16">
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Guía Completa de Destinos en Cali</h2>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                Cali, conocida como la "Sultana del Valle", es una ciudad vibrante y diversa que ofrece una amplia variedad de destinos para vivir, estudiar o trabajar. Cada zona de la ciudad tiene su propia personalidad, ventajas y características únicas que se adaptan a diferentes estilos de vida y presupuestos.
              </p>
              
              <p>
                Desde el exclusivo norte con sus centros comerciales y vida nocturna de lujo, hasta el dinámico sur con sus universidades y zonas culturales, Cali tiene algo para todos. Nuestra guía te ayudará a entender cada destino, sus precios, seguridad, y qué puedes esperar de cada área.
              </p>
              
              <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Factores a Considerar al Elegir tu Destino</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">🏫 Educación</h4>
                  <p className="text-sm text-gray-700">
                    Si eres estudiante, considera zonas cercanas a universidades como el Sur (Univalle, San Buenaventura) o el Centro (ICESI, Javeriana).
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">💼 Trabajo</h4>
                  <p className="text-sm text-gray-700">
                    Para profesionales, el Norte y el Centro ofrecen acceso a zonas de negocios y corporativos.
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">🎯 Presupuesto</h4>
                  <p className="text-sm text-gray-700">
                    El Sur y algunas zonas del Centro son más económicas, mientras que el Norte tiene precios más elevados pero mayor exclusividad.
                  </p>
                </div>
                
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">🛡️ Seguridad</h4>
                  <p className="text-sm text-gray-700">
                    Zonas como el Norte, Ciudad Jardín y algunas áreas del Sur tienen mejores índices de seguridad.
                  </p>
                </div>
              </div>
              
              <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Transporte y Conectividad</h3>
              <p>
                El sistema MIO (Metro Integrado de Occidente) conecta la mayoría de las zonas de la ciudad. Las estaciones principales están estratégicamente ubicadas en el Centro, Norte y Sur, facilitando el desplazamiento. Si tienes vehículo, considera el acceso a vías principales y disponibilidad de parqueadero.
              </p>
              
              <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Vida Social y Entretenimiento</h3>
              <p>
                Cada zona ofrece diferentes opciones de entretenimiento. El Norte es famoso por sus restaurantes de alta gama y centros comerciales como Chipichape y Unicentro. El Centro tiene una vida cultural más activa con teatros, museos y bares tradicionales. El Sur es conocido por su ambiente universitario y lugares más económicos para socializar.
              </p>
            </div>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Explora Nuestros Destinos Destacados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((destination) => (
              <Link 
                key={destination.slug} 
                href={`/destinos/${destination.slug}`}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <DestinationCover slug={destination.slug} title={destination.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{destination.title}</h3>
                  <p className="text-white/80 text-sm mb-3">{destination.description}</p>
                  <p className="text-white/90 text-xs font-semibold">{destination.avgPrice}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Additional Information Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">🎯 ¿Por Qué Elegir Hospelia?</h3>
            <ul className="space-y-3 text-blue-800">
              <li className="flex items-start gap-3">
                <span className="text-blue-700 mt-1">•</span>
                <span>Propiedades verificadas y documentación legal completa</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-700 mt-1">•</span>
                <span>Asesoría personalizada según tus necesidades y presupuesto</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-700 mt-1">•</span>
                <span>Soporte 24/7 durante toda tu estancia</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-700 mt-1">•</span>
                <span>Garantía de satisfacción y reubicación si es necesario</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
            <h3 className="text-2xl font-bold text-green-900 mb-4">📊 Datos del Mercado 2025</h3>
            <div className="space-y-3 text-green-800">
              <div className="flex justify-between">
                <span>Ocupación promedio:</span>
                <span className="font-semibold">78%</span>
              </div>
              <div className="flex justify-between">
                <span>Precio promedio mensual:</span>
                <span className="font-semibold">$1.200.000</span>
              </div>
              <div className="flex justify-between">
                <span>Zonas más demandadas:</span>
                <span className="font-semibold">Norte, Sur</span>
              </div>
              <div className="flex justify-between">
                <span>Tiempo de búsqueda promedio:</span>
                <span className="font-semibold">2-3 semanas</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">¿Listo para Encontrar tu Destino Ideal en Cali?</h2>
          <p className="text-lg mb-8 text-blue-100">
            Nuestros expertos están disponibles para ayudarte a encontrar el apartamento perfecto en la zona que mejor se adapte a tus necesidades.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/alojamientos"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              Ver todas las propiedades
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center px-6 py-3 border border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              Hablar con un asesor
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
