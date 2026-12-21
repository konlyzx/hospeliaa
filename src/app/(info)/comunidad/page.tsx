import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Comunidad - Hospelia',
  description: 'Únete a la comunidad Hospelia de viajeros y anfitriones en Cali. Comparte experiencias, consejos y descubre lo mejor de la capital de la salsa.',
  keywords: 'comunidad hospelia, viajeros cali, anfitriones cali, experiencias hospelia, turismo cali',
};

export default function ComunidadPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-12 pt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Comunidad
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Únete a nuestra comunidad de viajeros y anfitriones
          </p>
          
          <div className="text-gray-700 space-y-6">
            <p>
              En Hospelia creemos en el poder de la comunidad. Conectamos a viajeros de todo el mundo con 
              anfitriones locales en Cali, creando experiencias auténticas y memorables.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Síguenos en redes sociales</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-900">Instagram</h3>
                <p className="text-gray-600">@hospelia — Descubre fotos y experiencias de viajeros en Cali</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-900">Facebook</h3>
                <p className="text-gray-600">/hospelia — Únete a nuestro grupo de viajeros y anfitriones</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-900">LinkedIn</h3>
                <p className="text-gray-600">/company/hospelia — Noticias corporativas y oportunidades</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-900">YouTube</h3>
                <p className="text-gray-600">@hospelia — Tours virtuales y guías de Cali</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 