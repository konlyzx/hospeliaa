import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Recursos para Anfitriones - Hospelia',
  description: 'Recursos y herramientas para anfitriones de Hospelia en Cali. Guías, consejos y mejores prácticas para maximizar tus ingresos por alquiler temporal.',
  keywords: 'recursos anfitriones hospelia, guía anfitrión cali, maximizar ingresos alquiler, consejos anfitrión, publicar propiedad cali',
};

export default function RecursosAnfitrionesPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-12 pt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Recursos para Anfitriones
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Herramientas y recursos para maximizar tus ingresos
          </p>
          
          <div className="text-gray-700 space-y-6">
            <p>
              Si eres anfitrión o estás pensando en convertirte en uno, aquí encontrarás recursos útiles para 
              sacar el máximo provecho a tu propiedad en Hospelia.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Guías y consejos</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Cómo preparar tu apartamento para recibir huéspedes</li>
              <li>Estrategias de precios dinámicos para maximizar ocupación</li>
              <li>Consejos de limpieza y mantenimiento profesional</li>
              <li>Cómo destacar tu propiedad con fotos profesionales</li>
              <li>Políticas de cancelación y gestión de reservas</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Publica tu propiedad</h2>
            <p>
              ¿Listo para empezar? <a href="/hazte-anfitrion" className="text-blue-600 hover:text-blue-700 underline font-medium">Hazte anfitrión</a> 
              y únete a la comunidad de propietarios que ya confían en Hospelia.
            </p>

            <div className="bg-yellow-50 p-6 rounded-xl mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Próximamente</h3>
              <p className="text-gray-600">
                Estamos desarrollando una guía completa para anfitriones con plantillas de mensajes, 
                checklists de bienvenida y más herramientas exclusivas. ¡Mantente atento!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 