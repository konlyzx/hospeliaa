import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accesibilidad - Hospelia',
  description: 'Compromiso de Hospelia con la accesibilidad web. Características de navegación, contraste, compatibilidad con lectores de pantalla y estándares WCAG.',
  keywords: 'accesibilidad web, WCAG, lectores de pantalla, navegación accesible, hospelia inclusivo',
};

export default function AccesibilidadPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Accesibilidad
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Nuestro compromiso con la accesibilidad
          </p>
          
          <div className="prose max-w-none text-gray-700 space-y-6">
            <p>
              En Hospelia nos comprometemos a garantizar que nuestra plataforma sea accesible para todas las personas, 
              independientemente de sus capacidades o del dispositivo que utilicen. Trabajamos continuamente para mejorar 
              la experiencia de usuario y cumplir con los estándares de accesibilidad web.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Nuestras características de accesibilidad</h2>
            
            <ul className="list-disc pl-6 space-y-3">
              <li><strong>Navegación por teclado:</strong> Todas las funcionalidades del sitio pueden ser operadas mediante el teclado.</li>
              <li><strong>Compatibilidad con lectores de pantalla:</strong> El sitio está optimizado para funcionar con las principales herramientas de lectura de pantalla.</li>
              <li><strong>Contraste de colores:</strong> Utilizamos combinaciones de colores con alto contraste para facilitar la lectura.</li>
              <li><strong>Texto escalable:</strong> El contenido puede ser ampliado hasta un 200% sin pérdida de funcionalidad.</li>
              <li><strong>Textos alternativos:</strong> Todas las imágenes incluyen descripciones alternativas descriptivas.</li>
              <li><strong>Estructura semántica:</strong> Encabezados, listas y landmarks correctamente estructurados para facilitar la navegación.</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Estándares y cumplimiento</h2>
            <p>
              Nuestro objetivo es cumplir con las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1 nivel AA. 
              Realizamos auditorías periódicas para identificar y corregir posibles barreras de accesibilidad.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contacto</h2>
            <p>
              Si encuentras alguna dificultad para acceder a nuestro contenido o tienes sugerencias para mejorar, 
              por favor contáctanos en <a href="mailto:ayuda@hospelia.co" className="text-blue-600 hover:text-blue-700 underline">ayuda@hospelia.co</a> 
              o llámanos al <a href="tel:+573017546634" className="text-blue-600 hover:text-blue-700 underline">+57 301 754 6634</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 