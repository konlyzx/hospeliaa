import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Prensa - Hospelia',
  description: 'Sala de prensa de Hospelia. Recursos para medios, comunicados, material de marca y contacto para entrevistas con nuestro equipo en Cali.',
  keywords: 'prensa hospelia, comunicados hospelia, medios cali, sala de prensa, kit de prensa hospelia',
};

export default function PrensaPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Sala de Prensa
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Información para medios de comunicación
          </p>
          
          <div className="text-gray-700 space-y-6">
            <p>
              Bienvenidos a la sala de prensa de Hospelia. Aquí encontrarás información sobre nuestra empresa, 
              comunicados oficiales, material gráfico y datos de contacto para periodistas y medios.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Acerca de Hospelia</h2>
            <p>
              Hospelia es una plataforma de alojamiento con sede en Cali, Colombia, que conecta a viajeros con 
              apartamentos amoblados de alta calidad. Desde 2023, hemos ayudado a miles de huéspedes a encontrar 
              el alojamiento perfecto en la capital de la salsa.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contacto de prensa</h2>
            <p>
              Para consultas de prensa, entrevistas o solicitudes de material, escríbenos a: 
              <br />
              <a href="mailto:prensa@hospelia.co" className="text-blue-600 hover:text-blue-700 underline font-medium">prensa@hospelia.co</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 